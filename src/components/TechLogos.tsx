import React from 'react';
import { TechItem } from '../content/portfolio-data';
import {
  IconFileCode2,
  IconPalette,
  IconBraces,
  IconAtom,
  IconWind,
  IconShoppingBag,
  IconWorkflow,
  IconCalendar,
} from './Icons';

export const TechLogo: React.FC<{ type: TechItem['iconType']; className?: string }> = ({
  type,
  className = 'w-5 h-5',
}) => {
  switch (type) {
    case 'html':
      return <IconFileCode2 className={className} strokeWidth={1.5} />;
    case 'css':
      return <IconPalette className={className} strokeWidth={1.5} />;
    case 'js':
      return <IconBraces className={className} strokeWidth={1.5} />;
    case 'nextjs':
      return <IconAtom className={className} strokeWidth={1.5} />;
    case 'tailwind':
      return <IconWind className={className} strokeWidth={1.5} />;
    case 'shopify':
      return <IconShoppingBag className={className} strokeWidth={1.5} />;
    case 'stitch':
      return <IconWorkflow className={className} strokeWidth={1.5} />;
    case 'google-calendar':
      return <IconCalendar className={className} strokeWidth={1.5} />;
    default:
      return <IconFileCode2 className={className} strokeWidth={1.5} />;
  }
};
