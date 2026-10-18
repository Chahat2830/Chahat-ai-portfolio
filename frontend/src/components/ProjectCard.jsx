import React, { useState } from 'react';
import { ArrowUpRight, Play, ExternalLink, Code2 } from 'lucide-react';

const tones = ['mint', 'blue', 'lavender', 'peach', 'sky', 'sage'];

export default function ProjectCard({ project, onOpen }) {
  const [imageFailed, setImageFailed] = useState(false);
  return <article className="project-card glass-card">
    <button className={`project-art ${tones[Number(project.number) % tones.length]}`} onClick={() => onOpen?.(project)} aria-label={`View ${project.title} details`}>
      {!imageFailed ? <img src={project.image} alt={`${project.title} preview`} onError={() => setImageFailed(true)} /> : <div className="project-art-placeholder"><span className="art-orb">✦</span><Code2 size={44} /><strong>{project.title}</strong><small>{project.category}</small></div>}
      <span className="project-number">{project.number}</span><span className="project-art-open"><ArrowUpRight size={17} /></span>
    </button>
    <div className="project-content">
      <div className="project-title-row"><h3>{project.title}</h3><span className="project-label">{project.label}</span></div>
      <p>{project.description}</p>
      <div className="project-tags">{project.technologies.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="project-actions">
        {project.video ? <a className="project-demo" href={project.video} target="_blank" rel="noreferrer"><Play size={14} fill="currentColor" /> Demo Video</a> : <button className="project-demo" type="button" onClick={() => onOpen?.(project)}><Play size={14} fill="currentColor" /> View Details</button>}
        {project.demo && <a className="project-external" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} demo`}><ExternalLink size={17} /></a>}
        {!project.demo && <a className="project-external" href={project.github || 'https://github.com/Chahat2830'} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} source`}><ExternalLink size={17} /></a>}
      </div>
    </div>
  </article>;
}
