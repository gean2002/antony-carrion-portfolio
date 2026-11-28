import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PrivacyConsentFieldProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onOpenPrivacy: () => void;
  variant?: 'light' | 'dark';
}

export const PrivacyConsentField: React.FC<PrivacyConsentFieldProps> = ({
  id,
  checked,
  onChange,
  onOpenPrivacy,
  variant = 'light',
}) => {
  const { content } = useLanguage();
  const isLight = variant === 'light';

  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={`mt-1 w-5 h-5 shrink-0 rounded border accent-[#FF4500] cursor-pointer ${
          isLight ? 'border-[#0A0A0C]/30 bg-white' : 'border-white/25 bg-[#121216]'
        }`}
      />
      <label
        htmlFor={id}
        className={`text-xs sm:text-sm leading-relaxed cursor-pointer ${
          isLight ? 'text-[#3F3F46]' : 'text-[#A1A1AA]'
        }`}
      >
        {content.form.privacyPre}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onOpenPrivacy();
          }}
          className={`underline underline-offset-2 font-semibold cursor-pointer ${
            isLight
              ? 'text-[#C83400] hover:text-[#0A0A0C]'
              : 'text-[#FF632B] hover:text-[#F4F3EE]'
          }`}
        >
          {content.form.privacyLink}
        </button>
        {content.form.privacyPost}{' '}
        <span className={isLight ? 'text-[#C83400]' : 'text-[#FF632B]'}>*</span>
      </label>
    </div>
  );
};

export const HoneypotField: React.FC<{
  value: string;
  onChange: (v: string) => void;
}> = ({ value, onChange }) => (
  <div
    aria-hidden="true"
    style={{
      position: 'absolute',
      left: '-10000px',
      width: 1,
      height: 1,
      overflow: 'hidden',
    }}
  >
    <label>
      Website
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  </div>
);
