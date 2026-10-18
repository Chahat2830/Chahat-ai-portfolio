import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { socialActivity } from '../data/socialActivity.js';
export default function SocialActivity() {
  return <section className="dashboard-card glass-panel social-activity">
    <div className="dashboard-heading"><div className="dashboard-title"><span className="dashboard-icon linkedin-badge"><ExternalLink size={20} /></span><h3>Connect With Me</h3></div><span className="live-pill"><i /> Online</span></div>
    <div className="activity-list">{socialActivity.map((item, index) => <a className="activity-item" href={item.url} target="_blank" rel="noreferrer" key={item.name}>
      <span className={`activity-avatar avatar-${index}`}>{item.initials}</span><span className="activity-copy"><strong>{item.name}</strong><small>{item.action}</small></span><span className="activity-time">{item.time}</span><ArrowUpRight size={15} /></a>)}</div>
  </section>;
}
