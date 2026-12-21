import React, { Suspense } from 'react';
import { TelemetryStrip } from '@/components/overview/TelemetryStrip';
import { PRWorkbench } from '@/components/overview/PRWorkbench';
import { OperationalPanels } from '@/components/overview/OperationalPanels';
import { CollaborationStrip } from '@/components/overview/CollaborationStrip';

export default function WorkspaceOverviewPage() {
  return (
    <>
      <TelemetryStrip />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <Suspense
          fallback={
            <div className="lg:col-span-8 h-[480px] rounded-xl bg-paper border border-obsidian/10 animate-pulse" />
          }
        >
          <PRWorkbench />
        </Suspense>
        <OperationalPanels />
      </section>

      <CollaborationStrip />
    </>
  );
}
