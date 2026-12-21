import React, { Suspense } from 'react';
import { RepositoriesClient } from '@/components/repositories/RepositoriesClient';

export default function RepositoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="h-[520px] rounded-xl bg-paper border border-obsidian/10 animate-pulse" />
      }
    >
      <RepositoriesClient />
    </Suspense>
  );
}
