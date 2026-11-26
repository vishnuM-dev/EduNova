'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone, X, Heart } from 'lucide-react';
import { school } from '@/data/school';

export default function FloatingContactActions() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${school.whatsappClean}?text=${encodeURIComponent(
    'Hello EduNova Preschool, I would like to enquire about admission for my child.'
  )}`;

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end pointer-events-auto select-none">
      {/* Expanded Quick Contact Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 15 }}
            transition={{ type: 'spring', stiffness: 450, damping: 25 }}
            className="mb-3 bg-white/95 backdrop-blur-md rounded-3xl p-4 shadow-xl border border-gray-100 flex flex-col gap-3 min-w-[240px] max-w-[calc(100vw-32px)]"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <span className="text-xs font-bold text-[#07194F] flex items-center gap-1.5" style={{ fontFamily: 'var(--font-fredoka)' }}>
                <Heart size={14} className="text-[#FF3F68]" fill="#FF3F68" />
                <span>EduNova Admissions Desk</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-full cursor-pointer"
                aria-label="Close contact menu"
              >
                <X size={14} />
              </button>
            </div>

            {/* WhatsApp Item */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#E8F8EE] hover:bg-[#D5F5E0] text-[#1E9E4B] transition-all group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:scale-110 transition-transform">
                <MessageCircle size={18} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs font-bold leading-tight" style={{ fontFamily: 'var(--font-nunito)' }}>
                  WhatsApp Chat
                </p>
                <p className="text-[10px] text-gray-500 font-medium leading-tight">Instant message with desk</p>
              </div>
            </a>

            {/* Direct Call Item */}
            <a
              href={`tel:${school.phone}`}
              className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F0FAFA] hover:bg-[#E0F7F7] text-[#059A9C] transition-all group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#08BFC1] text-white flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:scale-110 transition-transform">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs font-bold leading-tight" style={{ fontFamily: 'var(--font-nunito)' }}>
                  Direct Phone Call
                </p>
                <p className="text-[10px] text-gray-500 font-medium leading-tight">{school.phone}</p>
              </div>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <div className="flex items-center gap-2">
        {/* Subtle pulsating callout tag on desktop */}
        {!open && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-md border border-gray-100 text-xs font-bold text-[#07194F]"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>Admissions Help</span>
          </motion.div>
        )}

        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label={open ? 'Close quick contact' : 'Open WhatsApp and Call enquiry options'}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
            open ? 'bg-[#07194F] text-white' : 'bg-[#25D366] text-white hover:bg-[#20BD5A]'
          }`}
        >
          {open ? (
            <X size={24} />
          ) : (
            <div className="relative flex items-center justify-center">
              <MessageCircle size={26} fill="currentColor" />
              {/* Notification ping dot */}
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#FF3F68] border-2 border-white" />
            </div>
          )}
        </motion.button>
      </div>
    </div>
  );
}
