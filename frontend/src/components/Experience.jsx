import React from 'react';
import { GraduationCap, MapPin, BrainCircuit } from 'lucide-react';
export default function Experience() {
  return <section id="experience" className="content-section">
    <div className="section-heading-simple"><span className="section-tag">LEARNING & PRACTICE</span><h2 className="section-title">Technical Journey</h2><p>My current experience is built around hands-on AI/ML projects, research, and technical education.</p></div>
    <article className="experience-card glass-panel"><div className="experience-marker"><BrainCircuit size={22}/></div><div className="experience-content"><div className="experience-top"><div><h3>AI/ML Projects & Research</h3><strong>Independent project development</strong></div><span className="experience-type">Project-based</span></div><div className="experience-meta"><span><MapPin size={14}/> Delhi, India</span><span><GraduationCap size={14}/> AI/ML and Computer Vision</span></div><p>Hands-on work includes facial emotion recognition with ConvNeXtV2-Tiny, ONNX inference, mood-based music recommendations, an AI fitness assistant, and a retrieval-augmented research paper assistant.</p><div className="skill-tags"><span>Python</span><span>PyTorch</span><span>FastAPI</span><span>RAG</span><span>ONNX</span></div></div></article>
  </section>;
}
