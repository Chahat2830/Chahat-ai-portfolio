import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
export default function Footer() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} Chahat Kumar. All rights reserved.</span><span>Designed with <Heart size={14} fill="currentColor"/> and built with React.</span><a href="#home" aria-label="Back to top">Back to top <ArrowUp size={14}/></a></footer>;
}
