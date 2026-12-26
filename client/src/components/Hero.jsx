"use client";

import Link from "next/link";

// ------------------- مكون الهيرو (النصوص وزر التواصل) -------------------
function Hero() {
  return (
    <section  id="home" className="hero-wrapper">
      <div className="hero-container">
        <div className="hero-content">
          <h4 className="sub-title">
            Hello, I’m <span className="name-highlight">Gad</span>
          </h4>

          <h1 className="main-title">
            I’m bringing data to life <br className="hide-mobile" />
            with lasting impact.
          </h1>

          <p className="description">
            I create digital products and data visualizations that focus on{" "}
            <br className="hide-mobile" />
            the user’s needs and fit the professional product strategy.
          </p>

          <div className="cta-box">
            <a
              href="#contact"
              className="hero-contact-btn"
              style={{
                padding: "19px 58px",
                fontSize: "17px",
                marginBottom: "20px",
                border: "1px solid #000",
                borderRadius: "9999px",
                background: "transparent",
                color: "#000",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                transition: "all 0.4s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#000";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#000";
                e.currentTarget.style.transform = "translateY(0px)";
              }}
            >
              <span className="btn-text">CONTACT ME</span>
              <span className="btn-icon" style={{ transition: "0.3s ease" }}>
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* --- الأنيميشن --- */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .hero-wrapper {
          width: 100%;
          padding-top: 120px;
          padding-bottom: 20px;
          display: flex;
          justify-content: center;
        }

        .hero-container {
          width: 95%;
          max-width: 1220px;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 80px 60px 50px;
          border-radius: 24px;
          background: #fff;
          /* أنيميشن للحاوية البيضاء نفسها */
          opacity: 0;
          animation: scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .hero-content {
          text-align: center;
        }

        .sub-title {
          font-size: 32px;
          font-weight: 500;
          color: #6b7280;
          margin-bottom: 20px;
          /* أنيميشن */
          opacity: 0;
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.2s;
        }
        
        .name-highlight {
          color: #000;
          font-weight: 700;
        }

        .main-title {
          font-size: clamp(52px, 9vw, 110px);
          line-height: 1.05;
          font-weight: 400;
          color: #030712;
          letter-spacing: -2.5px;
          margin-bottom: 28px;
          /* أنيميشن */
          opacity: 0;
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.4s;
        }

        .description {
          font-size: 22px;
          line-height: 1.7;
          color: #4b5563;
          max-width: 800px;
          margin: 0 auto 44px;
          /* أنيميشن */
          opacity: 0;
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.6s;
        }

        .cta-box {
          display: flex;
          justify-content: center;
          /* أنيميشن */
          opacity: 0;
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.8s;
        }

        .hide-mobile {
          display: inline;
        }

        @media (max-width: 768px) {
          .hero-wrapper {
            padding-top: 100px;
          }
          .hero-container {
            padding: 50px 20px 40px;
          }
          .main-title {
            font-size: 44px;
            letter-spacing: -1px;
            margin-bottom: 20px;
          }
          .sub-title {
            font-size: 22px;
          }
          .description {
            font-size: 17px;
            padding: 0 10px;
          }
          .hide-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

// ------------------- مكون السوشيال ميديا (تحت الهيرو) -------------------
function SocialSection() {
  return (
    <section className="social-section">
      <div className="social-container">
        <div className="social-grid">
          {[
            {
              name: "LinkedIn",
              url: process.env.NEXT_PUBLIC_LINKED_URL || "#",
              icon: "LinkedIn",
            },
            {
              name: "GitHub",
              url: process.env.NEXT_PUBLIC_GITHUB_URL || "#",
              icon: "GitHub",
            },
          ].map((item, index) => (
            <a 
              key={item.name} 
              href={item.url} 
              target="_blank"
              className="social-card"
              // إضافة كلاس بـ Index عشان نعمل تأخير زمني لكل كارت
              style={{ animationDelay: `${1 + index * 0.2}s` }} 
            >
              <div className="card-header">
                <div className="social-icon-wrapper">
                  <span className="arrow-icon">→</span>
                  <span className="platform-icon">◈</span>
                </div>
              </div>
              <div className="card-body">
                <span className="platform-name">{item.name}</span>
                <span className="visit-text">Visit Link</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* نفس الأنيميشن ليتم استخدامه في السوشيال */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .social-section {
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 10px 0 30px 0;
        }

        .social-container {
          width: 95%;
          max-width: 1220px;
          padding: 0 0px;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          width: 100%;
        }

        .social-card {
          background: #fff;
          border: 1px solid #e5e7eb;
          padding: 32px;
          border-radius: 32px;
          text-decoration: none;
          transition: border-color 0.4s, transform 0.4s, box-shadow 0.4s; /* تم تعديل الترانزيشن لتجنب تعارضه مع الأنيميشن */
          display: flex;
          flex-direction: column;
          gap: 40px;
          /* أنيميشن */
          opacity: 0;
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .social-card:hover {
          border-color: #000;
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.06);
        }

        .social-icon-wrapper {
          width: 56px;
          height: 56px;
          background: #f3f4f6;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          position: relative;
          overflow: hidden;
        }

        .arrow-icon {
          position: absolute;
          transform: translateY(40px);
          transition: 0.3s;
          color: #000;
        }

        .social-card:hover .arrow-icon {
          transform: translateY(0);
        }
        .social-card:hover .platform-icon {
          transform: translateY(-40px);
        }
        .platform-icon {
          transition: 0.3s;
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .platform-name {
          font-weight: 700;
          font-size: 22px;
          color: #030712;
        }
        .visit-text {
          font-size: 16px;
          color: #9ca3af;
        }

        @media (max-width: 768px) {
          .social-container {
            padding: 0 0px;
          }
          .social-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

// ------------------- الصفحة الرئيسية (تجميع المكونات) -------------------
export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialSection />
    </>
  );
}