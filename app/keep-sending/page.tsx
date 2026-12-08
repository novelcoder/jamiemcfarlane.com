import type { Metadata } from 'next';
import Image from 'next/image';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import courier from '@/public/images/keep-sending/courier-desert-mailbox.jpg';

import styles from './page.module.css';

const title = "You're staying | Jamie McFarlane";
const message = "You're staying, glad to have you.";

// Reached only from the re-engagement email, so keep it out of search results.
export const metadata: Metadata = {
  title,
  description: message,
  robots: { index: false, follow: true },
};

export default function KeepSendingPage() {
  return (
    <>
      <SiteHeader />
      <main className={`${styles.page} site-shell`}>
        <Image
          className={styles.art}
          src={courier}
          alt="A small flying saucer uses a robotic arm to deliver an envelope to a roadside mailbox in the desert."
          sizes="(max-width: 66rem) 100vw, 64rem"
          loading="eager"
          fetchPriority="high"
        />
        <h1 className={styles.message}>{message}</h1>
      </main>
      <SiteFooter />
    </>
  );
}
