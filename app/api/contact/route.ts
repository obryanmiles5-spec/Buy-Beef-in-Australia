import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARS_REGEX = /[\r\n]/;

interface OrderItemPayload {
  name: string;
  selectedWeight: string;
  quantity: number;
  pricePerUnit: string;
  lineTotal: number;
}

interface WholesalePayload {
  businessName?: string;
  abn?: string;
  deliverySuburb?: string;
  postcode?: string;
  weeklyVolume?: string;
  productsRequired?: string;
}

interface OrderPayload {
  orderId?: string;
  shippingMethod?: string;
  paymentMethod?: string;
  atlConsent?: boolean;
  customer?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    street?: string;
    suburb?: string;
    state?: string;
    postcode?: string;
    notes?: string;
  };
  items?: OrderItemPayload[];
  calculations?: {
    subtotal?: number;
    totalDiscounts?: number;
    baseShippingFee?: number;
    finalTotal?: number;
  };
}

function escapeHtml(value: unknown): string {
  const str = typeof value === 'string' ? value : String(value ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanSingleLine(value: unknown, maxLength = 200): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

function cleanMultiline(value: unknown, maxLength = 10000): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

function formatCurrency(value: unknown): string {
  const num = typeof value === 'number' ? value : Number.parseFloat(String(value ?? '0'));
  return Number.isFinite(num) ? `$${num.toFixed(2)} AUD` : '$0.00 AUD';
}

function normalizeEnvValue(raw: string | undefined): string {
  if (!raw) return '';
  let val = raw.trim();
  if (
    (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
    (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
  ) {
    val = val.slice(1, -1).trim();
  }
  return val;
}

function normalizeMailFrom(raw: string | undefined, fallbackUser: string): string {
  const cleaned = normalizeEnvValue(raw).replace(/\\"/g, '"').trim();
  if (cleaned) return cleaned;
  return fallbackUser ? `"Pasture and Tide Orders" <${fallbackUser}>` : '';
}

interface SmtpErrorShape {
  code?: string;
  responseCode?: number;
  command?: string;
  message?: string;
}

function getSafeSmtpErrorMessage(err: unknown): string {
  const smtpErr = (err && typeof err === 'object' ? err : {}) as SmtpErrorShape;
  const code = typeof smtpErr.code === 'string' ? smtpErr.code.toUpperCase() : '';
  const responseCode = typeof smtpErr.responseCode === 'number' ? smtpErr.responseCode : 0;
  const command = typeof smtpErr.command === 'string' ? smtpErr.command.toUpperCase() : '';
  const msg = smtpErr.message || (err instanceof Error ? err.message : '');

  if (code === 'EAUTH' || responseCode === 535 || /auth|invalid credentials/i.test(msg)) {
    return 'Zoho SMTP authentication failed. Check that (1) SMTP Access is enabled in Zoho Mail Settings, (2) SMTP_USER is your primary Zoho mailbox email, and (3) SMTP_PASS is a valid Zoho App Password without spaces.';
  }
  if (responseCode === 553 || responseCode === 550 || command === 'MAIL FROM' || /relay|sender/i.test(msg)) {
    return 'Zoho SMTP rejected the sender address. Ensure MAIL_FROM uses the same email address (or verified alias) as SMTP_USER.';
  }
  if (code === 'EPROTO' || /wrong version number|ssl|tls/i.test(msg)) {
    return 'SMTP TLS connection mismatch. Use SMTP_PORT=465 with SMTP_SECURE=true, or SMTP_PORT=587 with SMTP_SECURE=false.';
  }
  if (
    code === 'ETIMEDOUT' ||
    code === 'ECONNREFUSED' ||
    code === 'ENOTFOUND' ||
    code === 'EDNS' ||
    code === 'ESOCKET'
  ) {
    return 'Unable to reach the Zoho SMTP server. Verify SMTP_HOST and SMTP_PORT in your environment settings.';
  }
  return 'Failed to send your submission via SMTP. Please check your Zoho mail configuration and try again.';
}

function isAuthError(err: unknown): boolean {
  const smtpErr = (err && typeof err === 'object' ? err : {}) as SmtpErrorShape;
  const code = typeof smtpErr.code === 'string' ? smtpErr.code.toUpperCase() : '';
  const responseCode = typeof smtpErr.responseCode === 'number' ? smtpErr.responseCode : 0;
  const msg = smtpErr.message || (err instanceof Error ? err.message : '');
  return code === 'EAUTH' || responseCode === 535 || /auth|invalid credentials/i.test(msg);
}

function getZohoHostCandidates(configuredHost: string): string[] {
  const lower = configuredHost.toLowerCase();
  if (!lower.includes('zoho.')) {
    return [configuredHost];
  }
  const regionalFallbacks = [
    configuredHost,
    'smtp.zoho.com.au',
    'smtp.zoho.com',
    'smtppro.zoho.com.au',
    'smtppro.zoho.com',
  ];
  return Array.from(new Set(regionalFallbacks));
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: 'Request payload must be a JSON object.' },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  // Reject header injection attempts on single-line header fields before trimming
  for (const field of ['name', 'email', 'subject'] as const) {
    const rawVal = body[field];
    if (typeof rawVal === 'string' && CONTROL_CHARS_REGEX.test(rawVal)) {
      return NextResponse.json(
        { error: `Invalid characters detected in ${field}.` },
        { status: 400 }
      );
    }
  }

  const name = cleanSingleLine(body.name, 120);
  const email = cleanSingleLine(body.email, 254);
  const message = cleanMultiline(body.message, 10000);
  const subjectInput = cleanSingleLine(body.subject, 200);
  const phone = cleanSingleLine(body.phone, 40);
  const orderNumber = cleanSingleLine(body.orderNumber, 60);
  const rawFormType = cleanSingleLine(body.formType, 20);
  const formType =
    rawFormType === 'wholesale' || rawFormType === 'order' ? rawFormType : 'contact';

  if (!name) {
    return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
  }
  if (!email || !EMAIL_REGEX.test(email) || email.includes('..')) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }
  if (!message) {
    return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
  }

  // Read Zoho SMTP environment variables strictly from server environment
  const smtpHost = normalizeEnvValue(process.env.SMTP_HOST) || 'smtp.zoho.com.au';
  const rawPort = normalizeEnvValue(process.env.SMTP_PORT) || '465';
  const parsedPort = Number.parseInt(rawPort, 10);
  const smtpPort = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const envSecure = normalizeEnvValue(process.env.SMTP_SECURE).toLowerCase();
  const smtpSecure =
    smtpPort === 465 ? true : smtpPort === 587 || smtpPort === 25 ? false : envSecure === 'true';

  const smtpUser = normalizeEnvValue(process.env.SMTP_USER);
  const smtpPass = normalizeEnvValue(process.env.SMTP_PASS);
  const mailFrom = normalizeMailFrom(process.env.MAIL_FROM, smtpUser);
  const mailTo = normalizeEnvValue(process.env.MAIL_TO) || smtpUser;

  if (!smtpUser || !smtpPass || !mailFrom || !mailTo) {
    console.error('Missing SMTP environment configuration for /api/contact.');
    return NextResponse.json(
      { error: 'Email delivery service is not configured on the server. Add SMTP_USER and SMTP_PASS in your environment settings.' },
      { status: 500 }
    );
  }

  const defaultSubject =
    formType === 'order'
      ? `New Butcher Order${orderNumber ? ` #${orderNumber}` : ''} from ${name}`
      : formType === 'wholesale'
        ? `Wholesale Account Enquiry from ${name}`
        : `Website Enquiry from ${name}`;

  const resolvedSubject = subjectInput || defaultSubject;

  // Build optional structured sections safely
  const wholesale =
    body.wholesale && typeof body.wholesale === 'object' && !Array.isArray(body.wholesale)
      ? (body.wholesale as WholesalePayload)
      : null;

  const order =
    body.order && typeof body.order === 'object' && !Array.isArray(body.order)
      ? (body.order as OrderPayload)
      : null;

  const detailRows: Array<{ label: string; value: string }> = [
    { label: 'Submission Type', value: formType.toUpperCase() },
    { label: 'Customer Name', value: name },
    { label: 'Email', value: email },
  ];

  if (phone) detailRows.push({ label: 'Phone', value: phone });
  if (orderNumber) detailRows.push({ label: 'Order Reference', value: orderNumber });
  if (subjectInput) detailRows.push({ label: 'Subject', value: subjectInput });

  if (wholesale) {
    const biz = cleanSingleLine(wholesale.businessName, 160);
    const abn = cleanSingleLine(wholesale.abn, 40);
    const suburb = cleanSingleLine(wholesale.deliverySuburb, 120);
    const postcode = cleanSingleLine(wholesale.postcode, 16);
    const volume = cleanSingleLine(wholesale.weeklyVolume, 60);
    const products = cleanSingleLine(wholesale.productsRequired, 300);

    if (biz) detailRows.push({ label: 'Business Name', value: biz });
    if (abn) detailRows.push({ label: 'ABN', value: abn });
    if (suburb || postcode) {
      detailRows.push({
        label: 'Delivery Location',
        value: [suburb, postcode].filter(Boolean).join(' '),
      });
    }
    if (volume) detailRows.push({ label: 'Est. Weekly Volume', value: volume });
    if (products) detailRows.push({ label: 'Products Required', value: products });
  }

  let orderItemsHtml = '';
  let orderItemsText = '';

  if (order) {
    const cust = order.customer;
    if (cust && typeof cust === 'object') {
      const addressParts = [
        cleanSingleLine(cust.street, 200),
        cleanSingleLine(cust.suburb, 100),
        cleanSingleLine(cust.state, 20),
        cleanSingleLine(cust.postcode, 16),
      ].filter(Boolean);

      if (addressParts.length > 0) {
        detailRows.push({ label: 'Delivery Address', value: addressParts.join(', ') });
      }
      if (typeof order.atlConsent === 'boolean') {
        detailRows.push({
          label: 'Authority to Leave',
          value: order.atlConsent ? 'Yes (Authorised)' : 'No',
        });
      }
    }

    const shippingLabel = cleanSingleLine(order.shippingMethod, 60);
    const paymentLabel = cleanSingleLine(order.paymentMethod, 60);
    if (shippingLabel) detailRows.push({ label: 'Delivery Slot', value: shippingLabel });
    if (paymentLabel) detailRows.push({ label: 'Payment Preference', value: paymentLabel });

    const safeItems = Array.isArray(order.items) ? order.items.slice(0, 100) : [];
    if (safeItems.length > 0) {
      const itemRowsHtml = safeItems
        .map((item) => {
          const itemName = cleanSingleLine(item?.name, 200) || 'Butcher Cut';
          const weight = cleanSingleLine(item?.selectedWeight, 100);
          const qty = Number.isFinite(Number(item?.quantity)) ? Number(item.quantity) : 1;
          const unitPrice = formatCurrency(item?.pricePerUnit);
          const lineTotal = formatCurrency(item?.lineTotal);

          return `<tr>
            <td style="padding:8px 10px;border-bottom:1px solid #e7e5e4;color:#1c1917;">${escapeHtml(itemName)}${weight ? ` <span style="color:#78716c;">(${escapeHtml(weight)})</span>` : ''}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #e7e5e4;text-align:center;color:#1c1917;">${escapeHtml(qty)}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #e7e5e4;text-align:right;color:#57534e;">${escapeHtml(unitPrice)}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #e7e5e4;text-align:right;font-weight:600;color:#1c1917;">${escapeHtml(lineTotal)}</td>
          </tr>`;
        })
        .join('');

      const calc = order.calculations;
      const totalsHtml = calc
        ? `<div style="margin-top:12px;padding:12px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:6px;font-size:13px;">
            <div>Subtotal: <strong>${escapeHtml(formatCurrency(calc.subtotal))}</strong></div>
            ${Number(calc.totalDiscounts) > 0 ? `<div style="color:#15803d;">Discounts: <strong>-${escapeHtml(formatCurrency(calc.totalDiscounts))}</strong></div>` : ''}
            <div>Shipping: <strong>${Number(calc.baseShippingFee) === 0 ? 'FREE' : escapeHtml(formatCurrency(calc.baseShippingFee))}</strong></div>
            <div style="margin-top:6px;padding-top:6px;border-top:1px solid #d6d3d1;font-size:15px;color:#7A1F2B;">Total: <strong>${escapeHtml(formatCurrency(calc.finalTotal))}</strong></div>
          </div>`
        : '';

      orderItemsHtml = `
        <h3 style="margin:24px 0 8px;font-size:15px;color:#1c1917;">Ordered Cuts</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <thead>
            <tr style="background:#f5f5f4;text-align:left;">
              <th style="padding:8px 10px;border-bottom:1px solid #d6d3d1;">Item</th>
              <th style="padding:8px 10px;border-bottom:1px solid #d6d3d1;text-align:center;">Qty</th>
              <th style="padding:8px 10px;border-bottom:1px solid #d6d3d1;text-align:right;">Unit</th>
              <th style="padding:8px 10px;border-bottom:1px solid #d6d3d1;text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>${itemRowsHtml}</tbody>
        </table>
        ${totalsHtml}
      `;

      orderItemsText =
        '\n\nOrdered Cuts:\n' +
        safeItems
          .map((item) => {
            const itemName = cleanSingleLine(item?.name, 200) || 'Butcher Cut';
            const weight = cleanSingleLine(item?.selectedWeight, 100);
            const qty = Number.isFinite(Number(item?.quantity)) ? Number(item.quantity) : 1;
            return `- ${qty}x ${itemName}${weight ? ` (${weight})` : ''}: ${formatCurrency(item?.lineTotal)}`;
          })
          .join('\n') +
        (calc
          ? `\nSubtotal: ${formatCurrency(calc.subtotal)}\nShipping: ${Number(calc.baseShippingFee) === 0 ? 'FREE' : formatCurrency(calc.baseShippingFee)}\nTotal: ${formatCurrency(calc.finalTotal)}`
          : '');
    }
  }

  const detailRowsHtml = detailRows
    .map(
      (row) => `<tr>
        <td style="padding:8px 12px;border-bottom:1px solid #e7e5e4;font-weight:600;color:#44403c;width:180px;vertical-align:top;">${escapeHtml(row.label)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #e7e5e4;color:#1c1917;">${escapeHtml(row.value)}</td>
      </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#1c1917;background:#ffffff;border:1px solid #e7e5e4;border-radius:8px;">
      <div style="border-bottom:2px solid #7A1F2B;padding-bottom:12px;margin-bottom:20px;">
        <p style="margin:0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#7A1F2B;font-weight:700;">Pasture &amp; Tide Co.</p>
        <h2 style="margin:4px 0 0;font-size:20px;color:#151515;">${escapeHtml(resolvedSubject)}</h2>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px;">
        <tbody>${detailRowsHtml}</tbody>
      </table>

      <div style="background:#faf7f0;border:1px solid #eae6df;border-radius:6px;padding:14px;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#78716c;font-weight:700;">Message / Notes</p>
        <div style="font-size:14px;line-height:1.55;color:#1c1917;">${escapeHtml(message).replace(/\n/g, '<br />')}</div>
      </div>

      ${orderItemsHtml}
    </div>
  `;

  const text = [
    resolvedSubject,
    '='.repeat(resolvedSubject.length),
    ...detailRows.map((row) => `${row.label}: ${row.value}`),
    '',
    'Message / Notes:',
    message,
    orderItemsText,
  ].join('\n');

  const hostCandidates = getZohoHostCandidates(smtpHost);
  let lastError: unknown = null;
  let lastHost = smtpHost;

  for (const candidateHost of hostCandidates) {
    lastHost = candidateHost;
    try {
      const transporter = nodemailer.createTransport({
        host: candidateHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 6000,
        greetingTimeout: 6000,
        socketTimeout: 10000,
      });

      await transporter.sendMail({
        from: mailFrom,
        to: mailTo,
        replyTo: email,
        subject: resolvedSubject,
        text,
        html,
      });

      return NextResponse.json({ ok: true }, { status: 200 });
    } catch (err) {
      lastError = err;
      // Only try alternate Zoho regional/pro endpoints if authentication failed on this Zoho host
      if (!isAuthError(err)) {
        break;
      }
    }
  }

  const smtpErr = (lastError && typeof lastError === 'object' ? lastError : {}) as SmtpErrorShape;
  console.error('Failed to dispatch contact email via SMTP:', {
    host: lastHost,
    port: smtpPort,
    secure: smtpSecure,
    code: smtpErr.code,
    responseCode: smtpErr.responseCode,
    command: smtpErr.command,
    message: lastError instanceof Error ? lastError.message : 'Unknown SMTP error',
  });
  return NextResponse.json(
    { error: getSafeSmtpErrorMessage(lastError) },
    { status: 500 }
  );
}
