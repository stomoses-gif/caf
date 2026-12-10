import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  fallbackSrc,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'Claire Aid Foundation',
  fallbackSubtitle = 'Plateau State, Nigeria',
  priority = false,
}: MediaFrameProps) {
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src || fallbackSrc);
  const [failedCompletely, setFailedCompletely] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
    setFailedCompletely(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (currentSrc && fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailedCompletely(true);
    }
  };

  if (!currentSrc || failedCompletely) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#F3F4F1] via-[#E8ECE8] to-[#DCE4DF] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-[#0B6E4F]/10 text-[#0B6E4F] flex items-center justify-center mb-3">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-[#111312]">{fallbackTitle}</p>
        <p className="text-xs text-[#575E5A] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEFEA] ${className}`}>
      <img
        src={currentSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={handleError}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
