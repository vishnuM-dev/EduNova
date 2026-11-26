'use client';

import { useState } from 'react';
import { school } from '@/data/school';
import { Send, MessageCircle, Phone, Sparkles, Shield, Info, RotateCcw, CheckCircle2 } from 'lucide-react';

interface FormData {
  parentName: string;
  childName: string;
  childAge: string;
  program: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  childName?: string;
  childAge?: string;
  program?: string;
  phone?: string;
  email?: string;
}

const initialData: FormData = {
  parentName: '',
  childName: '',
  childAge: '',
  program: '',
  phone: '',
  email: '',
  message: '',
};

export default function EnquiryForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [transferNotice, setTransferNotice] = useState<{
    method: 'whatsapp' | 'email';
    timestamp: Date;
  } | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.parentName.trim()) newErrors.parentName = 'Parent name is required.';
    if (!formData.childName.trim()) newErrors.childName = 'Child name is required.';
    if (!formData.childAge.trim()) newErrors.childAge = 'Child age or date of birth is required.';
    if (!formData.program) newErrors.program = 'Please select a program (Preschool, LKG, or UKG).';

    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile phone number is required.';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number (e.g. 9876543210).';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const formatMessageBody = () => {
    return (
      `Admission Enquiry for EduNova Preschool\n\n` +
      `• Parent / Guardian: ${formData.parentName.trim()}\n` +
      `• Child Name: ${formData.childName.trim()}\n` +
      `• Child Age / DOB: ${formData.childAge.trim()}\n` +
      `• Program of Interest: ${formData.program}\n` +
      `• Mobile Number: ${formData.phone.trim()}\n` +
      `• Email Address: ${formData.email.trim()}\n\n` +
      `• Parent Note / Questions:\n${formData.message.trim() || 'No additional note provided.'}`
    );
  };

  const handleWhatsAppSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = formatMessageBody();
    const whatsappUrl = `https://wa.me/${school.whatsappClean}?text=${encodeURIComponent(message)}`;

    setTransferNotice({ method: 'whatsapp', timestamp: new Date() });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const body = formatMessageBody();
    const mailtoLink = `mailto:${school.email}?subject=Admission Enquiry – ${encodeURIComponent(
      formData.childName.trim()
    )} (${encodeURIComponent(formData.program)})&body=${encodeURIComponent(body)}`;

    setTransferNotice({ method: 'email', timestamp: new Date() });
    window.location.href = mailtoLink;
  };

  const handleReset = () => {
    setFormData(initialData);
    setErrors({});
    setTransferNotice(null);
  };

  const baseInput =
    'w-full px-4 py-3 rounded-2xl border bg-gray-50/50 text-base sm:text-sm text-[#07194F] placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#FF3F68]/15 transition-all';
  const labelClass = 'block text-xs font-bold uppercase tracking-wider text-[#07194F] mb-1.5';

  return (
    <form
      onSubmit={handleEmailSubmit}
      noValidate
      className="bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xs border border-gray-100 relative select-none"
    >
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <span
          className="text-xs font-bold uppercase tracking-wider text-[#FF3F68] bg-[#FFF0F3] px-3 py-1 rounded-full inline-block mb-2"
          style={{ fontFamily: 'var(--font-nunito)' }}
        >
          Direct Admissions 2026–27
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#07194F]" style={{ fontFamily: 'var(--font-fredoka)' }}>
          Admission Enquiry Form
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1" style={{ fontFamily: 'var(--font-nunito)' }}>
          Complete the details below to reach our admissions team directly via WhatsApp or Email.
        </p>
      </div>

      {/* Honest Transfer Status Banner (Shows when WhatsApp or Email client has been triggered) */}
      {transferNotice && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 p-4 rounded-2xl bg-[#E8F8EE] border border-[#25D366]/30 flex items-start gap-3 text-xs sm:text-sm text-[#1E9E4B]"
          style={{ fontFamily: 'var(--font-nunito)' }}
        >
          <CheckCircle2 size={18} className="text-[#25D366] flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold text-[#07194F] mb-0.5">
              {transferNotice.method === 'whatsapp'
                ? 'Enquiry formatted and opened in WhatsApp'
                : 'Enquiry prepared in your device email application'}
            </p>
            <p className="text-gray-600 leading-relaxed text-xs">
              {transferNotice.method === 'whatsapp'
                ? 'Please tap "Send" inside WhatsApp to deliver your pre-filled enquiry directly to our admissions team.'
                : `Please review and click "Send" in your email client addressed to ${school.email}.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTransferNotice(null)}
            className="text-xs font-bold text-gray-400 hover:text-gray-700 underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* Parent Name */}
        <div>
          <label htmlFor="parentName" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
            Parent / Guardian Name <span className="text-[#FF3F68]">*</span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            value={formData.parentName}
            onChange={handleChange}
            className={`${baseInput} ${errors.parentName ? 'border-[#FF3F68] bg-[#FFF0F3]/30' : 'border-gray-200'}`}
            placeholder="e.g. Meera Raman"
            aria-describedby={errors.parentName ? 'parentName-error' : undefined}
            style={{ fontFamily: 'var(--font-nunito)' }}
          />
          {errors.parentName && (
            <p id="parentName-error" className="text-xs text-[#FF3F68] mt-1 font-semibold" role="alert">
              {errors.parentName}
            </p>
          )}
        </div>

        {/* Child Name */}
        <div>
          <label htmlFor="childName" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
            Child Name <span className="text-[#FF3F68]">*</span>
          </label>
          <input
            id="childName"
            name="childName"
            type="text"
            value={formData.childName}
            onChange={handleChange}
            className={`${baseInput} ${errors.childName ? 'border-[#FF3F68] bg-[#FFF0F3]/30' : 'border-gray-200'}`}
            placeholder="Child's full name"
            aria-describedby={errors.childName ? 'childName-error' : undefined}
            style={{ fontFamily: 'var(--font-nunito)' }}
          />
          {errors.childName && (
            <p id="childName-error" className="text-xs text-[#FF3F68] mt-1 font-semibold" role="alert">
              {errors.childName}
            </p>
          )}
        </div>

        {/* Child Age */}
        <div>
          <label htmlFor="childAge" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
            Child Age or DOB <span className="text-[#FF3F68]">*</span>
          </label>
          <input
            id="childAge"
            name="childAge"
            type="text"
            value={formData.childAge}
            onChange={handleChange}
            className={`${baseInput} ${errors.childAge ? 'border-[#FF3F68] bg-[#FFF0F3]/30' : 'border-gray-200'}`}
            placeholder="e.g. 3 years or DD/MM/YYYY"
            aria-describedby={errors.childAge ? 'childAge-error' : undefined}
            style={{ fontFamily: 'var(--font-nunito)' }}
          />
          {errors.childAge && (
            <p id="childAge-error" className="text-xs text-[#FF3F68] mt-1 font-semibold" role="alert">
              {errors.childAge}
            </p>
          )}
        </div>

        {/* Interested Program */}
        <div>
          <label htmlFor="program" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
            Program of Interest <span className="text-[#FF3F68]">*</span>
          </label>
          <select
            id="program"
            name="program"
            value={formData.program}
            onChange={handleChange}
            className={`${baseInput} ${errors.program ? 'border-[#FF3F68] bg-[#FFF0F3]/30' : 'border-gray-200'}`}
            aria-describedby={errors.program ? 'program-error' : undefined}
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            <option value="">Select Preschool, LKG or UKG...</option>
            <option value="Preschool (Ages 2.0 – 3.5)">Preschool (Ages 2.0 – 3.5)</option>
            <option value="LKG (Ages 3.5 – 4.5)">LKG (Ages 3.5 – 4.5)</option>
            <option value="UKG (Ages 4.5 – 5.5)">UKG (Ages 4.5 – 5.5)</option>
          </select>
          {errors.program && (
            <p id="program-error" className="text-xs text-[#FF3F68] mt-1 font-semibold" role="alert">
              {errors.program}
            </p>
          )}
        </div>

        {/* Mobile Phone */}
        <div>
          <label htmlFor="phone" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
            Mobile Phone Number <span className="text-[#FF3F68]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className={`${baseInput} ${errors.phone ? 'border-[#FF3F68] bg-[#FFF0F3]/30' : 'border-gray-200'}`}
            placeholder="10-digit mobile (e.g. 9876543210)"
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            style={{ fontFamily: 'var(--font-nunito)' }}
          />
          {errors.phone && (
            <p id="phone-error" className="text-xs text-[#FF3F68] mt-1 font-semibold" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
            Email Address <span className="text-[#FF3F68]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className={`${baseInput} ${errors.email ? 'border-[#FF3F68] bg-[#FFF0F3]/30' : 'border-gray-200'}`}
            placeholder="parent@example.com"
            aria-describedby={errors.email ? 'email-error' : undefined}
            style={{ fontFamily: 'var(--font-nunito)' }}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-[#FF3F68] mt-1 font-semibold" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Message / Preferred Visit Timing */}
      <div className="mt-4 sm:mt-5">
        <label htmlFor="message" className={labelClass} style={{ fontFamily: 'var(--font-nunito)' }}>
          Preferred Campus Visit Timing or Questions (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={3}
          className={`${baseInput} border-gray-200 resize-none`}
          placeholder="e.g. Morning 10 AM on Saturday for a campus visit..."
          style={{ fontFamily: 'var(--font-nunito)' }}
        />
      </div>

      {/* Transparency & Privacy Notice before dispatch */}
      <div
        className="mt-5 p-3 sm:p-3.5 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-start gap-2.5 text-xs text-gray-600"
        style={{ fontFamily: 'var(--font-nunito)' }}
      >
        <Shield size={16} className="text-[#08BFC1] flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-[#07194F]">Privacy Guarantee:</strong> This form processes your information directly on your device. Choosing WhatsApp opens your message directly in WhatsApp; choosing Email opens your mail app. Zero data is stored on remote servers.
        </p>
      </div>

      {/* Action Buttons: WhatsApp & Email */}
      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
        {/* WhatsApp Direct Submit */}
        <button
          type="button"
          onClick={handleWhatsAppSubmit}
          className="w-full sm:flex-1 min-h-[48px] py-3.5 px-6 rounded-full text-white font-bold text-sm sm:text-base bg-[#25D366] hover:bg-[#20BD5A] shadow-xs hover:shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          style={{ fontFamily: 'var(--font-nunito)' }}
        >
          <MessageCircle size={20} fill="currentColor" />
          <span>Send via WhatsApp</span>
        </button>

        {/* Email Direct Submit */}
        <button
          type="submit"
          className="w-full sm:flex-1 min-h-[48px] py-3.5 px-6 rounded-full text-white font-bold text-sm sm:text-base shadow-xs hover:shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
          style={{ backgroundColor: '#FF3F68', fontFamily: 'var(--font-nunito)' }}
        >
          <Send size={18} />
          <span>Submit via Email</span>
        </button>

        {/* Clear Form */}
        <button
          type="button"
          onClick={handleReset}
          className="w-full sm:w-auto min-h-[48px] px-4 py-3 rounded-full text-xs font-bold text-gray-500 hover:text-[#07194F] hover:bg-gray-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          style={{ fontFamily: 'var(--font-nunito)' }}
          aria-label="Reset form"
        >
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>

      {/* Direct Call Line */}
      <div
        className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500"
        style={{ fontFamily: 'var(--font-nunito)' }}
      >
        <span className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#FFBA08]" />
          <span>Need immediate assistance?</span>
        </span>
        <a
          href={`tel:${school.phone}`}
          className="font-bold text-[#07194F] hover:text-[#FF3F68] transition-colors flex items-center gap-1"
        >
          <Phone size={13} className="text-[#08BFC1]" />
          <span>Call: {school.phone}</span>
        </a>
      </div>
    </form>
  );
}
