import React from 'react';
import { Award, BookOpen, ExternalLink } from 'lucide-react';

const certificates = [
  ['NIELIT O-Level', 'NIELIT'], ['NIELIT A-Level', 'NIELIT'], ['AI/ML Certification', 'NIELIT'], ['Kaggle Competition Participation', 'Kaggle']
];
export default function Certificates() {
  return <section id="certificates" className="content-section"><div className="section-heading-simple"><span className="section-tag">CONTINUOUS LEARNING</span><h2 className="section-title">Research & Certifications</h2><p>Research-driven computer vision work and ongoing technical learning.</p></div><article className="research-card glass-panel"><span className="research-icon"><BookOpen size={22}/></span><div><span className="research-status">MANUSCRIPT IN PREPARATION</span><h3>Explainable Imbalance-Aware Facial Emotion Recognition</h3><p>First-author research project exploring ConvNeXtV2-Tiny, class-weighted focal loss and Grad-CAM explainability for facial emotion recognition under class imbalance.</p><div className="skill-tags"><span>ConvNeXtV2-Tiny</span><span>PyTorch</span><span>Focal Loss</span><span>Grad-CAM</span><span>Macro-F1: 94.34%</span></div></div></article><div className="cert-grid">{certificates.map(([name, issuer]) => <article className="certificate-card glass-card" key={name}><span className="certificate-icon"><Award size={19}/></span><div><strong>{name}</strong><small>{issuer}</small></div></article>)}</div><a className="text-link certificate-link" href="https://www.kaggle.com/" target="_blank" rel="noreferrer">Explore learning profile <ExternalLink size={15}/></a></section>;
}
