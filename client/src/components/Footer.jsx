"use client";

import React from "react";

export default function SimpleFooter() {
  const github = process.env.NEXT_PUBLIC_GITHUB_URL || "#";
  const linkedin = process.env.NEXT_PUBLIC_LINKED_URL || "#";

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* جهة اليسار: الحقوق */}
          <p className="copyright">
            © {new Date().getFullYear()} — Gad Ahmed
          </p>

          {/* جهة اليمين: الروابط */}
          <div className="footer-links">
            <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <span className="status-dot">Available for work</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          width: 100%;
          padding: 40px 0;
          border-top: 1px solid #f3f4f6;
          margin-top: 40px;
        }

        .container {
          width: 95%;
          max-width: 1220px;
          margin: 0 auto;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .copyright {
          font-size: 14px;
          color: #6b7280;
          font-weight: 400;
        }

        .footer-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .footer-links a {
          font-size: 14px;
          color: #030712;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .footer-links a:hover {
          color: #6366f1; /* لون خفيف عند التمرير */
        }

        .status-dot {
          font-size: 13px;
          color: #10b981; /* لون أخضر */
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .status-dot::before {
          content: "";
          width: 6px;
          height: 6px;
          background: #10b981;
          border-radius: 50%;
        }

        @media (max-width: 640px) {
          .footer-content {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}