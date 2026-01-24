// features/home/components/Footer.tsx
import Link from 'next/link';
import { Github as LucideGithub, Twitter as LucideTwitter } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    {
      href: 'https://github.com/Chandan-kr-tiwari',
      icon: (
        <LucideGithub className="w-5 h-5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors" />
      ),
    },
    {
      href: 'https://x.com/tiwarii_chandan', // replace with your actual Twitter handle
      icon: (
        <LucideTwitter className="w-5 h-5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors" />
      ),
    },
  ];

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-3">
      <div className="mx-auto max-w-7xl px-4 flex flex-col items-center gap-4 text-center">
        <div className="flex gap-4">
          {socialLinks.map((link, idx) => (
            <Link key={idx} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.icon}
            </Link>
          ))}
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} Chandan Kr. Tiwari. All rights reserved.
        </p>
      </div>
    </footer>
  );
}


