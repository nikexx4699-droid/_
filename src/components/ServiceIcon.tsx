import {
  Activity,
  Clock,
  HeartPulse,
  MessageCircleHeart,
  Microscope,
  Moon,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import type {ServiceIconKey} from '../data/servicesData';

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({iconKey, className = 'w-5 h-5'}: ServiceIconProps) {
  switch (iconKey) {
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'moon':
      return <Moon className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'messageCircleHeart':
      return <MessageCircleHeart className={className} aria-hidden="true" />;
    case 'stethoscope':
    default:
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}
