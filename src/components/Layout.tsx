import React, { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';

export default function Layout() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-white text-brand-dark font-sans antialiased min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Mouse Follower */}
      <div 
        className="mouse-follower hidden lg:block"
        style={{ 
          left: mousePos.x, 
          top: mousePos.y,
        }}
      />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-dark z-50 origin-left"
        style={{ scaleX }}
      />

      {/* BEGIN: MainHeader */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-[1400px] mx-auto px-8 py-6 flex items-center justify-between w-full relative z-10"
      >
        <div className="flex items-center gap-12">
          {/* Logo Container */}
          <Link className="flex items-center gap-2 group" to="/">
            <motion.div 
              whileHover={{ rotate: 180 }}
              className="w-6 h-6 bg-black rounded-md flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
            </motion.div>
            <span className="font-bold text-xl tracking-tight text-black">maya</span>
          </Link>
          {/* Primary Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black">
            {['Docs', 'Download', 'Enterprise', 'Den'].map((item) => (
              <Link 
                key={item}
                className="hover:text-black transition-colors relative group" 
                to={`/${item.toLowerCase()}`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-dark transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>
        </div>
        {/* Secondary Navigation */}
        <div className="flex items-center gap-6 text-sm font-medium text-black">
          <Link className="hover:underline transition-colors" to="/download">Download for free</Link>
          <motion.a 
            whileHover={{ scale: 1.1 }}
            className="flex items-center gap-2 hover:underline transition-colors" 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
            </svg>
            <span>11.4k</span>
          </motion.a>
        </div>
      </motion.header>
      {/* END: MainHeader */}

      <main className="flex-grow relative z-10">
        <Outlet />
      </main>

      {/* BEGIN: MainFooter */}
      <footer className="max-w-[1400px] mx-auto px-8 pt-24 pb-12 border-t border-gray-100 w-full relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2">
            <Link className="flex items-center gap-2 mb-6" to="/">
              <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-black">maya</span>
            </Link>
            <p className="text-black max-w-xs mb-8">The open source alternative for collaborative AI workflows. Powerful, private, and extensible.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-black">Product</h4>
            <ul className="space-y-4 text-sm text-black">
              <li><Link className="hover:underline transition-colors" to="/download">Download</Link></li>
              <li><Link className="hover:underline transition-colors" to="/features">Features</Link></li>
              <li><Link className="hover:underline transition-colors" to="/enterprise">Enterprise</Link></li>
              <li><Link className="hover:underline transition-colors" to="/security">Security</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-black">Resources</h4>
            <ul className="space-y-4 text-sm text-black">
              <li><Link className="hover:underline transition-colors" to="/docs">Documentation</Link></li>
              <li><Link className="hover:underline transition-colors" to="/api-reference">API Reference</Link></li>
              <li><Link className="hover:underline transition-colors" to="/den">Community</Link></li>
              <li><Link className="hover:underline transition-colors" to="/blog">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-black">Company</h4>
            <ul className="space-y-4 text-sm text-black">
              <li><Link className="hover:underline transition-colors" to="/about">About</Link></li>
              <li><Link className="hover:underline transition-colors" to="/terms">Terms</Link></li>
              <li><Link className="hover:underline transition-colors" to="/privacy">Privacy</Link></li>
              <li><Link className="hover:underline transition-colors" to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-50 gap-6">
          <p className="text-sm text-black">© 2024 MAYA. Open source and secure.</p>
          <div className="flex items-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-black hover:opacity-70" 
              href="#"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
              </svg>
            </motion.a>
          </div>
        </div>
      </footer>
      {/* END: MainFooter */}
    </div>
  );
}
