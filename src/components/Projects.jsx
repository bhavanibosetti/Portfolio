import { projectsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Featured Work"
          subtitle="A showcase of my web development projects and live work."
          titleId="projects-heading"
        />

        <div ref={ref} className={`projects__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {projectsData.length > 0 ? (
            projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="glass-card project-card" style={{ gridColumn: '1 / -1' }}>
              <div>
                <div className="project-card__category">Portfolio</div>
                <h3 className="project-card__title">Projects Coming Soon</h3>
                <p className="project-card__description" style={{ marginBottom: 0 }}>
                  Add your projects in <code>src/data/portfolioData.js</code> to showcase them here.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
