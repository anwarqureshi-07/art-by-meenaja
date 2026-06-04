import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border-subtle bg-bg-primary py-12 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
          {/* Logo & Bio Column */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left space-y-3">
            <Link 
              href="/" 
              className="font-serif text-2xl tracking-[0.2em] uppercase text-text-primary hover:text-accent-gold transition-colors duration-300"
            >
              MM
            </Link>
            <p className="max-w-xs text-xs tracking-wider text-text-secondary">
              Thoughts. Stories. Paintings. A journal of emotional connections.
            </p>
          </div>

          {/* Email Connection Column */}
          <div className="flex items-center space-x-3">
            <span className="text-xxs uppercase tracking-widest text-text-secondary select-none">Connect</span>
            <a
              href="mailto:meenajamorri@gmail.com"
              className="flex items-center gap-2 text-xs text-text-primary hover:text-accent-gold transition-colors duration-300 group"
              aria-label="Send Email"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-accent-gold group-hover:scale-110 transition-transform">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              meenajamorri@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-border-subtle pt-8 text-center">
          <p className="text-xxs tracking-widest uppercase text-text-secondary">
            &copy; {currentYear} Art By Meenaja. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
