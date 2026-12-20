import React from 'react';
import Link from 'next/link';
import { profile } from '@/data/portfolio';
import styles from './ToolPortfolioBridge.module.css';
import { PublicImage } from '@/components/PublicImage';

export function ToolPortfolioBridge() {
  return (
    <aside className={styles.bridge} aria-label="About the tool creator">
      <PublicImage src={profile.portrait} alt={profile.name} sizes="64px" loading="lazy" />
      <p><Link href="/about/">{profile.name}</Link> built these tools. I also build the boards, firmware and apps around them.</p>
      <nav aria-label="Explore Ahmed's work" className={styles.links}>
        <Link href="/work/embedded-iot/">See my projects</Link>
        <Link href="/notes/">Read my notes</Link>
        <Link href="/contact/">Contact me</Link>
      </nav>
    </aside>
  );
}
