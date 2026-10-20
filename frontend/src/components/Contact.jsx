import React from 'react';
import { ArrowRight, Mail, MapPin, ExternalLink } from 'lucide-react';
export default function Contact() {
  return (
    <section id="contact" className="content-section">
      <div className="contact-card glass-panel">
        <span className="section-tag">GET IN TOUCH</span>
        <h2>Let's build something <span>meaningful.</span></h2>
        <p>I'm interested in AI/ML engineering opportunities involving computer vision, deep learning, recommendation systems, and Generative AI.</p>
        <div className="contact-details">
          <a href="mailto:chahatkumar1104@gmail.com"><Mail size={17}/> chahatkumar1104@gmail.com</a>
          <span><MapPin size={17}/> Delhi, India</span>
          <a href="https://www.linkedin.com/in/chahat-kumar-34475231a/" target="_blank" rel="noreferrer"><ExternalLink size={16}/> LinkedIn profile</a>
        </div>
        <div className="contact-actions"><a className="btn-primary" href="mailto:chahatkumar1104@gmail.com">Contact Me <ArrowRight size={17}/></a></div>
      </div>
    </section>
  );
}
