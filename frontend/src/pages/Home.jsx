import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import StatsBar from '../components/StatsBar.jsx';
import TechStack from '../components/TechStack.jsx';
import Projects from '../components/Projects.jsx';
import SocialActivity from '../components/SocialActivity.jsx';
import PortfolioAnalytics from '../components/PortfolioAnalytics.jsx';
import ResumeCard from '../components/ResumeCard.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Experience from '../components/Experience.jsx';
import Certificates from '../components/Certificates.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import ProjectDetails from './ProjectDetails.jsx';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  return <div className="app-container">
    <div className="page-shell">
      <Navbar />
      <main className="main-content">
        <Hero />
        <StatsBar />
        <TechStack />
        <Projects onOpenProject={setSelectedProject} />
        <div className="dashboard-grid"><SocialActivity /><PortfolioAnalytics /><ResumeCard /></div>
        <About />
        <Skills />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
    {selectedProject && <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />}
  </div>;
}
