import React from 'react';
import { Boxes, Award, Eye, Users, MapPin, Send } from 'lucide-react';

const stats = [
  { icon: Boxes, value: '6+', label: 'Featured Projects' },
  { icon: Award, value: '12+', label: 'Certifications & Courses' },
  { icon: Eye, value: '2K+', label: 'Portfolio Views' },
  { icon: Users, value: '500+', label: 'LinkedIn Connections' }
];

export default function StatsBar() {
  return <div className="stats-row">
    <div className="stats-panel glass-panel">{stats.map(({ icon: Icon, value, label }) => <div className="stat-item" key={label}><span className="stat-icon"><Icon size={22} /></span><div><strong>{value}</strong><span>{label}</span></div></div>)}</div>
    <div className="location-panel glass-panel"><span className="location-icon"><MapPin size={23} /></span><div><span>Based in Delhi, India</span><strong>Open to Opportunities</strong></div><a className="round-action" href="#contact" aria-label="Contact me"><Send size={19} /></a></div>
  </div>;
}
