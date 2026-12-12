import Link from 'next/link';
import { CATEGORIES } from '@/lib/products';

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.5-1.5h1.4V5.1c-.3 0-1.1-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8.6v3h2.5v7h2.4z" />,
  },
  {
    label: 'Twitter',
    href: 'https://x.com',
    icon: <path d="M18.2 4h2.9l-6.3 7.2L22.3 20h-5.8l-4.5-5.9L6.8 20H3.9l6.7-7.7L3.5 4h6l4.1 5.4L18.2 4zm-1 14.4h1.6L8 5.5H6.3l10.9 12.9z" />,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16.8" cy="7.2" r="1.1" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 sm:px-6 lg:px-8 py-12 sm:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold">Filters</h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={category.slug === 'all' ? '/' : `/?category=${category.slug}`}
                  className="hover:underline"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">About Us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/about" className="hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Follow Us</h2>
          <ul className="mt-4 flex gap-3">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand transition hover:bg-brand/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    {social.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-white/70">
        © 2026 Whatbytes Shop. All rights reserved.
      </div>
    </footer>
  );
}
