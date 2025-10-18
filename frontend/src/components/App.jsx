import { lazy, Suspense } from 'react';

const Counter = lazy(() => import('./Counter'));

export default function App() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
      <div className="flex items-center justify-center h-screen">
        <Counter />
      </div>
    </Suspense>
  );
}
