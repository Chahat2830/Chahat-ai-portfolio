import React from 'react';
import { Code2, Brain, Layers3, ScanFace, Sparkles, Rocket } from 'lucide-react';
import { skillGroups } from '../data/skills.js';

const icons = [Code2, Brain, Layers3, ScanFace, Sparkles, Rocket];
export default function Skills() {
  return <section id="skills" className="content-section"><div className="section-heading-simple"><span className="section-tag">WHAT I WORK WITH</span><h2 className="section-title">Skills & Toolkit</h2><p>Technologies I use to build, evaluate and ship intelligent applications.</p></div><div className="skills-grid">{skillGroups.map((group, index) => { const Icon = icons[index] || Code2; return <article className="skill-card glass-card" key={group.title}><span className="skill-card-icon"><Icon size={21}/></span><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>; })}</div></section>;
}
