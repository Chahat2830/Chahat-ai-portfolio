import React from 'react';
import { Download, FileText, ArrowUpRight } from 'lucide-react';

export default function ResumeCard() {
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;
  return <section className="dashboard-card resume-card glass-panel">
    <div className="dashboard-heading"><div className="dashboard-title"><span className="dashboard-icon resume-icon"><FileText size={21} /></span><h3>My Resume</h3></div></div>
    <p>Take a look at my resume for experience, skills, research and projects.</p>
    <a className="resume-preview" href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Preview resume"><div className="paper paper-back"/><div className="paper paper-middle"/><div className="paper paper-front"><span>CHAHAT</span><strong>Resume</strong><small>AI / ML Engineer</small><i/><i/><i/></div><span className="resume-open"><ArrowUpRight size={17} /></span></a>
    <a className="btn-primary resume-download" href={resumeUrl} target="_blank" rel="noreferrer">View Resume <Download size={16} /></a>
  </section>;
}
