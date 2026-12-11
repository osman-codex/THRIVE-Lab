import Image from 'next/image';
import type { ResearchProject } from '@/data/research';
import styles from './ResearchCard.module.css';

interface ResearchCardProps {
  project: ResearchProject;
}

const STATUS_LABELS: Record<string, string> = {
  active: 'Active',
  completed: 'Completed',
  upcoming: 'Upcoming',
};

export default function ResearchCard({ project }: ResearchCardProps) {
  return (
    <article className={styles.card} aria-label={`Research project: ${project.title}`}>
      {project.imageUrl && (
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={640}
          height={360}
          sizes="(max-width: 768px) 100vw, 360px"
          className={styles.image}
        />
      )}
      <div className={styles.header}>
        <span className={`${styles.badge} ${styles[`badge_${project.status}`]}`}>
          {STATUS_LABELS[project.status] ?? project.status}
        </span>
      </div>
      <h3 className={styles.title}>{project.title}</h3>
      {project.subtitle && (
        <p className={styles.subtitle}>{project.subtitle}</p>
      )}
      <p className={styles.pi}>
        {project.investigatorLabel ?? 'PI'}: {project.principalInvestigator}
      </p>
      <p className={styles.summary}>{project.summary}</p>
      {(project.funder || project.fundingSource) && (
        <p className={styles.funder}>
          <strong>Funder:</strong> {project.funder ?? project.fundingSource}
        </p>
      )}
      {project.mechanism && (
        <p className={styles.mechanism}>
          <strong>Mechanism:</strong> {project.mechanism}
        </p>
      )}
      {project.funderLink && (
        <a
          href={project.funderLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.funderLink}
        >
          Funder website →
        </a>
      )}
      {project.focusAreas.length > 0 && (
        <div className={styles.tags}>
          {project.focusAreas.map((area) => (
            <span key={area} className="badge">
              {area}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
