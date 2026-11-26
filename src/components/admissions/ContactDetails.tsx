import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { school } from '@/data/school';

export default function ContactDetails() {
  const whatsappUrl = `https://wa.me/${school.whatsappClean}?text=${encodeURIComponent(
    'Hello EduNova Preschool, I would like to enquire about campus visits and admissions.'
  )}`;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xs border border-gray-100 h-full flex flex-col justify-between select-none">
      <div>
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#08BFC1] bg-[#F0FAFA] px-3 py-1 rounded-full inline-block mb-2" style={{ fontFamily: 'var(--font-nunito)' }}>
            Direct Contact
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#07194F]" style={{ fontFamily: 'var(--font-fredoka)' }}>
            Admissions Office
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1" style={{ fontFamily: 'var(--font-nunito)' }}>
            We warmly welcome parents to visit, tour our classrooms, and meet our teachers.
          </p>
        </div>

        <div className="space-y-6">
          {/* Campus Address */}
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#FFF0F3] text-[#FF3F68] shadow-2xs">
              <MapPin size={22} />
            </div>
            <div>
              <p className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-0.5" style={{ fontFamily: 'var(--font-nunito)' }}>
                Campus Address
              </p>
              <p className="text-sm font-semibold text-[#07194F] leading-snug" style={{ fontFamily: 'var(--font-nunito)' }}>
                {school.address}
              </p>
              <a
                href={school.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#08BFC1] hover:underline mt-1.5"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* WhatsApp Direct Chat */}
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#E8F8EE] text-[#25D366] shadow-2xs">
              <MessageCircle size={22} fill="currentColor" />
            </div>
            <div>
              <p className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-0.5" style={{ fontFamily: 'var(--font-nunito)' }}>
                WhatsApp Admissions Desk
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#07194F] hover:text-[#25D366] transition-colors flex items-center gap-2"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                <span>{school.whatsapp}</span>
                <span className="text-[10px] font-bold text-white bg-[#25D366] px-2 py-0.5 rounded-full shadow-2xs">
                  Chat Now
                </span>
              </a>
            </div>
          </div>

          {/* Direct Phone */}
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#F0FAFA] text-[#08BFC1] shadow-2xs">
              <Phone size={22} />
            </div>
            <div>
              <p className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-0.5" style={{ fontFamily: 'var(--font-nunito)' }}>
                Direct Phone Line
              </p>
              <a
                href={`tel:${school.phone}`}
                className="text-sm font-semibold text-[#07194F] hover:text-[#FF3F68] hover:underline transition-colors"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {school.phone}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#F7F0FD] text-[#A75CE2] shadow-2xs">
              <Mail size={22} />
            </div>
            <div>
              <p className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-0.5" style={{ fontFamily: 'var(--font-nunito)' }}>
                Official Admissions Email
              </p>
              <a
                href={`mailto:${school.email}`}
                className="text-sm font-semibold text-[#07194F] hover:text-[#FF3F68] hover:underline transition-colors"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {school.email}
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#FFFBEC] text-[#FFBA08] shadow-2xs">
              <Clock size={22} />
            </div>
            <div>
              <p className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-0.5" style={{ fontFamily: 'var(--font-nunito)' }}>
                Office & Campus Tour Timings
              </p>
              <p className="text-sm font-semibold text-[#07194F] leading-snug" style={{ fontFamily: 'var(--font-nunito)' }}>
                {school.workingHours}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust reassurance banner & Social links */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-2 mb-4 text-xs font-bold text-[#07194F]" style={{ fontFamily: 'var(--font-nunito)' }}>
          <ShieldCheck size={16} className="text-[#08BFC1]" />
          <span>Safe & Secure Campus with CCTV Surveillance</span>
        </div>

        <p className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-3" style={{ fontFamily: 'var(--font-nunito)' }}>
          Follow EduNova Preschool
        </p>
        <div className="flex items-center gap-3">
          <a
            href={school.socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-11 h-11 rounded-2xl flex items-center justify-center bg-gray-50 text-[#572A8D] hover:bg-[#F4EFF9] hover:scale-105 transition-all shadow-2xs"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
          </a>
          <a
            href={school.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-11 h-11 rounded-2xl flex items-center justify-center bg-gray-50 text-[#FF3F68] hover:bg-[#FFF0F3] hover:scale-105 transition-all shadow-2xs"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}
