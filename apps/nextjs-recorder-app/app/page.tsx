import { Suspense } from 'react';

export default function RootPage() {
  return <Suspense fallback={<div />} />;
}
