import Link from 'next/link';

import { StatusPage } from '@/components/shared/StatusPage';
import { buttonVariants } from '@/components/ui/button';

export default function NotFound() {
  return (
    <StatusPage
      eyebrow="404"
      title="This page doesn't exist."
      description="The link may be broken, or the page may have moved. Everything lives on the home page."
      actions={
        <Link href="/" className={buttonVariants()}>
          Back to home
        </Link>
      }
    />
  );
}
