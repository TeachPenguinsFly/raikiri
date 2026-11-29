import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { asset, repoUrl } from './shared';

export function Wordmark() {
  return (
    <>
      <img src={asset('/img/wordmark-light.svg')} alt="raikiri" className="h-9 w-auto dark:hidden" />
      <img src={asset('/img/wordmark-dark.svg')} alt="raikiri" className="hidden h-9 w-auto dark:block" />
    </>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <Wordmark />, url: '/' },
    githubUrl: repoUrl,
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url' },
      { text: 'Benchmarks', url: '/docs/performance/benchmarks' },
      { text: 'Pro', url: '/docs/pro', active: 'nested-url' },
    ],
  };
}
