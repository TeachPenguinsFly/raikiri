'use client';
import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, '');
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState('');

  useEffect(() => {
    let alive = true;
    void (async () => {
      const { default: mermaid } = await import('mermaid');
      const dark = resolvedTheme !== 'light';
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        fontFamily: 'inherit',
        theme: 'base',
        themeVariables: dark
          ? {
              fontSize: '14px',
              background: 'transparent',
              primaryColor: '#111115',
              primaryTextColor: '#ededf2',
              primaryBorderColor: '#38bdf8',
              lineColor: '#6b6b78',
              secondaryColor: '#111115',
              tertiaryColor: '#111115',
              edgeLabelBackground: '#0b0b0e',
              actorBkg: '#111115',
              actorBorder: '#38bdf8',
              actorTextColor: '#ededf2',
              signalColor: '#b3b3bf',
              signalTextColor: '#ededf2',
            }
          : {
              fontSize: '14px',
              primaryColor: '#f4fbff',
              primaryTextColor: '#111116',
              primaryBorderColor: '#0284c7',
              lineColor: '#9c9caa',
              edgeLabelBackground: '#ffffff',
              actorBkg: '#f4fbff',
              actorBorder: '#0284c7',
            },
      });
      const { svg } = await mermaid.render(`m${id}`, chart.replaceAll('\\n', '\n'));
      if (alive) setSvg(svg);
    })();
    return () => {
      alive = false;
    };
  }, [chart, id, resolvedTheme]);

  return (
    <div
      className="not-prose my-6 flex justify-center rounded-xl border bg-fd-card p-6 [&_svg]:h-auto [&_svg]:max-w-[40rem]"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
