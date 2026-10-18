import React from 'react';
import { BarChart3, Eye, Users, CheckCircle2, FolderKanban, GraduationCap } from 'lucide-react';
import { analytics } from '../data/analytics.js';

const icons = [FolderKanban, GraduationCap, BarChart3, CheckCircle2];

export default function PortfolioAnalytics() {
  return <section className="dashboard-card glass-panel analytics-card">
    <div className="dashboard-heading"><div className="dashboard-title"><span className="dashboard-icon analytics-icon"><BarChart3 size={21} /></span><h3>Portfolio Highlights</h3></div><span className="period-label">Overview <span>⌄</span></span></div>
    <div className="analytics-grid">{analytics.map((item, index) => { const Icon = icons[index] || Eye; return <div className="analytics-metric" key={item.label}><span className="metric-icon"><Icon size={18} /></span><div><strong>{item.value}</strong><small>{item.label}</small></div><em>{item.change}</em></div>; })}</div>
    <div className="mini-chart" aria-label="Decorative portfolio activity chart"><svg viewBox="0 0 420 76" preserveAspectRatio="none" role="img"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4b9c70" stopOpacity=".34"/><stop offset="100%" stopColor="#4b9c70" stopOpacity="0"/></linearGradient></defs><path d="M0 54 C22 58 31 20 57 31 S88 63 112 43 S149 21 171 37 S204 58 225 34 S257 8 282 25 S317 56 339 29 S380 43 420 12 L420 76 L0 76 Z" fill="url(#chartFill)"/><path d="M0 54 C22 58 31 20 57 31 S88 63 112 43 S149 21 171 37 S204 58 225 34 S257 8 282 25 S317 56 339 29 S380 43 420 12" fill="none" stroke="#3c8a60" strokeWidth="2.5" strokeLinecap="round"/><circle cx="282" cy="25" r="4" fill="#fff" stroke="#3c8a60" strokeWidth="2"/></svg></div>
  </section>;
}
