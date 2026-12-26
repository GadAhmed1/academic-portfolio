"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ==========================================
// 1. Custom Hook for Scroll Animation
// ==========================================
const useInView = (options = { threshold: 0.15 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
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
// 2. مكون العداد (لإحصائيات الأرقام)
// ==========================================
const Counter = ({ endValue, duration = 3000 }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime = null;
    const end = parseInt(endValue);
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easedProgress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, endValue, duration]);

  return <span ref={elementRef}>{count}</span>;
};

// ==========================================
// 3. مكون الكارت الإحصائي (مع الأنيميشن)
// ==========================================
const StatCard = ({ label, value, plus = true, index = 0 }) => {
  const [ref, isVisible] = useInView({ threshold: 0.1 });

  return (
    <div 
      ref={ref}
      className={`stat-card ${isVisible ? "animate-fade-up-zoom" : ""}`}
      style={{ animationDelay: `${0.15 * index}s` }}
    >
      <span className="stat-label">{label}</span>
      <div className="stat-value-container">
        <span className="stat-value"><Counter endValue={value} /></span>
        {plus && <span className="stat-plus">+</span>}
      </div>
      <style jsx>{`
        .stat-card { 
          background: #fff; 
          border: 1px solid #f3f4f6; 
          padding: 40px; 
          border-radius: 22px; 
          display: flex; 
          flex-direction: column; 
          gap: 12px; 
          transition: 0.3s; 
          opacity: 0; /* يبدأ مخفياً */
        }
        .animate-fade-up-zoom {
          animation: fadeUpZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .stat-card:hover { border-color: #d1d5db; transform: translateY(-5px); }
        .stat-label { font-size: 13px; font-weight: 700; color: #6b7280; letter-spacing: 1px; text-transform: uppercase; }
        .stat-value-container { display: flex; align-items: baseline; gap: 2px; }
        .stat-value { font-size: 74px; font-weight: 300; color: #030712; letter-spacing: -3px; line-height: 1; }
        .stat-plus { font-size: 32px; font-weight: 400; color: #030712; }
        
        @keyframes fadeUpZoom {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 768px) { .stat-value { font-size: 48px; } .stat-card { padding: 30px; } }
      `}</style>
    </div>
  );
};

