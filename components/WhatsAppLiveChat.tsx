'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MessageCircle,
  X,
  Send,
  Phone,
  Mail,
  CheckCheck,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/data';

const QUICK_TOPICS = [
  {
    label: 'Check delivery to my postcode',
    message: 'Hi Pasture & Tide, I would like to check cold-chain delivery availability to my postcode.',
  },
  {
    label: '1/4, 1/2 & Full Carcass Shares',
    message: 'Hi Pasture & Tide, can you help me with sizing and cut breakdowns for your carcass shares?',
  },
  {
    label: 'Help with an existing order',
    message: 'Hi Pasture & Tide, I have a question regarding an existing butcher order.',
  },
  {
    label: 'Wholesale & trade pricing',
    message: 'Hi Pasture & Tide, I would like information on commercial wholesale meat supply.',
  },
];

export default function WhatsAppLiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(
    'Hi Pasture & Tide, I have an enquiry about ordering fresh Australian meat.'
  );

  const trimmedMessage = message.trim() || 'Hi Pasture & Tide, I would like to chat with the butcher team.';
  const whatsappChatHref = `${BUSINESS_CONFIG.whatsappUrl}?text=${encodeURIComponent(trimmedMessage)}`;

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-livechat-panel"
            role="dialog"
            aria-label="WhatsApp Live Chat with Pasture and Tide"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[360px] bg-white rounded-xl shadow-2xl border border-[#EAE6DF] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#151515] text-white px-4 py-3.5 border-b border-stone-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-300 border-2 border-[#151515]"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-sm font-bold text-white leading-tight truncate">
                    {BUSINESS_CONFIG.businessName} Live Chat
                  </p>
                  <p className="text-[11px] text-emerald-300 font-medium truncate">
                    WhatsApp Butcher Desk • {BUSINESS_CONFIG.whatsapp}
                  </p>
                </div>
              </div>

              <button
                type="button"
                id="close-whatsapp-chat-btn"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
                aria-label="Close WhatsApp chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Conversation Body */}
            <div className="bg-[#F8F5EF] p-4 space-y-3 max-h-[340px] overflow-y-auto">
              {/* Incoming Greeting Bubble */}
              <div className="bg-white border border-[#EAE6DF] rounded-lg rounded-tl-none p-3 shadow-2xs max-w-[92%]">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#7A1F2B] font-bold mb-1">
                  Master Butcher Support
                </p>
                <p className="text-xs text-stone-700 leading-relaxed">
                  G&apos;day! Need help choosing cuts, sizing a 1/4 or 1/2 carcass share, or checking cold-chain delivery? Start a WhatsApp chat with our Australian team directly.
                </p>
                <div className="flex items-center justify-between mt-2 text-[10px] text-stone-400 font-mono">
                  <span>{BUSINESS_CONFIG.operatingHours}</span>
                  <CheckCheck className="w-3.5 h-3.5 text-[#25D366]" />
                </div>
              </div>

              {/* Quick Topic Suggestions */}
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold mb-1.5">
                  Quick Topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic.label}
                      type="button"
                      onClick={() => setMessage(topic.message)}
                      className="text-left text-[11px] px-2.5 py-1.5 bg-white hover:bg-[#FAF7F0] text-stone-700 hover:text-[#7A1F2B] border border-[#EAE6DF] hover:border-[#C7903E] rounded-md transition-colors cursor-pointer"
                    >
                      {topic.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Message Box */}
              <div>
                <label
                  htmlFor="whatsapp-chat-message-input"
                  className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold mb-1"
                >
                  Your Message
                </label>
                <textarea
                  id="whatsapp-chat-message-input"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your question for our butcher team..."
                  className="w-full p-2.5 bg-white border border-[#EAE6DF] rounded-md text-xs text-stone-800 focus:border-[#2E6B4D] focus:ring-1 focus:ring-[#2E6B4D] outline-none resize-none"
                />
              </div>

              <a
                id="whatsapp-start-chat-link"
                href={whatsappChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1fb858] text-[#0f2919] font-bold text-xs py-2.5 px-4 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Direct Contact Strip */}
            <div className="bg-white px-4 py-2.5 border-t border-[#EAE6DF] flex items-center justify-between gap-2 text-[11px] text-stone-600">
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center gap-1 hover:text-[#7A1F2B] font-mono transition-colors"
              >
                <Phone className="w-3 h-3 text-[#C7903E]" />
                <span>{BUSINESS_CONFIG.phone}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="inline-flex items-center gap-1 hover:text-[#7A1F2B] truncate transition-colors"
              >
                <Mail className="w-3 h-3 text-[#C7903E] shrink-0" />
                <span className="truncate">{BUSINESS_CONFIG.email}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        id="whatsapp-livechat-launcher"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close WhatsApp Live Chat' : 'Open WhatsApp Live Chat'}
        className="ml-auto flex items-center gap-2.5 bg-[#151515] hover:bg-[#232323] text-white border border-[#25D366]/60 shadow-xl rounded-full px-3.5 py-2.5 sm:px-4 sm:py-3 transition-all cursor-pointer group"
      >
        <span className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#25D366] text-[#0f2919] flex items-center justify-center shrink-0">
          {isOpen ? <X className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
          {!isOpen && (
            <span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-300 border-2 border-[#151515]"
              aria-hidden="true"
            />
          )}
        </span>
        <span className="hidden sm:inline-block text-left pr-1">
          <span className="block text-[11px] font-bold leading-tight text-white">
            WhatsApp Live Chat
          </span>
          <span className="block text-[10px] font-mono text-emerald-300 leading-tight">
            {BUSINESS_CONFIG.whatsapp}
          </span>
        </span>
      </button>
    </div>
  );
}
