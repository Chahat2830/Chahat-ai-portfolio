
import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
} from 'lucide-react';

const PROFILE_IMAGE = `${import.meta.env.BASE_URL}images/profile/profile_image.png`;
const RESUME_FILE = `${import.meta.env.BASE_URL}resume.pdf`;

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.28-2.6 5.22-5.09 5.5.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.35H4.96V9h2.97v9.35ZM6.45 7.72a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.04 10.63h-2.97V13.8c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.63H9.28V9h2.85v1.28h.04c.4-.75 1.37-1.53 2.82-1.53 3.01 0 3.57 1.98 3.57 4.56v5.04Z" />
    </svg>
  );
}

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" />
          Available for Opportunities
        </div>

        <p className="hero-hello">Hi, I'm</p>

        <h1 className="hero-title">
          Chahat<span>.</span>
        </h1>

        <h2 className="hero-role">
          <span>AI/ML Engineer</span>
          <i aria-hidden="true" />
          <span>Computer Vision</span>
          <i aria-hidden="true" />
          <span>Generative AI</span>
        </h2>

        <p className="hero-description">
          I build practical AI/ML applications across computer vision, deep learning, recommendation systems, and LLM-powered tools.
        </p>

        <div className="hero-buttons">
          <a className="btn-primary" href="#projects">
            View My Work
            <ArrowRight size={18} aria-hidden="true" />
          </a>

          <a
            className="btn-secondary"
            href={RESUME_FILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={17} aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <div className="hero-socials" aria-label="Social links">
          <a
            className="social-button"
            href="https://github.com/Chahat2830"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>

          <a
            className="social-button linkedin-icon"
            href="https://www.linkedin.com/in/chahat-kumar-34475231a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon />
          </a>

          <a
            className="social-button"
            href="https://www.kaggle.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kaggle"
          >
            <span aria-hidden="true">K</span>
          </a>

          <a
            className="social-button"
            href="mailto:chahatkumar1104@gmail.com"
            aria-label="Send email"
          >
            <Mail size={19} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />

        <div className="hero-note note-left">
          <span>Turning ideas into</span>
          <strong>Intelligent Experiences</strong>
          <span aria-hidden="true">↗</span>
        </div>

        <div className="profile-frame">
          {!imageFailed ? (
            <img
              src={PROFILE_IMAGE}
              alt="Portrait of Chahat Kumar"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="profile-placeholder">
              <span>CK</span>
              <small>AI / ML ENGINEER</small>
            </div>
          )}
        </div>

        <div className="hero-note note-right">
          <Sparkles size={19} aria-hidden="true" />
          <span>
            AI
            <br />
            Build
            <br />
            Innovate
            <br />
            Repeat
          </span>
        </div>

        <div className="floating-chip">
          <span className="chip-dot" />
          Building with purpose
        </div>
      </div>
    </section>
  );
}
