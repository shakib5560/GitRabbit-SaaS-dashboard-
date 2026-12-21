import React from 'react';
import { InviteMemberBar } from '@/components/team/InviteMemberBar';
import { MembersTable } from '@/components/team/MembersTable';
import { TeamLearningsCard } from '@/components/team/TeamLearningsCard';
import { SlackActivityCard } from '@/components/team/SlackActivityCard';

export default function TeamPage() {
  return (
    <>
      <InviteMemberBar />

      <MembersTable />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <TeamLearningsCard />
        <SlackActivityCard />
      </section>
    </>
  );
}
