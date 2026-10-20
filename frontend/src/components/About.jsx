import React from 'react';
import { BrainCircuit, MapPin, GraduationCap, ArrowUpRight } from 'lucide-react';

export default function About() {
  return <section id="about" className="content-section">
    <div className="section-tag">A LITTLE ABOUT ME</div>
    <div className="about-card glass-panel"><div className="about-main"><span className="large-icon"><BrainCircuit size={25} /></span><h2>Building intelligent<br/><span>solutions with AI.</span></h2><p>I am an AI/ML Engineer focused on practical machine learning, deep learning, computer vision and Generative AI applications. I enjoy taking ideas from data preparation and experimentation through evaluation, explainability and deployment.</p><p>My current focus includes real-time facial emotion recognition, recommendation systems, AI-assisted workflows and user-friendly applications.</p><a className="text-link" href="#contact">Let's collaborate <ArrowUpRight size={16}/></a></div><div className="about-facts"><div className="fact-card"><MapPin size={19}/><span><small>Location</small><strong>Delhi, India</strong></span></div><div className="fact-card"><GraduationCap size={19}/><span><small>Education</small><strong>B.A. · University of Delhi</strong></span></div><div className="fact-card"><BrainCircuit size={19}/><span><small>Specialization</small><strong>Computer Vision & AI</strong></span></div></div></div>
  </section>;
}
