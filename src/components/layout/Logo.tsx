import Image from 'next/image';

import { linkFocusClassName } from '@/components/shared/ArrowLink';
import { profile } from '@/lib/content';
import { cn } from '@/lib/utils';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <a href="#top" className={cn('flex shrink-0 items-center gap-2.5', linkFocusClassName, className)}>
      <Image
        src={profile.profileImage}
        alt=""
        width={56}
        height={56}
        className="size-7 rounded-full object-cover grayscale"
      />
      <span
        className={cn(
          'text-foreground',
          compact ? 'text-sm font-bold' : 'text-xl font-medium',
        )}
      >
        {profile.name}
      </span>
    </a>
  );
}
