import React, { useState, useEffect } from 'react';
import { scrollToSection } from '../../utils/scroll';

const EMAIL_ADDRESS = 'anushka.kp.joshi@gmail.com';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const helper = document.createElement('textarea');
        helper.value = EMAIL_ADDRESS;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-deep-dark text-off-white pt-32 pb-12 px-6 md:px-12 min-h-screen flex flex-col justify-between"
    >
      <div className="max-w-[1400px] mx-auto w-full flex-grow flex flex-col justify-center">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-8 block">
            End of Issue 01
          </span>

          <h2 className="text-[2.75rem] sm:text-6xl md:text-8xl lg:text-[140px] leading-[0.88] font-serif tracking-tight mb-16">
            LET'S BUILD
            <br />
            <span className="italic text-accent">SOMETHING</span>
            <br />
            MEANINGFUL.
          </h2>

          <div className="flex flex-col md:flex-row gap-10 md:gap-24 text-lg font-serif">
            <div>
              <p className="text-sm font-sans font-semibold tracking-widest uppercase text-off-white/60 mb-2">
                Location
              </p>
              <p>Mumbai, India</p>
            </div>
            <div>
              <p className="text-sm font-sans font-semibold tracking-widest uppercase text-off-white/60 mb-2">
                Availability
              </p>
              <p>Open for Opportunities</p>
            </div>
            <div>
              <p className="text-sm font-sans font-semibold tracking-widest uppercase text-off-white/60 mb-2">
                Inquiries
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${EMAIL_ADDRESS}?subject=Portfolio%20Inquiry`}
                  className="hover:text-accent border-b border-transparent hover:border-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm"
                >
                  {EMAIL_ADDRESS}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 border border-off-white/20 text-off-white/75 hover:border-accent hover:text-accent transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="max-w-[1400px] mx-auto w-full border-t border-off-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm font-semibold tracking-widest uppercase text-off-white/60 text-center md:text-left">
          © 2026 Anushka Joshi. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm font-semibold tracking-widest uppercase">
          <a
            href="https://www.linkedin.com/in/anushka-joshi-b0209028a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="hover:text-accent active:scale-95 transition-all duration-200 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/anushka-j18"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="hover:text-accent active:scale-95 transition-all duration-200 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm"
          >
            GitHub
          </a>
          <a
            href="/Anushka_Joshi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Resume PDF (opens in a new tab)"
            className="hover:text-accent active:scale-95 transition-all duration-200 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm"
          >
            View Resume
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            aria-label="Scroll back to top"
            className="text-off-white/60 hover:text-accent active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm"
          >
            Top &uarr;
          </button>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
