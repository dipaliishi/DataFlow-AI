import { memo } from 'react';
import Link from 'next/link';
import { ChevronRightIcon } from '@/app/components/icons';

interface CTAButtonProps {
  cta: string;
  highlighted: boolean;
}

const CTAButton = memo(function CTAButton({ cta, highlighted }: CTAButtonProps) {
  return (
    <Link
      href="#"
      className={`
        mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5
        font-body text-sm font-semibold transition-colors duration-200
        ${
          highlighted
            ? 'bg-forsythia text-noir hover:bg-saffron'
            : 'bg-noir text-white hover:bg-expedition'
        }
      `}
    >
      {cta}
      <ChevronRightIcon size={14} />
    </Link>
  );
});

export default CTAButton;
