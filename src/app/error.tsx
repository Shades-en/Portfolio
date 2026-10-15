'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import { StatusPage } from '@/components/shared/StatusPage';
import { Button, buttonVariants } from '@/components/ui/button';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <StatusPage
      eyebrow={error.digest ? `Error ${error.digest}` : 'Error'}
      title="Something went wrong."
      description="An unexpected error interrupted the page. Try again, or head back to the home page."
      actions={
        <>
          <Button onClick={reset}>Try again</Button>
          <Link href="/" className={buttonVariants({ variant: 'outline' })}>
            Back to home
          </Link>
        </>
      }
    />
  );
}
