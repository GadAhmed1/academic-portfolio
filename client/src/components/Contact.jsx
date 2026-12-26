"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";

// ==========================================
// 1. Hook للأنيميشن (نفس المستخدم سابقاً)
// ==========================================
const useInView = (options = { threshold: 0.2 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, isVisible];
};

export default function ContactSection() {
  const [ref, isVisible] = useInView();

  // جلب البيانات من Env (مع وضع قيم احتياطية)
  const email = process.env.NEXT_PUBLIC_EMAIL || "amrdn.lab@gmail.com";
  const github = process.env.NEXT_PUBLIC_GITHUB_URL || "#";
  const linkedin = process.env.NEXT_PUBLIC_LINKED_URL || "#";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="contact-container">
      <div
        ref={ref}
        className={`contact-card ${isVisible ? "animate-fade-up-zoom" : ""}`}
      >
        {/* الجزء العلوي: العنوان */}
        <div className="content">
          <h2 className="title">
            Do you want to <br /> contact me?
          </h2>
          <p className="subtitle">Feel free to reach out for collaborations or just a friendly hello</p>

<a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
  target="_blank"
  rel="noopener noreferrer"
  className="email-link"
>
  {email}
</a>
        </div>

        {/* الروابط الاجتماعية (Secondary Links) */}
        <div className="social-links">
          <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="/resume.pdf" target="_blank">Resume</a>
        </div>

        {/* الفوتر الصغير داخل الكارت */}
        <div className="footer-bottom">
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#about">About me</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="copyright-group">
            <span>©{new Date().getFullYear()} - All rights reserved</span>
            <button onClick={scrollToTop} className="back-to-top">
              Back to Top
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9.5V2.5M6 2.5L2.5 6M6 2.5L9.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-container {
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 80px 0 40px;
        }

        .contact-card {
          width: 95%;
          max-width: 1220px;
          background-color: #030712; /* اللون الداكن من المثال */
          border-radius: 40px;
          padding: 80px 60px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          color: white;
          opacity: 0; /* للأنيميشن */
        }

        .animate-fade-up-zoom {
          animation: fadeUpZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeUpZoom {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .title {
          font-size: clamp(40px, 8vw, 84px);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -3px;
          margin-bottom: 24px;
        }

        .subtitle {
          font-size: 18px;
          color: #9ca3af;
          margin-bottom: 12px;
        }

        .email-link {
          font-size: clamp(20px, 4vw, 32px);
          color: white;
          text-decoration: none;
          font-weight: 400;
          border-bottom: 1px solid rgba(255,255,255,0.2);
          padding-bottom: 4px;
          transition: 0.3s;
        }

        .email-link:hover {
          border-color: white;
          opacity: 0.8;
        }

        .social-links {
          display: flex;
          gap: 24px;
          margin-top: 60px;
        }

        .social-links a {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: 0.3s;
        }

        .social-links a:hover {
          color: white;
        }

        /* الفوتر السفلي */
        .footer-bottom {
          width: 100%;
          margin-top: 100px;
          padding-top: 40px;
          border-top: 1px solid rgba(255,255,255,0.1);
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .nav-links {
          display: flex;
          justify-content: center;
          gap: 30px;
        }

        .nav-links :global(a) {
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
        }

        .copyright-group {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #4b5563;
          font-size: 13px;
        }

        .back-to-top {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          transition: 0.3s;
        }

        .back-to-top:hover {
          transform: translateY(-3px);
        }

        @media (max-width: 768px) {
          .contact-card {
            padding: 60px 20px 30px;
            border-radius: 32px;
          }
          .nav-links {
            flex-wrap: wrap;
            gap: 15px;
          }
          .copyright-group {
            flex-direction: column-reverse;
            gap: 20px;
          }
        }
      `}</style>
    </section>
  );
}