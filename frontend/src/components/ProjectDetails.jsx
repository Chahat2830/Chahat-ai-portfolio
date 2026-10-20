import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Github } from 'lucide-react';

export default function ProjectDetails({ project, onClose }) {
  useEffect(() => {
    const handleKey = event => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="project-modal glass-panel" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button className="modal-close" onClick={onClose} aria-label="Close project details"><X size={20}/></button>
      <span className="section-tag">{project.category} · {project.label}</span>
      <h2 id="project-modal-title">{project.title}</h2>
      <p>{project.description}</p>
      <h3>Project highlights</h3>
      <ul className="detail-highlights">{project.highlights.map(item => <li key={item}><CheckCircle2 size={17}/>{item}</li>)}</ul>
      <h3>Technology stack</h3>
      <div className="skill-tags">{project.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="modal-actions">{project.github && <a className="btn-secondary" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>}{project.demo && <a className="btn-primary" href={project.demo} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={16}/></a>}</div>
    </section>
  </div>;
}
