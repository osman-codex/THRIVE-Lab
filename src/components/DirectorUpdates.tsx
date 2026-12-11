import Image from 'next/image';
import {
  getDirectorLinkedInPosts,
  directorLinkedInProfile,
} from '@/data/linkedin';
import SectionHeading from './SectionHeading';
import styles from './DirectorUpdates.module.css';

export default function DirectorUpdates() {
  const posts = getDirectorLinkedInPosts();

  return (
    <section
      className={`page-section ${styles.section}`}
      aria-labelledby="director-updates-heading"
    >
      <div className="container">
        <SectionHeading
          id="director-updates-heading"
          title="Updates from Our Director"
          subtitle="Recent public LinkedIn posts from Dr. Gloria Aidoo-Frimpong."
          label="LinkedIn"
        />
        {posts.length === 0 ? (
          <p className={styles.emptyState}>
            New posts from our director will be shared here. In the meantime,
            follow Dr. Aidoo-Frimpong on{' '}
            <a
              href={directorLinkedInProfile}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
        ) : (
          <ul className={styles.grid} role="list" data-animate-group>
            {posts.map((post) => (
              <li key={post.id} className={styles.card}>
                {post.embedUrl ? (
                  <div className={styles.embedWrapper}>
                    <iframe
                      src={post.embedUrl}
                      title={`LinkedIn post from ${post.date}`}
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : post.imageUrl ? (
                  <Image
                    src={post.imageUrl}
                    alt={post.summary}
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, 400px"
                    className={styles.image}
                  />
                ) : null}
                <div className={styles.content}>
                  <span className={styles.date}>{post.date}</span>
                  <p className={styles.summary}>{post.summary}</p>
                  <a
                    href={post.url}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View post on LinkedIn
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
