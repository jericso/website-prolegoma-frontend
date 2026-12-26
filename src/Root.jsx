import { lazy, Suspense } from 'react';

// Two pages, so a path check is enough and no router is needed.
const isFlagsPage = /^\/flags\/?$/.test(window.location.pathname);

// The old site keeps its own title; index.html has the homepage's.
if (isFlagsPage) {
  document.title = 'Prolegoma | Full-Stack & Backend Engineer';
}

const Page = lazy(() =>
  isFlagsPage ? import('./App') : import('./HomePage'),
);

const Root = () => (
  <Suspense fallback={null}>
    <Page />
  </Suspense>
);

export default Root;
