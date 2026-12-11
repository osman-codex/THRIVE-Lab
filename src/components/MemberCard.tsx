'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { LabMember } from '@/data/members';
import styles from './MemberCard.module.css';

interface MemberCardProps {
  member: LabMember;
  /** Controlled open state for the single-open biography accordion. */
  isOpen?: boolean;
  /** Called with the member id when the Bio control is toggled. */
  onToggle?: (id: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((part) => part.length > 0)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function MemberCard({ member, isOpen, onToggle }: MemberCardProps) {
  const [localOpen, setLocalOpen] = useState(false);
  const open = isOpen ?? localOpen;
  const bioId = `member-bio-${member.id}`;

  const handleToggle = () => {
    if (onToggle) {
      onToggle(member.id);
    } else {
      setLocalOpen((current) => !current);
    }
  };

  const hasProfileLinks = Boolean(
    member.orcid || member.linkedin || (member.website && !member.logoUrl),
  );

  return (
    <article className={styles.card} aria-label={`Profile: ${member.name}`}>
      <div className={member.logoUrl ? styles.logoWrapper : styles.imageWrapper}>
        {member.logoUrl ? (
          member.website ? (
            <a
              href={member.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} (opens in new tab)`}
            >
              <Image
                src={member.logoUrl}
                alt={`${member.name} logo`}
                width={180}
                height={72}
                className={styles.logo}
              />
            </a>
          ) : (
            <Image
              src={member.logoUrl}
              alt={`${member.name} logo`}
              width={180}
              height={72}
              className={styles.logo}
            />
          )
        ) : member.imageUrl ? (
          <Image
            src={member.imageUrl}
            alt={`Photo of ${member.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 300px"
            className={styles.photo}
          />
        ) : (
          <div className={styles.imagePlaceholder} aria-hidden="true">
            {getInitials(member.name)}
          </div>
        )}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{member.name}</h3>
        {member.title && <p className={styles.title}>{member.title}</p>}
        {member.bio && (
          <>
            <button
              type="button"
              className={styles.bioToggle}
              aria-expanded={open}
              aria-controls={bioId}
              onClick={handleToggle}
            >
              Bio
            </button>
            <div
              id={bioId}
              className={`${styles.bioPanel} ${open ? styles.bioPanelOpen : ''}`}
            >
              <div className={styles.bioPanelInner}>
                <p className={styles.bio}>{member.bio}</p>
              </div>
            </div>
          </>
        )}
        {hasProfileLinks && (
          <div className={styles.links}>
            {member.orcid && (
              <a
                href={`https://orcid.org/${member.orcid}`}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name}'s ORCID profile (opens in new tab)`}
              >
                ORCID
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name}'s LinkedIn profile (opens in new tab)`}
              >
                LinkedIn
              </a>
            )}
            {member.website && !member.logoUrl && (
              <a
                href={member.website}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name}'s website (opens in new tab)`}
              >
                Website
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
