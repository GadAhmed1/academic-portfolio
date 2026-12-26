"use client";

import React, { useState, useEffect, useRef } from "react";

// ==========================================
// 1. Hook للأنيميشن عند السكرول
// ==========================================
const useInView = (options = { threshold: 0.1 }) => {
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
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [options]);

  return [ref, isVisible];
};

// --- Data ---
const projects = [
  {
    id: "01",
    emoji: "🏥",
    color: "#eeedfe",
    title: "Hospital readmission analytics platform",
    goal: "Analyzing 8,000 patient records to identify root causes of a 77.28% readmission rate and provide post-discharge care strategies.",
    stack: ["Python", "FastAPI", "Next.js", "Power BI"],
    insights: [
      "Skilled nursing discharges carry a 92.98% readmission rate",
      "Medicare patients (avg. 76+) show a 95.35% return rate",
      "Diabetes, hypertension & COPD drive 34%+ of readmissions",
    ],
    href: "https://github.com/GadAhmed1/hospital-analysis",
    images: [
      "https://i.ibb.co/dvfz6bn/Page-4.png",
      "https://i.ibb.co/sJzz2Jwt/Page-2.png",
      "https://i.ibb.co/GQgCVdx8/Page-3.png",
      "https://i.ibb.co/rGWkbGwn/Page-1.png",
      "https://i.ibb.co/7dpWyrq9/Two.png"
    ]
  },
  {
    id: "02",
    emoji: "🛒",
    color: "#e1f5ee",
    title: "SuperStore sales performance & optimization",
    goal: "Optimizing category profitability and uncovering logistical bottlenecks across 9,800 sales transactions.",
    stack: ["Python", "Power BI", "Descriptive analytics"],
    insights: ["Technology drives 37% revenue with only 18% of orders", "7 cities with consistent 7-day delays vs. 4-day standard", "West leads at 31% of sales; South is high-potential market"],
    href: "https://github.com/GadAhmed1/superstore-sales-analysis/",
    images: [
      "https://raw.githubusercontent.com/GadAhmed1/superstore-sales-analysis/refs/heads/main/reports/SUPERSTORE%20POWER%20BI%20DASHBOARD%20IMAGES/1.PNG",
      "https://raw.githubusercontent.com/GadAhmed1/superstore-sales-analysis/refs/heads/main/reports/SUPERSTORE%20POWER%20BI%20DASHBOARD%20IMAGES/2.PNG"
    ]
  },
  {
    id: "03",
    emoji: "📦",
    color: "#faece7",
    title: "NovaMarket sales performance analysis",
    goal: "Analyzing 34,500 sales transactions to identify high-margin categories, uncover loss-making products, and optimize shipping budget.",
    stack: ["Python", "Pandas", "NumPy", "Power BI"],
    insights: ["Electronics = most profitable; Groceries = primary loss driver", "Shipping budget consumed 21% of net profit — now optimized", "Regional profitability mapped & customer segments defined"],
    href: "https://github.com/GadAhmed1/novamarket-sales-analysis",
    images: [
      "https://i.ibb.co/Q7vf6mrz/One.png",
      "https://i.ibb.co/ymtRYjrV/Two.png"
    ]
  },
  {
    id: "04",
    emoji: "🚦",
    color: "#e6f1fb",
    title: "US traffic accidents: large-scale EDA",
    goal: "Processing 6.27 million accident records to uncover hidden correlations between weather, infrastructure, and accident severity.",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    insights: ["Cleaned 7.7M+ rows maintaining 81% data integrity via IQR", "88% of accidents occur in normal weather — a human behavior issue", "California accounts for 22.4% of all US accidents"],
    href: "https://github.com/GadAhmed1/US-accidents-analysis",
    images: []
  },
];

const playgrounds = [
  {
    emoji: "🗄️",
    title: "SQL analytics playground",
    desc: "13 end-to-end projects · CTEs, window functions & complex joins",
    href: "https://github.com/GadAhmed1/SQL-analytics-playground",
  },
  {
    emoji: "🐍",
    title: "Python analytics playground",
    desc: "10 full-lifecycle EDA projects · Market trends · Customer behavioral patterns",
    href: "https://github.com/GadAhmed1/Python-analytics-playground",
  },
];

