"use client";

import React, { useEffect, useRef, useState } from "react";

// ==========================================
// 1. Custom Hook for Scroll Animation
// ==========================================
// هذا الهوك يراقب متى يظهر العنصر في الشاشة لتشغيل الأنيميشن
const useInView = (options = { threshold: 0.2 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target); // تشغيل الأنيميشن مرة واحدة فقط
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [options]);

  return [ref, isVisible];
};

// ==========================================
// 2. JSON Data (تم ترتيب المهارات منطقياً)
// الاستخراج -> المعالجة البرمجية -> المعالجة المكتسبة -> العرض
// ==========================================
const skillsData = [
  {
    id: 1,
    name: "SQL",
    category: "Database",
    description: "Complex queries, joins, and data extraction from relational DBs.",
    iconType: "sql",
  },
  {
    id: 2,
    name: "pgAdmin",
    category: "Database Tool",
    description: "Managing and analyzing PostgreSQL databases efficiently.",
    iconType: "pgadmin",
  },
  {
    id: 3,
    name: "NumPy",
    category: "Python Library",
    description: "Advanced mathematical functions and multi-dimensional arrays.",
    iconType: "numpy",
  },
  {
    id: 4,
    name: "Pandas",
    category: "Python Library",
    description: "Data manipulation, cleaning, and analysis using DataFrames.",
    iconType: "pandas",
  },
  {
    id: 5,
    name: "Matplotlib",
    category: "Data Visualization",
    description: "Creating charts, plots, and visual insights from data.",
    iconType: "matplotlib",
  },
  {
    id: 6,
    name: "Microsoft Excel",
    category: "Spreadsheet",
    description: "Pivot tables, advanced formulas (XLOOKUP), and Power Query.",
    iconType: "excel",
  },
  {
    id: 7,
    name: "Power BI",
    category: "Data Visualization",
    description: "Creating interactive dashboards and DAX modeling.",
    iconType: "powerbi",
  },
  {
    id: 8,
    name: "FastAPI",
    category: "Backend Framework",
    description: "Building APIs for data services and analytics applications.",
    iconType: "fastapi",
  },
  {
    id: 9,
    name: "Next.js",
    category: "Frontend Framework",
    description: "Building modern web applications and data portfolio websites.",
    iconType: "nextjs",
  },
];
// ==========================================
// 3. SkillIcon Component
// ==========================================
const SkillIcon = ({ type }) => {
  switch (type) {
    case "pandas":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
      );
    case "numpy":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 7 4 4 20 4 20 7"></polyline>
          <line x1="9" y1="20" x2="15" y2="20"></line>
          <line x1="12" y1="4" x2="12" y2="20"></line>
        </svg>
      );
    case "sql":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
        </svg>
      );
    case "pgadmin":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          <path d="M2 12h20"></path>
        </svg>
      );
    case "excel":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <path d="M8 13h2"></path>
          <path d="M8 17h2"></path>
          <path d="M14 13h2"></path>
          <path d="M14 17h2"></path>
        </svg>
      );
    case "powerbi":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="18" y="3" width="4" height="18"></rect>
          <rect x="10" y="8" width="4" height="13"></rect>
          <rect x="2" y="13" width="4" height="8"></rect>
        </svg>
      );
      case "matplotlib":
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="4" x2="12" y2="9" />
      <line x1="20" y1="12" x2="15" y2="12" />
      <line x1="12" y1="20" x2="12" y2="15" />
      <line x1="4" y1="12" x2="9" y2="12" />
    </svg>
  );

case "fastapi":
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L4 12h6l-2 10 8-10h-6z" />
    </svg>
  );

case "nextjs":
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 8l8 8" />
      <path d="M16 8v8" />
    </svg>
  );
    default:
      return null;
  }
};

// ==========================================
// 4. SkillCard Component 
// ==========================================
const SkillCard = ({ skill, index }) => {
  const [ref, isVisible] = useInView({ threshold: 0.1 });

  return (
    <div 
      ref={ref}
      className={`skill-card ${isVisible ? "animate-fade-up" : ""}`}
      style={{ animationDelay: `${0.1 * index}s` }} 
    >
      <div className="card-header">
        <div className="icon-wrapper">
          <SkillIcon type={skill.iconType} />
        </div>
        <span className="category-tag">{skill.category}</span>
      </div>
      
      <div className="card-body">
        <h3 className="skill-name">{skill.name}</h3>
        <p className="skill-description">{skill.description}</p>
      </div>

      <style jsx>{`
        .skill-card {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 24px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
          opacity: 0; /* يبدأ مخفياً */
        }

        .animate-fade-up {
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .skill-card:hover {
          border-color: #000;
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.06);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .icon-wrapper {
          width: 56px;
          height: 56px;
          background: #f3f4f6;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #030712;
          transition: 0.4s;
        }

        .skill-card:hover .icon-wrapper {
          background: #030712;
          color: #fff;
        }

        .category-tag {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #6b7280;
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .skill-name {
          font-size: 24px;
          font-weight: 600;
          color: #030712;
          margin: 0;
        }

        .skill-description {
          font-size: 16px;
          line-height: 1.6;
          color: #4b5563;
          margin: 0;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

// ==========================================
// 5. Main Section Component 
// ==========================================
export default function DataSkillsSection() {
  const [headerRef, isHeaderVisible] = useInView({ threshold: 0.2 });

  return (
    <section id='skills' className="skills-section">
      <div className="container">
        
        {/* عنوان السيكشن */}
        <div 
          ref={headerRef} 
          className={`section-header ${isHeaderVisible ? "animate-fade-up" : ""}`}
        >
          <h2 className="section-title">
            <span>Technical</span> <span>Arsenal</span>
          </h2>
          <p className="section-subtitle">
            The data tools and technologies I use to extract insights.
          </p>
        </div>

        {/* شبكة الكروت */}
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>

      </div>

      <style jsx>{`
        .skills-section {
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 0px 0;
        }

        .container {
          width: 95%;
          max-width: 1220px;
          display: flex;
          flex-direction: column;
          gap: 60px;
          background-color: white;
          padding: 50px;
          border-radius: 24px;
        }

        .section-header {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 16px;
          opacity: 0; /* يبدأ مخفياً */
        }

        .animate-fade-up {
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .section-title {
          font-size: clamp(40px, 6vw, 64px);
          font-weight: 500;
          color: #030712;
          letter-spacing: -1.5px;
          margin: 0;
        }

        .section-subtitle {
          font-size: 20px;
          color: #4b5563;
          margin: 0;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          width: 100%;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .skills-section {
            padding: 0px 0;
          }
          .container {
            gap: 40px;
            padding: 30px;
          }
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}