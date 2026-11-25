import { useState } from 'react'
import { cn } from '../lib/format'
import type { NavSection } from './frame'
import { Glyph } from './ui'

/** a page or an action the search offers beside what it finds */
export interface Command {
  id: string
  label: string
  group: 'Pages' | 'Actions'
  /** where the page sits, or what the action opens */
  hint?: string
  glyph?: string
  /** further words it answers to */
  words?: string
  run: () => void
}

/** every page of the sections, under its section's name */
export function pageCommands(sections: readonly NavSection[], go: (to: string) => void): Command[] {
  return sections.flatMap((s) =>
    s.items.map((i) => ({
      id: `page:${i.to}`,
      label: i.label,
      group: 'Pages' as const,
      hint: s.label,
      ...(typeof s.icon === 'string' && { glyph: s.icon }),
      run: () => go(i.to),
    })),
  )
}

/** the commands a query names, the ones it starts first; an empty query gives the recent ones, then the actions */
export function pickCommands(all: readonly Command[], q: string, recent: readonly string[], limit = 7): Command[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) {
    const byId = new Map(all.map((c) => [c.id, c]))
    const first = recent.flatMap((id) => byId.get(id) ?? [])
    const rest = all.filter((c) => c.group === 'Actions' && !recent.includes(c.id))
    return [...first, ...rest].slice(0, limit)
  }
  const hay = (c: Command) => `${c.label} ${c.hint ?? ''} ${c.words ?? ''}`.toLowerCase()
  const hits = all.filter((c) => words.every((w) => hay(c).includes(w)))
  const starts = (c: Command) => (c.label.toLowerCase().startsWith(words[0] ?? '') ? 0 : 1)
  return [...hits].sort((a, b) => starts(a) - starts(b)).slice(0, limit)
}

const k_recent = 8

/** the commands last chosen, newest first, kept in the browser */
export function useRecentCommands(key: string): [readonly string[], (id: string) => void] {
  const [ids, setIds] = useState<readonly string[]>(() => {
    try {
      const v: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
    } catch {
      return []
    }
  })
  const push = (id: string) =>
    setIds((old) => {
      const next = [id, ...old.filter((x) => x !== id)].slice(0, k_recent)
      try {
        localStorage.setItem(key, JSON.stringify(next))
      } catch {
        // a private window keeps nothing
      }
      return next
    })
  return [ids, push]
}

/** one command in the search's list */
export function CommandRow({
  command,
  active,
  onPick,
  onHover,
}: {
  command: Command
  active: boolean
  onPick: () => void
  onHover: () => void
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={active}
      onMouseDown={(e) => e.preventDefault()}
      onMouseEnter={onHover}
      onClick={onPick}
      className={cn(
        'flex h-8 w-full cursor-pointer items-center gap-2 rounded-sm px-2 text-left text-xs transition-colors',
        active ? 'bg-hover text-fg' : 'text-fg-mid',
      )}
    >
      <Glyph
        name={command.glyph ?? (command.group === 'Actions' ? 'bolt' : 'arrow')}
        className="size-3.5 text-fg-dim"
      />
      <span className="truncate">{command.label}</span>
      {command.hint !== undefined && <span className="ml-auto shrink-0 text-[10px] text-fg-dim">{command.hint}</span>}
    </button>
  )
}

export function GroupHead({ children }: { children: string }) {
  return <div className="px-2 pt-1.5 pb-1 text-[10px] tracking-wider text-fg-dim uppercase">{children}</div>
}