// --- Modal Component ---
function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <button className="close-x" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <div className="modal-emoji-box" style={{ background: project.color }}>{project.emoji}</div>
          <div>
            <h2 className="modal-title">{project.title}</h2>
            {/* رابط خارجي لـ GitHub */}
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="github-external">
              View Source Code ↗
            </a>
          </div>
        </div>

        <div className="modal-grid">
          <div className="modal-col">
            <h4 className="label">THE GOAL</h4>
            <p className="text">{project.goal}</p>
            <h4 className="label" style={{marginTop: '20px'}}>TECH STACK</h4>
            <div className="stack-wrap">
              {project.stack.map(s => <span key={s} className="stack-tag">{s}</span>)}
            </div>
          </div>
          <div className="modal-col">
            <h4 className="label">KEY INSIGHTS</h4>
            <ul className="insights-list">
              {project.insights.map((insight, i) => (
                <li key={i}>{insight}</li>
              ))}
            </ul>
          </div>
        </div>

        {project.images && project.images.length > 0 && (
          <div className="modal-gallery">
            <h4 className="label">DASHBOARD PREVIEWS</h4>
            <div className="gallery-container">
              {project.images.map((img, i) => (
                <img key={i} src={img} alt="Project Dashboard" className="gallery-img" />
              ))}
            </div>
          </div>
        )}
      </div>
      <style jsx>{`
        .modal-overlay {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0,0,0,0.7); backdrop-filter: blur(8px);
          z-index: 1000; display: flex; justify-content: center; align-items: center;
          padding: 20px; animation: fadeIn 0.3s ease;
        }
        .modal-card {
          background: #fff; width: 100%; max-width: 1000px; max-height: 90vh;
          border-radius: 32px; overflow-y: auto; position: relative;
          padding: 40px; display: flex; flex-direction: column; gap: 24px;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
        }
        .close-x {
          position: absolute; top: 24px; right: 24px; background: #f3f4f6;
          border: none; border-radius: 50%; width: 40px; height: 40px;
          cursor: pointer; font-size: 20px;
        }
        .modal-header { display: flex; gap: 20px; align-items: center; }
        .modal-emoji-box { width: 64px; height: 64px; border-radius: 18px; display: flex; align-items: center; justify-content: center; fontSize: 32px; }
        .modal-title { font-size: 28px; margin: 0; color: #030712; }
        .github-external { color: #2563eb; font-size: 14px; text-decoration: none; font-weight: 600; }
        .github-external:hover { text-decoration: underline; }
        .modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
        .label { color: #9ca3af; font-size: 11px; letter-spacing: 0.1em; margin-bottom: 8px; font-weight: 700; }
        .text { color: #4b5563; line-height: 1.6; margin: 0; }
        .stack-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
        .stack-tag { padding: 4px 12px; background: #f3f4f6; border-radius: 8px; font-size: 13px; font-weight: 500; }
        .insights-list { padding: 0; margin: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; }
        .insights-list li { font-size: 14px; color: #4b5563; display: flex; gap: 10px; }
        .insights-list li::before { content: "•"; color: #d1d5db; }
        .gallery-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 10px; }
        .gallery-img { width: 100%; border-radius: 16px; border: 1px solid #f3f4f6; }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @media (max-width: 768px) { .modal-grid { grid-template-columns: 1fr; gap: 24px; } }
      `}</style>
    </div>
  );
}