// ==========================================
// 4. مكون عرض الأدوات البرمجية (The Tech Stack Canvas)
// ==========================================
const TechStackDisplay = () => {
  const tools = [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", top: "5%", left: "5%", delay: "0s" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", top: "15%", left: "50%", delay: "1.5s" },
    { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", top: "40%", left: "-5%", delay: "0.8s" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", top: "-5%", left: "30%", delay: "0.5s" },
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", top: "35%", left: "35%", delay: "2.2s" },
    { name: "Excel", icon: "/images/excel icon.png", top: "10%", left: "75%", delay: "1s" },
    { name: "Power BI", icon: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg", top: "60%", left: "55%", delay: "1.2s" },
    { name: "Tableau", icon: "https://cdn.worldvectorlogo.com/logos/tableau-software.svg", top: "72%", left: "15%", delay: "3s" },
    { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", top: "65%", left: "-2%", delay: "1.7s" },
    { name: "Scikit-Learn", icon: "/images/Scikit_learn.png", top: "40%", left: "72%", delay: "2.5s" },
  ];

  return (
    <div className="stack-visualizer">
      <div className="canvas">
        <div className="glow-sphere"></div>
        {tools.map((tool, index) => (
          <div 
            key={index} 
            className="floating-tool" 
            style={{ 
              top: tool.top, 
              left: tool.left, 
              animationDelay: tool.delay,
              zIndex: index + 5
            }}
          >
            <div className="tool-inner">
              <img src={tool.icon} alt={tool.name} />
              <span className="tool-name">{tool.name}</span>
            </div>
          </div>
        ))}
        {/* <div className="data-insight-card">
          <div className="pulse-indicator"></div>
          <span>Deep Analysis Engine Active</span>
        </div> */}
      </div>

      <style jsx>{`
        .stack-visualizer { width: 100%; height: 450px; position: relative; }
        .canvas { width: 100%; height: 100%; background: #ffffff; border-radius: 40px; border: 1px solid #f3f4f6; position: relative; overflow: hidden; box-shadow: inset 0 0 40px rgba(0,0,0,0.01); }
        .glow-sphere { position: absolute; width: 100%; height: 100%; background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%); filter: blur(40px); }
        .floating-tool { position: absolute; animation: float 6s ease-in-out infinite; }
        .floating-tool:hover { transform: scale(1.1) rotate(5deg); }
        .tool-inner { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid #fff; padding: 20px 30px; border-radius: 28px; display: flex; align-items: center; gap: 16px; box-shadow: 0 15px 40px rgba(0,0,0,0.08); }
        .tool-inner img { width: 50px; height: 50px; object-fit: contain; }
        .tool-name { font-weight: 900; font-size: 18px; color: #030712; letter-spacing: -0.5px; }
        .data-insight-card { position: absolute; bottom: 20px; right: 20px; background: #030712; padding: 12px 20px; border-radius: 100px; color: white; display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600; z-index: 90; }
        .pulse-indicator { width: 10px; height: 10px; background: #10b981; border-radius: 50%; position: relative; }
        .pulse-indicator::after { content: ''; position: absolute; inset: 0; background: #10b981; border-radius: 50%; animation: pulse 2s infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(2deg); } }
        @keyframes pulse { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(2.5); opacity: 0; } }
        @media (max-width: 768px) { .tool-inner { padding: 12px 18px; } .tool-inner img { width: 35px; height: 35px; } .tool-name { font-size: 14px; } }
      `}</style>
    </div>
  );
};

// ==========================================
// 5. المكون الرئيسي (About Section)
// ==========================================
export default function AboutSection() {
  // تفعيل الأنيميشن لكل جزء عند النزول إليه
  const [headerRef, isHeaderVisible] = useInView({ threshold: 0.2 });
  const [contentRef, isContentVisible] = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="about-section">
      <div className="container">
        
        {/* الهيدر (العنوان) */}
        <div 
          ref={headerRef} 
          className={`header-group ${isHeaderVisible ? "animate-fade-up-zoom" : ""}`}
        >
          <h2 className="title">About me</h2>
          <p className="subtitle">Data Analyst based in Suez, Egypt</p>
        </div>

        {/* المربع الرئيسي للمحتوى */}
        <div 
          ref={contentRef} 
          className={`content-grid ${isContentVisible ? "animate-fade-up-zoom" : ""}`}
          style={{ animationDelay: "0.15s" }}
        >
          <div className="text-content">
            <h3 className="main-heading">Passionate Data Analyst and <br /> Full-Stack Analytics Developer.</h3>
            <p className="description">
              I specialize in cleaning and analyzing complex datasets to uncover meaningful patterns 
              and support business decisions. With a strong foundation in SQL and Python, 
              I build interactive platforms that bring data to life using FastAPI and Next.js.
            </p>

            <div className="button-group">
              <a 
                href="/resume.pdf" 
                className="btn-primary" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                 DOWNLOAD RESUME
              </a>
              <a href="#projects" className="btn-secondary">
                MORE ABOUT MY WORK
              </a>
            </div>
          </div>
          
          <TechStackDisplay />
        </div>

        {/* الكروت الإحصائية (تم إضافة index لعمل تدرج في الأنيميشن) */}
        <div className="stats-grid">
          <StatCard label="Years of Experience" value="1" index={1} />
          <StatCard label="Projects Completed" value="24" index={2} />
          <StatCard label="SQL & Python Modules" value="23" index={3} />
        </div>

      </div>

      <style jsx>{`
        .about-section { width: 100%; display: flex; justify-content: center; padding: 80px 0;}
        .container { width: 95%; max-width: 1220px; display: flex; flex-direction: column; gap: 24px; }
        
        /* كلاس الأنيميشن الجديد المشترك */
        .header-group, .content-grid {
          opacity: 0;
        }
        .animate-fade-up-zoom {
          animation: fadeUpZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeUpZoom {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .header-group { text-align: center; margin-bottom: 20px; }
        .title { font-size: 64px; font-weight: 500; color: #030712; letter-spacing: -2px; }
        .subtitle { font-size: 20px; color: #6b7280; }
        
        .content-grid { 
          display: grid; 
          grid-template-columns: 1.1fr 0.9fr; 
          gap: 60px; 
          align-items: center; 
          background: #fff; 
          padding: 60px; 
          border-radius: 40px; 
          border: 1px solid #f3f4f6;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
        }
        
        .main-heading { font-size: 36px; font-weight: 600; color: #030712; margin-bottom: 24px; line-height: 1.2; }
        .description { font-size: 18px; line-height: 1.7; color: #4b5563; margin-bottom: 40px; }
        .button-group { display: flex; gap: 16px; }
        .btn-primary { background: #030712; color: #fff; padding: 18px 32px; border-radius: 100px; text-decoration: none; font-weight: 700; font-size: 14px; transition: 0.3s; border: 1px solid #030712; display: inline-block; }
        .btn-primary:hover { background: #374151; box-shadow: 0 10px 20px rgba(0,0,0,0.1); transform: translateY(-2px); }
        :global(.btn-secondary) { background: transparent; border: 1px solid #e5e7eb; color: #030712; padding: 18px 32px; border-radius: 100px; text-decoration: none; font-weight: 700; font-size: 14px; transition: 0.3s; display: inline-block; }
        :global(.btn-secondary:hover) { background: #030712; color: #fff; transform: translateY(-2px); }
        
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        
        @media (max-width: 992px) { 
          .content-grid { grid-template-columns: 1fr; padding: 40px 20px; } 
          .stats-grid { grid-template-columns: 1fr; } 
          .button-group { flex-direction: column; }
          .title { font-size: 48px; }
        }
      `}</style>
    </section>
  );
}