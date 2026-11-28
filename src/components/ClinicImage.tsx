import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ClinicImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#eff8f8] via-[#e7f0f8] to-[#dbe8f4] text-[#0b2545] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-10 h-10 text-[#0d7377] mb-3" aria-hidden="true" />
        <p className="font-display font-semibold text-base text-[#0b2545]">
          {fallbackTitle}
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Dr. Kumar Clinic · Gwalior
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