// --- Projects Section ---
export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref1, isVisible1] = useInView();
  const [ref2, isVisible2] = useInView();

  useEffect(() => {
    if (selectedProject) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [selectedProject]);

  return (
    <section id="projects" className="projects-wrapper">
      <div className="container">
        
        {/* Header 1 */}
        <div ref={ref1} className={`header-animate ${isVisible1 ? "active" : ""}`}>
          <p className="tagline">WORK</p>
          <h2 className="title">Featured projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={i} 
              onClick={() => setSelectedProject(project)} 
            />
          ))}
        </div>

        {/* Header 2 */}
        <div ref={ref2} className={`header-animate ${isVisible2 ? "active" : ""}`} style={{ marginTop: "80px" }}>
          <p className="tagline">PLAYGROUNDS</p>
          <h2 className="title">Code archives</h2>
        </div>

        <div className="projects-grid">
          {playgrounds.map((item, i) => (
            <PlaygroundCard key={item.title} item={item} index={i} />
          ))}
        </div>

      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}

      <style jsx>{`
        .projects-wrapper {
          width: 100%; display: flex; flex-direction: column; align-items: center;
          padding: 80px 0; scroll-margin-top: 100px;
        }
        .container { width: 95%; max-width: 1220px; }
        .header-animate { opacity: 0; transform: translateY(30px) scale(0.95); transition: 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .header-animate.active { opacity: 1; transform: translateY(0) scale(1); }
        .tagline { font-size: 13px; font-weight: 700; color: #9ca3af; letter-spacing: 0.1em; margin-bottom: 8px; }
        .title { font-size: clamp(36px, 5vw, 60px); font-weight: 400; color: #030712; letter-spacing: -1.5px; line-height: 1.1; margin: 0 0 40px; }
        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        @media (max-width: 768px) { .projects-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

// --- Individual Card Components ---
function ProjectCard({ project, index, onClick }) {
  const [ref, isVisible] = useInView();
  return (
    <div
      ref={ref}
      className={`card-base ${isVisible ? "active" : ""}`}
      style={{ animationDelay: `${0.1 * index}s` }}
      onClick={onClick}
    >
      <div className="card-head">
        <div className="emoji-box" style={{ background: project.color }}>{project.emoji}</div>
        <span className="id-num">{project.id}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{project.title}</h3>
        <p className="card-text">{project.goal}</p>
      </div>
      <div className="card-foot">
        {project.stack.slice(0, 3).map(tag => <span key={tag} className="mini-tag">{tag}</span>)}
        {project.stack.length > 3 && <span className="more-count">+{project.stack.length - 3} more</span>}
      </div>
      <style jsx>{`
        .card-base {
          background: #fff; border: 1px solid #e5e7eb; border-radius: 32px; padding: 36px;
          display: flex; flex-direction: column; gap: 28px; cursor: pointer;
          transition: 0.4s; opacity: 0; transform: translateY(40px) scale(0.95);
        }
        .card-base.active { opacity: 1; transform: translateY(0) scale(1); }
        .card-base:hover { border-color: #000; transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.06); }
        .card-head { display: flex; justify-content: space-between; align-items: center; }
        .emoji-box { width: 56px; height: 56px; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 26px; }
        .id-num { font-size: 13px; font-weight: 500; color: #9ca3af; }
        .card-title { font-size: 22px; font-weight: 700; color: #030712; margin: 0; }
        .card-text { font-size: 15px; color: #6b7280; line-height: 1.6; margin: 0; }
        .card-foot { display: flex; flex-wrap: wrap; gap: 8px; }
        .mini-tag { font-size: 12px; padding: 5px 14px; border-radius: 100px; background: #f3f4f6; font-weight: 500; }
        .more-count { font-size: 12px; color: #9ca3af; align-self: center; }
      `}</style>
    </div>
  );
}

function PlaygroundCard({ item, index }) {
  const [ref, isVisible] = useInView();
  return (
    <a
      ref={ref}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`card-base playground ${isVisible ? "active" : ""}`}
      style={{ animationDelay: `${0.1 * index}s`, textDecoration: 'none' }}
    >
      <div className="emoji-box" style={{ background: '#f3f4f6' }}>{item.emoji}</div>
      <div>
        <h3 className="card-title">{item.title}</h3>
        <p className="card-text" style={{marginTop: '8px'}}>{item.desc}</p>
      </div>
      <style jsx>{`
        .card-base {
          background: #fff; border: 1px solid #e5e7eb; border-radius: 32px; padding: 36px;
          display: flex; flex-direction: column; gap: 20px; transition: 0.4s;
          opacity: 0; transform: translateY(40px) scale(0.95);
        }
        .card-base.active { opacity: 1; transform: translateY(0) scale(1); }
        .card-base:hover { border-color: #000; transform: translateY(-8px); }
        .emoji-box { width: 56px; height: 56px; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 26px; }
        .card-title { font-size: 22px; font-weight: 700; color: #030712; margin: 0; }
        .card-text { font-size: 15px; color: #9ca3af; margin: 0; }
      `}</style>
    </a>
  );
}