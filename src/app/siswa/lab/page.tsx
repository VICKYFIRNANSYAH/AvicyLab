'use client';

import React from 'react';
import StudentNavbar from '@/components/navbar/StudentNavbar';
import MiniLabInteractive from '@/components/lab/MiniLabInteractive';

export default function StudentLabPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        <MiniLabInteractive />
      </main>
    </div>
  );
}
