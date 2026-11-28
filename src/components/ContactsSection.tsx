import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../content/portfolio-data';
import { playSubtleClick } from '../utils/audio';
import {
  submitContactForm,
  uploadLeadAttachment,
  buildWhatsAppFallbackUrl,
  FormSubmitError,
  FIELD_LIMITS,
  isValidEmail,
  isValidPhone,
} from '../utils/secureForm';
import { PrivacyConsentField, HoneypotField } from './FormSecurityFields';
import {
  IconMail,
  IconMapPin,
  IconCheck,
  IconCheckCircle,
  IconArrowRight,
  IconArrowUpRight,
  IconUploadCloud,
  IconFileText,
  IconTrash2,
  IconWhatsApp,
} from './Icons';

interface ContactsSectionProps {
  preselectedInterest?: string;
  preselectedNote?: string;
  onOpenLegal: (tab: 'privacy' | 'cookies') => void;
  onOpenCookiePreferences: () => void;
}

export const ContactsSection: React.FC<ContactsSectionProps> = ({
  preselectedInterest,
  preselectedNote,
  onOpenLegal,
  onOpenCookiePreferences,
}) => {
  const { language, content } = useLanguage();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [activityCity, setActivityCity] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['website']);
  const [hasWebsite, setHasWebsite] = useState('');
  const [mainGoal, setMainGoal] = useState('');

  const [businessName, setBusinessName] = useState('');
  const [instagram, setInstagram] = useState('');
  const [logoLink, setLogoLink] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setSelectedInterests((prev) =>
        prev.includes(preselectedInterest) ? prev : [...prev, preselectedInterest]
      );
    }
  }, [preselectedInterest]);

  useEffect(() => {
    if (preselectedNote) {
      setMainGoal((prev) => (prev.trim() ? prev : preselectedNote));
    }
  }, [preselectedNote]);

  const toggleInterest = (id: string) => {
    playSubtleClick();
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleValidateAndSetFile = (file: File) => {
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setFileError(content.form.errors.fileSize);
      setSelectedFile(null);
      return;
    }
    setFileError(null);
    setSelectedFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleValidateAndSetFile(file);
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleValidateAndSetFile(file);
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validateStep1 = (): boolean => {
    if (fullName.trim().length < 2 || activityCity.trim().length < 2) {
      setErrorMessage(content.form.errors.required);
      return false;
    }
    if (!isValidEmail(email)) {
      setErrorMessage(content.form.errors.email);
      return false;
    }
    if (!isValidPhone(phone)) {
      setErrorMessage(content.form.errors.phone);
      return false;
    }
    setErrorMessage(null);
    return true;
  };

  const validateStep2 = (): boolean => {
    if (hasWebsite.trim().length < 1 || mainGoal.trim().length < 3) {
      setErrorMessage(content.form.errors.required);
      return false;
    }
    setErrorMessage(null);
    return true;
  };

  const goToStep = (target: 1 | 2 | 3) => {
    playSubtleClick();
    if (target > 1 && !validateStep1()) {
      setStep(1);
      return;
    }
    if (target > 2 && !validateStep2()) {
      setStep(2);
      return;
    }
    setErrorMessage(null);
    setStep(target);
  };

  const interestsLocalized = selectedInterests.map((id) => {
    const found = content.form.interests.find((opt) => opt.id === id);
    return found ? found.label : id;
  });

  const whatsappFallbackHref = buildWhatsAppFallbackUrl(
    {
      fullName,
      activityCity,
      email,
      phone,
      interests: interestsLocalized,
      hasWebsite,
      mainGoal,
    },
    language
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playSubtleClick();
    setErrorMessage(null);

    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    if (!privacyAccepted) {
      setErrorMessage(content.form.errors.privacy);
      return;
    }

    setIsSubmitting(true);

    try {
      let attachedFileUrl: string | undefined;
      if (selectedFile) {
        try {
          attachedFileUrl = await uploadLeadAttachment(selectedFile);
        } catch (uploadErr: unknown) {
          if (uploadErr instanceof Error && uploadErr.message === 'FILE_TOO_LARGE') {
            setErrorMessage(content.form.errors.fileSize);
            setIsSubmitting(false);
            return;
          }
        }
      }

      await submitContactForm({
        fullName,
        email,
        phone,
        activityCity,
        interests: interestsLocalized,
        hasWebsite,
        mainGoal,
        businessName,
        instagram,
        logoLink,
        attachedFileUrl,
        attachedFileName: selectedFile?.name,
        privacyAccepted: true,
        honeypot,
        startedAt,
        language,
        subject: `Nuova Richiesta Preventivo [${language.toUpperCase()}] da antonycarrion.com`,
      });
      setIsSubmitted(true);
    } catch (error) {
      const code = error instanceof FormSubmitError ? error.code : 'network';
      if (code === 'spam') {
        setIsSubmitted(true);
      } else if (code === 'tooFast') {
        setErrorMessage(content.form.errors.tooFast);
      } else if (code === 'cooldown') {
        setErrorMessage(content.form.errors.cooldown);
      } else if (code === 'invalid') {
        setErrorMessage(content.form.errors.required);
      } else {
        setErrorMessage(content.form.errors.network);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setStep(1);
    setFullName('');
    setActivityCity('');
    setEmail('');
    setPhone('');
    setSelectedInterests(['website']);
    setHasWebsite('');
    setMainGoal('');
    setBusinessName('');
    setInstagram('');
    setLogoLink('');
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setPrivacyAccepted(false);
    setStartedAt(Date.now());
    setErrorMessage(null);
  };

  const inputCls =
    'w-full bg-[#F4F3EE] border border-[#0A0A0C]/15 focus:border-[#FF4500] focus:bg-white focus:outline-none px-4 py-3 text-base text-[#0A0A0C] placeholder:text-[#71717A] rounded-xl transition-colors';

  return (
    <>
      <section
        id="contacts"
        className="bg-[#F4F3EE] text-[#0A0A0C] py-20 sm:py-28 border-t border-[#0A0A0C]/12 scroll-mt-20"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT COLUMN: Direct Contact Info, Guarantees, Laptop Image */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.04] text-[#0A0A0C]">
                  {content.contactsSection.headline}{' '}
                  <span className="font-editorial italic font-normal text-[#C83400]">
                    {content.contactsSection.headlineAccent}
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#3F3F46] leading-relaxed max-w-md">
                  {content.contactsSection.subtitle}
                </p>
              </div>

              {/* Direct Clickable Contact Links */}
              <div className="border-t border-[#0A0A0C]/12 divide-y divide-[#0A0A0C]/12">
                <a
                  href={content.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group min-h-[56px]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#10B981]/15 text-[#065F46] flex items-center justify-center shrink-0">
                      <IconWhatsApp className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-[11px] text-[#52525B] uppercase">
                        WhatsApp
                      </div>
                      <div className="font-display font-bold text-base text-[#0A0A0C] group-hover:text-[#C83400] transition-colors">
                        {content.contacts.whatsapp}
                      </div>
                    </div>
                  </div>
                  <IconArrowUpRight
                    className="w-4 h-4 text-[#52525B] group-hover:text-[#C83400] transition-colors"
                    strokeWidth={1.5}
                  />
                </a>

                <a
                  href={`mailto:${content.contacts.email}`}
                  className="py-4 flex items-center justify-between gap-4 group min-h-[56px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-[#EAE8E1] text-[#0A0A0C] flex items-center justify-center shrink-0">
                      <IconMail className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[11px] text-[#52525B] uppercase">
                        Email
                      </div>
                      <div className="font-display font-bold text-base text-[#0A0A0C] group-hover:text-[#C83400] transition-colors truncate">
                        {content.contacts.email}
                      </div>
                    </div>
                  </div>
                  <IconArrowUpRight
                    className="w-4 h-4 text-[#52525B] group-hover:text-[#C83400] shrink-0 transition-colors"
                    strokeWidth={1.5}
                  />
                </a>

                <div className="py-4 flex items-center gap-3.5 min-h-[56px]">
                  <span className="w-10 h-10 rounded-full bg-[#EAE8E1] text-[#0A0A0C] flex items-center justify-center shrink-0">
                    <IconMapPin className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[11px] text-[#52525B] uppercase">
                      {content.contactsSection.cityLabel}
                    </div>
                    <div className="font-display font-bold text-base text-[#0A0A0C]">
                      {content.contacts.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <ul className="space-y-2.5 text-sm text-[#0A0A0C]">
                {content.contactsSection.guarantees.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <IconCheck className="w-4 h-4 text-[#C83400] shrink-0" strokeWidth={1.75} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Framed Laptop Workspace Image */}
              <div className="rounded-2xl overflow-hidden bg-[#0A0A0C] img-outline-light aspect-[1024/506]">
                <img
                  src={ASSETS.contactLaptop.src}
                  width={ASSETS.contactLaptop.width}
                  height={ASSETS.contactLaptop.height}
                  alt="Antony Carrion workspace"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* RIGHT COLUMN: High-Conversion 3-Step Quote & Preview Form */}
            <div
              id="contact-form-card"
              className="lg:col-span-7 rounded-2xl bg-white border border-[#0A0A0C]/12 p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_-24px_rgba(10,10,12,0.16)]"
            >
              <div className="pb-6 border-b border-[#0A0A0C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A0A0C]">
                    {content.form.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-[#52525B]">
                    {content.form.subtitle}
                  </p>
                </div>

                {/* Quick WhatsApp Fast-Track */}
                <a
                  href={content.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-tactile inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-[#0A0A0C] hover:bg-[#FF4500] text-[#F4F3EE] hover:text-[#0A0A0C] font-body font-semibold text-xs shrink-0 self-start sm:self-auto"
                >
                  <IconWhatsApp className="w-3.5 h-3.5" />
                  <span>{content.contactsSection.quickWaBtn}</span>
                </a>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#FF4500]/12 text-[#C83400] flex items-center justify-center">
                    <IconCheckCircle className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h5 className="font-display font-bold text-2xl text-[#0A0A0C]">
                    {content.form.successThanks}, {fullName} — {content.form.successTitle}
                  </h5>
                  <p className="text-sm sm:text-base text-[#3F3F46] max-w-md mx-auto">
                    {content.form.successDesc}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="press-tactile px-5 py-3 min-h-[44px] rounded-full border border-[#0A0A0C]/20 hover:border-[#0A0A0C] text-sm font-semibold text-[#0A0A0C] cursor-pointer"
                    >
                      {content.form.sendAnother}
                    </button>
                    <a
                      href={whatsappFallbackHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-tactile inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#0A0A0C] text-[#F4F3EE] text-sm font-semibold"
                    >
                      <IconWhatsApp className="w-4 h-4" />
                      <span>{content.form.whatsappFallbackBtn}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-6 relative" noValidate>
                  <HoneypotField value={honeypot} onChange={setHoneypot} />

                  {/* 3-Step Indicator Tabs */}
                  <div
                    role="tablist"
                    aria-label="Fasi del modulo preventivo"
                    className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-[#F4F3EE] border border-[#0A0A0C]/10"
                  >
                    {content.form.stepLabels.map((label, idx) => {
                      const num = (idx + 1) as 1 | 2 | 3;
                      const active = step === num;
                      return (
                        <button
                          key={label}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => goToStep(num)}
                          className={`press-tactile py-2.5 px-2 min-h-[40px] rounded-lg font-mono-tech text-[11px] sm:text-xs text-center truncate cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#0A0A0C] text-[#F4F3EE] font-bold'
                              : 'text-[#52525B] hover:text-[#0A0A0C]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  {/* STEP 1: Contact Identity */}
                  <div className={step === 1 ? 'space-y-4' : 'hidden'}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="cf-fullname"
                          className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                        >
                          {content.form.fullName} <span className="text-[#C83400]">*</span>
                        </label>
                        <input
                          id="cf-fullname"
                          type="text"
                          required
                          minLength={2}
                          maxLength={FIELD_LIMITS.fullName}
                          autoComplete="name"
                          placeholder={content.form.fullNamePlaceholder}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={inputCls}
                        />
                        <span className="block text-[11px] text-[#52525B] mt-1">
                          {content.form.fullNameHelper}
                        </span>
                      </div>

                      <div>
                        <label
                          htmlFor="cf-activity"
                          className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                        >
                          {content.form.activityCity} <span className="text-[#C83400]">*</span>
                        </label>
                        <input
                          id="cf-activity"
                          type="text"
                          required
                          minLength={2}
                          maxLength={FIELD_LIMITS.activityCity}
                          placeholder={content.form.activityCityPlaceholder}
                          value={activityCity}
                          onChange={(e) => setActivityCity(e.target.value)}
                          className={inputCls}
                        />
                        <span className="block text-[11px] text-[#52525B] mt-1">
                          {content.form.activityCityHelper}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="cf-email"
                          className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                        >
                          {content.form.email} <span className="text-[#C83400]">*</span>
                        </label>
                        <input
                          id="cf-email"
                          type="email"
                          required
                          maxLength={FIELD_LIMITS.email}
                          autoComplete="email"
                          placeholder={content.form.emailPlaceholder}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={inputCls}
                        />
                        <span className="block text-[11px] text-[#52525B] mt-1">
                          {content.form.emailHelper}
                        </span>
                      </div>

                      <div>
                        <label
                          htmlFor="cf-phone"
                          className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                        >
                          {content.form.phone} <span className="text-[#C83400]">*</span>
                        </label>
                        <input
                          id="cf-phone"
                          type="tel"
                          required
                          inputMode="tel"
                          maxLength={FIELD_LIMITS.phone}
                          autoComplete="tel"
                          placeholder={content.form.phonePlaceholder}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={inputCls}
                        />
                        <span className="block text-[11px] text-[#52525B] mt-1">
                          {content.form.phoneHelper}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* STEP 2: Project Scope */}
                  <div className={step === 2 ? 'space-y-5' : 'hidden'}>
                    <div>
                      <span className="block text-xs font-semibold text-[#0A0A0C] mb-2">
                        {content.form.interestsTitle}{' '}
                        <span className="font-normal text-[#52525B]">
                          ({content.form.interestsHint})
                        </span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {content.form.interests.map((opt) => {
                          const selected = selectedInterests.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleInterest(opt.id)}
                              className={`press-tactile chip px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-medium border cursor-pointer ${
                                selected
                                  ? 'bg-[#0A0A0C] text-[#F4F3EE] border-[#0A0A0C]'
                                  : 'bg-[#F4F3EE] text-[#3F3F46] border-[#0A0A0C]/15 hover:border-[#0A0A0C]/40'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cf-hassite"
                        className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                      >
                        {content.form.hasSite} <span className="text-[#C83400]">*</span>
                      </label>
                      <input
                        id="cf-hassite"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.hasWebsite}
                        placeholder={content.form.hasSitePlaceholder}
                        value={hasWebsite}
                        onChange={(e) => setHasWebsite(e.target.value)}
                        className={inputCls}
                      />
                      <span className="block text-[11px] text-[#52525B] mt-1">
                        {content.form.hasSiteHelper}
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="cf-goal"
                        className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                      >
                        {content.form.mainGoal} <span className="text-[#C83400]">*</span>
                      </label>
                      <textarea
                        id="cf-goal"
                        rows={3}
                        required
                        minLength={3}
                        maxLength={FIELD_LIMITS.mainGoal}
                        placeholder={content.form.mainGoalPlaceholder}
                        value={mainGoal}
                        onChange={(e) => setMainGoal(e.target.value)}
                        className={`${inputCls} resize-none`}
                      />
                      <span className="block text-[11px] text-[#52525B] mt-1">
                        {content.form.mainGoalHelper}
                      </span>
                    </div>
                  </div>

                  {/* STEP 3: Optional Materials + Privacy + Submit */}
                  <div className={step === 3 ? 'space-y-4' : 'hidden'}>
                    <div className="text-xs font-mono-tech text-[#52525B] uppercase">
                      {content.form.optionalToggle} ({content.form.optionalLabel})
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="cf-brand"
                          className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                        >
                          {content.form.businessName}
                        </label>
                        <input
                          id="cf-brand"
                          type="text"
                          maxLength={FIELD_LIMITS.businessName}
                          placeholder={content.form.businessNamePlaceholder}
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cf-instagram"
                          className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                        >
                          {content.form.instagram}
                        </label>
                        <input
                          id="cf-instagram"
                          type="text"
                          maxLength={FIELD_LIMITS.instagram}
                          placeholder={content.form.instagramPlaceholder}
                          value={instagram}
                          onChange={(e) => setInstagram(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0A0A0C] mb-1.5">
                        {content.form.uploadLabel}
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml,.pdf,.zip,application/pdf,application/zip"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      {!selectedFile ? (
                        <div
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              fileInputRef.current?.click();
                            }
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={handleFileDrop}
                          onClick={() => fileInputRef.current?.click()}
                          className={`p-4 rounded-xl border border-dashed text-center cursor-pointer flex flex-col items-center justify-center gap-1.5 transition-colors ${
                            isDragging
                              ? 'border-[#FF4500] bg-[#FF4500]/5'
                              : 'border-[#0A0A0C]/20 bg-[#F4F3EE] hover:border-[#0A0A0C]/40'
                          }`}
                        >
                          <IconUploadCloud className="w-5 h-5 text-[#C83400]" strokeWidth={1.5} />
                          <span className="text-xs text-[#3F3F46]">{content.form.uploadHint}</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F4F3EE] border border-[#0A0A0C]/15">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <IconFileText className="w-5 h-5 text-[#C83400] shrink-0" strokeWidth={1.5} />
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#0A0A0C] truncate">
                                {selectedFile.name}
                              </div>
                              <div className="font-mono-tech text-[11px] text-[#52525B]">
                                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB ·{' '}
                                {content.form.uploadSelected}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleRemoveFile}
                            aria-label={content.form.uploadRemove}
                            className="p-2 text-[#52525B] hover:text-[#C83400] cursor-pointer"
                          >
                            <IconTrash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      )}

                      {fileError && (
                        <p className="text-xs text-[#C83400] mt-1.5">{fileError}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cf-logolink"
                        className="block text-xs font-semibold text-[#0A0A0C] mb-1.5"
                      >
                        {content.form.uploadOrLink}
                      </label>
                      <input
                        id="cf-logolink"
                        type="text"
                        maxLength={FIELD_LIMITS.logoLink}
                        placeholder={content.form.logoLinkPlaceholder}
                        value={logoLink}
                        onChange={(e) => setLogoLink(e.target.value)}
                        className={inputCls}
                      />
                    </div>

                    <div className="pt-2">
                      <PrivacyConsentField
                        id="privacy-contact-form"
                        checked={privacyAccepted}
                        onChange={setPrivacyAccepted}
                        onOpenPrivacy={() => onOpenLegal('privacy')}
                        variant="light"
                      />
                    </div>
                  </div>

                  {/* Error Message */}
                  {errorMessage && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-[#991B1B] bg-[#FEE2E2] border border-[#FCA5A5] px-4 py-3 rounded-xl"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {/* Step Navigation & Final Submit */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          playSubtleClick();
                          setErrorMessage(null);
                          setStep((s) => (s === 3 ? 2 : 1));
                        }}
                        className="press-tactile px-5 py-3 min-h-[48px] rounded-full border border-[#0A0A0C]/20 hover:border-[#0A0A0C] text-sm font-semibold text-[#0A0A0C] cursor-pointer"
                      >
                        {content.form.prevStep}
                      </button>
                    ) : (
                      <span className="text-xs text-[#52525B] font-mono-tech">
                        01 / 03
                      </span>
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => goToStep(step === 1 ? 2 : 3)}
                        className="press-tactile inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-full bg-[#0A0A0C] hover:bg-[#FF4500] text-[#F4F3EE] hover:text-[#0A0A0C] text-sm font-semibold cursor-pointer"
                      >
                        <span>{content.form.nextStep}</span>
                        <IconArrowRight className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 sm:justify-end">
                        <a
                          href={whatsappFallbackHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="press-tactile inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-full border border-[#0A0A0C]/20 hover:border-[#0A0A0C] text-xs sm:text-sm font-semibold text-[#0A0A0C]"
                        >
                          <IconWhatsApp className="w-4 h-4 text-[#059669]" />
                          <span>{content.form.whatsappFallbackBtn}</span>
                        </a>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="press-tactile inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] disabled:opacity-60 text-[#0A0A0C] font-semibold text-sm cursor-pointer"
                        >
                          <span>
                            {isSubmitting ? content.form.submitting : content.form.submit}
                          </span>
                          <IconArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] text-[#52525B] font-mono-tech text-center pt-1">
                    {content.form.reassurance}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (DARK OBSIDIAN #0A0A0C) */}
      <footer className="bg-[#0A0A0C] text-[#F4F3EE] border-t border-white/10 py-10 sm:py-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#8E8E93]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <img
              src={ASSETS.logo.src}
              width={ASSETS.logo.width}
              height={ASSETS.logo.height}
              alt="Antony Carrion — Web Designer"
              loading="lazy"
              decoding="async"
              className="h-6 w-auto object-contain select-none"
            />
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech text-[#F4F3EE]">
              © 2026 {content.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{content.footer.rights}</span>
          </div>

          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#F4F3EE] transition-colors min-h-[36px] cursor-pointer"
            >
              {content.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#F4F3EE] transition-colors min-h-[36px] cursor-pointer"
            >
              {content.footer.cookies}
            </button>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="hover:text-[#F4F3EE] transition-colors min-h-[36px] cursor-pointer"
            >
              {content.footer.preferences}
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <span className="font-mono-tech text-[#8E8E93]">{content.role}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="press-tactile px-3.5 py-2 min-h-[36px] rounded-full border border-white/15 hover:border-[#FF4500] text-[#F4F3EE] font-mono-tech text-xs cursor-pointer"
            >
              {content.footer.backToTop} ↑
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
