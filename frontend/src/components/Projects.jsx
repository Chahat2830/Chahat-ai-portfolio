
import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { projects as projectData } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';

// Public image paths, compatible with Vite's configured base URL.
const imageBase = `${import.meta.env.BASE_URL}images/projects/`;

const projectOrder = [
  'emotune',
  'research',
  'fitcoach',
  'aura',
  'interview',
  'portfolio',
];

function getProjectIdentity(project) {
  return `${project.id || ''} ${project.title || ''}`.toLowerCase();
}

function getProjectRank(project) {
  const identity = getProjectIdentity(project);

  if (identity.includes('emotune')) return 0;

  if (
    identity.includes('research') ||
    identity.includes('paper assistant')
  ) {
    return 1;
  }

  if (identity.includes('fitcoach') || identity.includes('fit coach')) {
    return 2;
  }

  if (identity.includes('aura-beats') || identity.includes('aura beats')) {
    return 3;
  }

  if (identity.includes('interview')) return 4;

  if (identity.includes('portfolio')) return 5;

  return projectOrder.length;
}

function getProjectImage(project) {
  const identity = getProjectIdentity(project);

  if (identity.includes('emotune')) {
    return `${imageBase}EmoTune_%20Music%20for%20Every%20Mood.png`;
  }

  if (
    identity.includes('research') ||
    identity.includes('paper assistant')
  ) {
    return `${imageBase}AI%20Research%20Assistant%20Workspace.png`;
  }

  if (identity.includes('fitcoach') || identity.includes('fit coach')) {
    return `${imageBase}FitCoach%20AI_%20Neon%20Fitness%20Future.png`;
  }

  // Keep existing image paths for all other projects.
  return project.image;
}

export default function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(0);

  // Reorder projects without modifying the original data file.
  const orderedProjects = useMemo(() => {
    return projectData
      .map((project, originalIndex) => ({
        ...project,
        image: getProjectImage(project),
        originalIndex,
      }))
      .sort((a, b) => {
        const rankDifference = getProjectRank(a) - getProjectRank(b);

        return rankDifference !== 0
          ? rankDifference
          : a.originalIndex - b.originalIndex;
      })
      .map(({ originalIndex, ...project }) => project);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return orderedProjects;

    return orderedProjects.filter(
      (project) => project.category === filter
    );
  }, [filter, orderedProjects]);

  const pageSize = 6;

  const maxPage = Math.max(
    0,
    Math.ceil(filteredProjects.length / pageSize) - 1
  );

  const visibleProjects = filteredProjects.slice(
    page * pageSize,
    page * pageSize + pageSize
  );

  function changeFilter(nextFilter) {
    setFilter(nextFilter);
    setPage(0);
  }

  function previousPage() {
    setPage((current) => Math.max(0, current - 1));
  }

  function nextPage() {
    setPage((current) => Math.min(maxPage, current + 1));
  }

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading-row">
        <div className="projects-heading">
          <span className="section-tag">
            <Sparkles size={13} />
            Featured Work
          </span>

          <div className="projects-title-line">
            <h2 className="section-title">My Projects</h2>

            <p>
              A collection of AI/ML and web applications that solve
              real-world problems.
            </p>
          </div>
        </div>

        <div className="project-controls">
          <div className="filter-pills" aria-label="Filter projects">
            {['All', 'AI/ML', 'Web Dev'].map((item) => (
              <button
                key={item}
                type="button"
                className={
                  filter === item
                    ? 'filter-pill selected'
                    : 'filter-pill'
                }
                aria-pressed={filter === item}
                onClick={() => changeFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="carousel-arrow"
            type="button"
            disabled={page === 0}
            onClick={previousPage}
            aria-label="Previous projects"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            className="carousel-arrow"
            type="button"
            disabled={page >= maxPage}
            onClick={nextPage}
            aria-label="Next projects"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id || project.title}
            project={project}
            onOpen={onOpenProject}
          />
        ))}
      </div>

      {visibleProjects.length === 0 && (
        <p className="projects-empty">
          No projects found in this category yet.
        </p>
      )}
    </section>
  );
}
