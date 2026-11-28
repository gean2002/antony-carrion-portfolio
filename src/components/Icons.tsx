import React from 'react';

export interface IconProps {
  className?: string;
  strokeWidth?: number;
  'aria-hidden'?: boolean;
}

const baseProps = (className = 'w-4 h-4', strokeWidth = 1.5, ariaHidden = true) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': ariaHidden,
});

// Icons retrieved from Lucide collection via better-icons CLI (uniform 1.5px stroke)
export const IconArrowRight: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M5 12h14m-7-7l7 7l-7 7" />
  </svg>
);

export const IconArrowUpRight: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M7 7h10v10M7 17L17 7" />
  </svg>
);

export const IconArrowDown: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12 5v14m7-7l-7 7l-7-7" />
  </svg>
);

export const IconChevronDown: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="m6 9l6 6l6-6" />
  </svg>
);

export const IconMenu: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M4 5h16M4 12h16M4 19h16" />
  </svg>
);

export const IconX: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const IconCheckCircle: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9l-5.5 5.5L8 12" />
  </svg>
);

export const IconExternalLink: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M15 3h6v6m-11 5L21 3m-3 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

export const IconLayers: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
    <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
  </svg>
);

export const IconCode2: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="m18 16l4-4l-4-4M6 8l-4 4l4 4m8.5-12l-5 16" />
  </svg>
);

export const IconLayoutTemplate: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <rect width="18" height="7" x="3" y="3" rx="1" />
    <rect width="9" height="7" x="3" y="14" rx="1" />
    <rect width="5" height="7" x="16" y="14" rx="1" />
  </svg>
);

export const IconShoppingBag: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M16 10a4 4 0 0 1-8 0M3.103 6.034h17.794" />
    <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
  </svg>
);

export const IconHeadphones: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
  </svg>
);

export const IconMessageSquare: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
  </svg>
);

export const IconCompass: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <circle cx="12" cy="12" r="10" />
    <path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
  </svg>
);

export const IconTerminal: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12 19h8M4 17l6-6l-6-6" />
  </svg>
);

export const IconShieldCheck: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12l2 2l4-4" />
  </svg>
);

export const IconRocket: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
    <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
  </svg>
);

export const IconMail: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect width="20" height="16" x="2" y="4" rx="2" />
  </svg>
);

export const IconPhone: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384" />
  </svg>
);

export const IconMapPin: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconClock: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export const IconUploadCloud: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12 13v8m-7-4.25A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
    <path d="m9 16l3-3l3 3" />
  </svg>
);

export const IconFileText: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8" />
  </svg>
);

export const IconTrash2: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

export const IconCookie: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M11 17h.01m.486-15c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368a.713.713 0 0 1 .758.757a4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918A10 10 0 0 1 11.496 2M12 12h.01M16 16h.01M16 3h.01M21 4h.01M21 8h.01M7 14h.01M9 8h.01" />
  </svg>
);

export const IconGraduationCap: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </svg>
);

export const IconTrendingUp: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M16 7h6v6" />
    <path d="m22 7l-8.5 8.5l-5-5L2 17" />
  </svg>
);

export const IconAward: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
    <circle cx="12" cy="8" r="6" />
  </svg>
);

export const IconFileCode2: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4M5 12l-3 3l3 3m4 0l3-3l-3-3" />
  </svg>
);

export const IconPalette: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
  </svg>
);

export const IconBraces: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1m8 0h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
  </svg>
);

export const IconAtom: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <circle cx="12" cy="12" r="1" />
    <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9c-4.54-4.52-9.87-6.54-11.9-4.5c-2.04 2.03-.02 7.36 4.5 11.9c4.54 4.52 9.87 6.54 11.9 4.5" />
    <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9c-2.03-2.04-7.36-.02-11.9 4.5c-4.52 4.54-6.54 9.87-4.5 11.9c2.03 2.04 7.36.02 11.9-4.5" />
  </svg>
);

export const IconWind: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M12.8 19.6A2 2 0 1 0 14 16H2m15.5-8a2.5 2.5 0 1 1 2 4H2m7.8-7.6A2 2 0 1 1 11 8H2" />
  </svg>
);

export const IconWorkflow: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <rect width="8" height="8" x="3" y="3" rx="2" />
    <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    <rect width="8" height="8" x="13" y="13" rx="2" />
  </svg>
);

export const IconCalendar: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M8 2v3m8-3v3" />
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
  </svg>
);

export const IconPlus: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M5 12h14m-7-7v14" />
  </svg>
);

export const IconMinus: React.FC<IconProps> = ({ className, strokeWidth }) => (
  <svg {...baseProps(className, strokeWidth)}>
    <path d="M5 12h14" />
  </svg>
);

export const IconWhatsApp: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
