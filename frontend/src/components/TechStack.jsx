import React from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { skills } from '../data/skills.js';

export default function TechStack() {
  return <section className="tech-stack glass-panel" aria-labelledby="tech-stack-heading">
    <div className="stack-heading"><h2 id="tech-stack-heading"><span>✳</span> Tech Stack</h2><a href="#skills">View All Skills <ArrowRight size={15} /></a></div>
    <div className="tech-list">{skills.slice(0, 10).map(skill => <div className="tech-item" key={skill.name}><span className="tech-icon">{skill.icon}</span><span>{skill.name}</span></div>)}</div>
  </section>;
}
