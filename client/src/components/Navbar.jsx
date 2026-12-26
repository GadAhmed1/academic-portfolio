"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const Logo = () => (
  <a href="#home" className="logo-link" aria-label="Gad Ahmed - Professional Data Analyst">
    <div className="logo-dot"></div>
    <span className="logo-text">GAD.Ahmed</span>
  </a>
);

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const github = process.env.NEXT_PUBLIC_GITHUB_URL || "#";
  const linkedin = process.env.NEXT_PUBLIC_LINKED_URL || "#";

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="navbar-wrapper">
        <nav className={`navbar-container ${isScrolled ? "scrolled" : ""}`} aria-label="Main Navigation">
          <button className="menu-btn" onClick={() => setIsMenuOpen(true)} aria-label="Open Menu">
            <div className="hamburger">
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </div>
            <span className="menu-text">MENU</span>
          </button>

          <Logo />

          <a href="#contact" className="contact-btn">
            <span className="contact-text">CONTACT ME</span>
          </a>
        </nav>
      </header>

      <div className={`menu-overlay ${isMenuOpen ? "open" : ""}`} aria-hidden={!isMenuOpen}>
        <button className="close-btn" onClick={closeMenu} aria-label="Close Menu">✕</button>
        <div className="menu-content">
          <nav className="menu-links">
            <a href="#home" onClick={closeMenu}>HOME</a>
            <a href="#projects" onClick={closeMenu}>PROJECTS</a>
            <a href="#skills" onClick={closeMenu}>SKILLS</a>
            <a href="#about" onClick={closeMenu}>ABOUT ME</a>
            <a href="#contact" onClick={closeMenu}>GET IN TOUCH</a>
          </nav>

          {/* سكشن السوشيال ميديا بعد التعديل */}
          <div className="menu-socials">
            <p className="social-text">Connect with me here</p>
            <div className="social-links">
              <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        
        section {
          scroll-margin-top: 100px;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Manrope', sans-serif; }
        
        .navbar-wrapper {
          position: fixed; top: 24px; left: 50%; transform: translateX(-50%);
          width: 95%; max-width: 1220px; z-index: 100;
        }

        .navbar-container {
          display: flex; align-items: center; justify-content: space-between;
          background: #fff; border-radius: 100px; padding: 10px 12px;
          position: relative;
          box-shadow: 0 0px 0px rgba(0,0,0,0);
          transition: all 0.4s ease;
        }

        .navbar-container.scrolled {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
        }

        .menu-btn {
          display: flex; align-items: center; gap: 10px; background: none;
          border: none; cursor: pointer; padding: 13px 20px; width: 140px;
        }
        .hamburger { display: flex; flex-direction: column; gap: 5px; width: 20px; }
        .hamburger-line { width: 100%; height: 1.5px; background: #000; }
        .menu-text { font-weight: 700; font-size: 17px; color: #000; }

        .logo-link {
          position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
          display: flex; align-items: center; gap: 10px; text-decoration: none; color: #000;
        }
        .logo-dot { width: 30px; height: 30px; background: #000; border-radius: 50%; }
        .logo-text { font-weight: 400; font-size: 20px; text-transform: uppercase; }

        .contact-btn {
          text-decoration: none; color: #000; border: 0.9px solid black;
          padding: 12px 25px; border-radius: 100px; font-weight: 600; font-size: 16px;
          transition: 0.3s;
        }
        .contact-btn:hover { background: #000; color: #fff; }

        .menu-overlay {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: #030712; z-index: 200; display: flex; align-items: center;
          justify-content: center; transform: translateY(-100%);
          transition: transform 0.6s cubic-bezier(0.85, 0, 0.15, 1);
        }

        .menu-overlay.open { transform: translateY(0); }

        .close-btn {
          position: absolute; top: 40px; right: 40px; background: none;
          border: none; color: #fff; font-size: 30px; cursor: pointer;
        }

        .menu-content { text-align: center; color: #fff; width: 100%; }

        .menu-links { display: flex; flex-direction: column; gap: 20px; }
        .menu-links a {
          font-size: clamp(40px, 8vw, 80px);
          font-weight: 800; color: transparent; -webkit-text-stroke: 1px #ffffff50;
          text-decoration: none; transition: 0.4s; text-transform: uppercase;
        }
        .menu-links a:hover { -webkit-text-stroke: 1px #fff; color: #fff; }

        /* تعديلات السوشيال ميديا الجديدة */
        .menu-socials {
          margin-top: clamp(60px, 12vh, 120px); /* نزلناها لتحت أكتر */
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease 0.3s;
        }

        .menu-overlay.open .menu-socials {
          opacity: 1;
          transform: translateY(0);
        }

        .social-text {
          color: rgba(255, 255, 255, 0.4); /* شفافية في البداية */
          font-size: 11px; /* حجم أصغر */
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          transition: color 0.3s ease;
          cursor: default;
        }

        .social-text:hover {
          color: rgba(255, 255, 255, 1); /* إضاءة كاملة عند الهوفر */
        }

        .social-links {
          display: flex;
          gap: 25px;
        }

        .social-links a {
          color: rgba(255, 255, 255, 0.5); /* شفافية للينكات في البداية */
          text-decoration: none;
          font-size: 14px; /* تصغير حجم اللينكات شوية ليتناسب مع التصميم */
          font-weight: 600;
          letter-spacing: 1px;
          position: relative;
          text-transform: uppercase;
          transition: color 0.3s ease;
        }

        .social-links a:hover {
          color: rgba(255, 255, 255, 1); /* اللون بيوضح بالكامل لما تقف عليه */
        }

        .social-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: #fff;
          transition: width 0.3s ease;
        }

        .social-links a:hover::after {
          width: 100%;
        }

        @media (max-width: 768px) {
          .menu-text { display: none; }
          .menu-btn { width: auto; padding: 10px; }
          .contact-btn { display: none; }
          .logo-text { font-size: 16px; }
          
          .social-text { font-size: 10px; }
          .social-links a { font-size: 12px; }
          .menu-socials { margin-top: 50px; }
        }
      `}</style>
    </>
  );
}