import { asset } from '@/lib/shared';

// the site is the documentation; the root only forwards there
export default function HomePage() {
  const docs = asset('/docs/');
  return (
    <main className="flex flex-1 items-center justify-center p-10">
      <meta httpEquiv="refresh" content={`0; url=${docs}`} />
      <a href={docs} className="underline">
        raikiri documentation
      </a>
    </main>
  );
}
