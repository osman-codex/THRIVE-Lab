'use client';

import { useState } from 'react';
import type { LabMember } from '@/data/members';
import MemberCard from './MemberCard';
import styles from '@/app/team/page.module.css';

export interface MemberGroup {
  role: string;
  label: string;
  members: LabMember[];
}

interface TeamRosterProps {
  groups: MemberGroup[];
}

/**
 * Renders the team roster grouped by role. Only one biography can be
 * expanded at a time across the whole roster: opening a card closes the
 * previously opened one.
 */
export default function TeamRoster({ groups }: TeamRosterProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <>
      {groups.map(({ role, label, members }) => (
        <div key={role} className={styles.teamGroup}>
          <h2 className={styles.roleLabel}>{label}</h2>
          <div className={styles.teamGrid} data-animate-group>
            {members.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                isOpen={openId === member.id}
                onToggle={handleToggle}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
