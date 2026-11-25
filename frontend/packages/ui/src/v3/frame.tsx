import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { cn } from '../lib/format'
import { Glyph } from './ui'
import './v3.css'

export interface NavItem {
  to: string
  label: string
  /** the paths the item stands for; its own path and what lies under it otherwise */
  match?: RegExp
}

/** one icon on the rail and the pages behind it */
export interface NavSection {
  key: string
  label: string
  /** a glyph name, or a mark of the product's own */
  icon: string | ReactNode
  items: readonly NavItem[]
  /** the letter that follows g to open the section; the key's first otherwise */
  hotkey?: string
}

/** what a product hands the shell: its route tree, mounted under the product's prefix */
export interface ProductModule {
  Root: ComponentType
}

/** the TPF Labs penguin, drawn in the text colour */
function Penguin({ className }: { className?: string }) {
  return (
    <svg viewBox="56 38.75 134 191.25" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M190 66 L162 54 C152 34 116 32 102 58 C88 86 94 118 90 146 C86 178 74 206 56 230 C92 224 116 206 130 182 C116 170 112 146 116 122 C118 108 124 96 134 88 C160 112 176 160 168 214 C182 166 176 120 150 94 C154 82 158 74 162 70 Z M132 54 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z"
      />
    </svg>
  )
}

/** the shell's product switcher, which every product's frame shows beside the brand */
export const SwitcherSlot = createContext<ReactNode>(null)

/** the open product's sections, for a search that lists its pages */
const SectionsSlot = createContext<readonly NavSection[]>([])
export const useSections = () => useContext(SectionsSlot)

export const isOn = (item: NavItem, pathname: string) =>
  item.match?.test(pathname) ?? (pathname === item.to || pathname.startsWith(`${item.to}/`))
const sectionOn = (s: NavSection, pathname: string) => s.items.some((i) => isOn(i, pathname))
export const hotkeyOf = (s: NavSection) => (s.hotkey ?? s.key[0] ?? '').toLowerCase()

const k_pop = 'v3-pop rounded-md bg-raised p-1 shadow-[0_0_0_1px_var(--color-line),0_20px_50px_-10px_rgb(0_0_0/0.9)]'
const k_rail_key = 'raikiri.rail.open'

function Icon({ icon, className = 'size-4' }: { icon: string | ReactNode; className?: string }) {
  return typeof icon === 'string' ? (
    <Glyph name={icon} className={className} />
  ) : (
    <span className={className}>{icon}</span>
  )
}

function PageLink({ item, className }: { item: NavItem; className?: string }) {
  const { pathname } = useLocation()
  return (
    <NavLink
      to={item.to}
      className={cn(
        'flex h-7 items-center rounded-sm px-2.5 text-xs transition-colors',
        isOn(item, pathname) ? 'bg-hover text-fg' : 'text-fg-mid hover:bg-hover hover:text-fg',
        className,
      )}
    >
      <span className="truncate">{item.label}</span>
    </NavLink>
  )
}

function savedOpen(): boolean {
  try {
    return localStorage.getItem(k_rail_key) === '1'
  } catch {
    return false
  }
}

const typing = (t: EventTarget | null) =>
  t instanceof HTMLInputElement ||
  t instanceof HTMLTextAreaElement ||
  t instanceof HTMLSelectElement ||
  (t instanceof HTMLElement && t.isContentEditable)

/** `[` opens and closes the rail, g then a section's letter goes to it */
function useRailKeys(sections: readonly NavSection[], toggle: () => void) {
  const go = useNavigate()
  useEffect(() => {
    let armed = 0
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return
      if (armed > Date.now()) {
        armed = 0
        const s = sections.find((x) => hotkeyOf(x) === e.key.toLowerCase())
        const first = s?.items[0]
        if (first !== undefined) {
          e.preventDefault()
          go(first.to)
        }
        return
      }
      if (e.key === '[') {
        e.preventDefault()
        toggle()
      } else if (e.key === 'g') armed = Date.now() + 1_200
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [sections, toggle, go])
}

function Rail({ sections, open, toggle }: { sections: readonly NavSection[]; open: boolean; toggle: () => void }) {
  const { pathname } = useLocation()
  const [hover, setHover] = useState<string | undefined>(undefined)
  useEffect(() => setHover(undefined), [pathname])
  return (
    <nav
      aria-label="Sections"
      className={cn(
        'relative z-40 flex shrink-0 flex-col gap-0.5 border-r border-line py-1.5 max-[900px]:hidden',
        open ? 'w-[180px] overflow-y-auto px-1.5' : 'w-11 items-center',
      )}
    >
      {sections.map((s) => {
        const active = sectionOn(s, pathname)
        const first = s.items[0]?.to ?? pathname
        if (open)
          return (
            <div key={s.key} className="flex flex-col">
              <Link
                to={first}
                className={cn(
                  'flex h-8 items-center gap-2.5 rounded-md px-2 text-xs font-medium transition-colors',
                  active ? 'text-fg' : 'text-fg-dim hover:bg-hover hover:text-fg',
                )}
              >
                <Icon icon={s.icon} className={cn('size-4', active && 'text-accent')} />
                {s.label}
              </Link>
              {s.items.length > 1 && (
                <div className="mb-1 flex flex-col">
                  {s.items.map((i) => (
                    <PageLink key={i.to} item={i} className="h-6 pl-[2.1rem] text-2xs" />
                  ))}
                </div>
              )}
            </div>
          )
        return (
          <div
            key={s.key}
            className="relative"
            onMouseEnter={() => setHover(s.key)}
            onMouseLeave={() => setHover((h) => (h === s.key ? undefined : h))}
          >
            <Link
              to={first}
              aria-label={s.label}
              className={cn(
                'relative grid size-8 place-items-center rounded-md transition-colors duration-150',
                active
                  ? 'bg-accent/10 text-fg before:absolute before:inset-y-1.5 before:-left-1.5 before:w-0.5 before:rounded-full before:bg-accent before:shadow-[0_0_8px_rgb(var(--v3-glow))]'
                  : 'text-fg-dim hover:bg-hover hover:text-fg',
              )}
            >
              <Icon icon={s.icon} />
            </Link>
            {hover === s.key && (
              <div className="absolute top-0 left-full pl-1.5">
                <div className={cn(k_pop, 'w-44')}>
                  <div className="flex h-7 items-center justify-between px-2.5 text-2xs font-medium text-fg-dim">
                    {s.label}
                    <kbd className="mono rounded-sm bg-panel px-1 text-[10px]">G {hotkeyOf(s).toUpperCase()}</kbd>
                  </div>
                  {s.items.map((i) => (
                    <PageLink key={i.to} item={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      })}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Collapse navigation' : 'Expand navigation'}
        title="["
        className={cn(
          'mt-auto grid size-8 cursor-pointer place-items-center rounded-md text-fg-dim transition-colors hover:bg-hover hover:text-fg',
          open && 'ml-auto',
        )}
      >
        <Glyph name="chevron" className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')} />
      </button>
    </nav>
  )
}

/** the rail on a narrow screen: one button a section along the bottom, its pages over it */
function BottomBar({ sections }: { sections: readonly NavSection[] }) {
  const { pathname } = useLocation()
  const go = useNavigate()
  const [open, setOpen] = useState<string | undefined>(undefined)
  const box = useRef<HTMLElement>(null)
  useEffect(() => setOpen(undefined), [pathname])
  useEffect(() => {
    if (open === undefined) return
    const off = (e: MouseEvent) => box.current !== null && !box.current.contains(e.target as Node) && setOpen(undefined)
    window.addEventListener('mousedown', off)
    return () => window.removeEventListener('mousedown', off)
  }, [open])
  const shown = sections.find((s) => s.key === open)
  return (
    <nav
      ref={box}
      aria-label="Sections"
      className="relative z-40 flex h-12 shrink-0 items-stretch justify-around border-t border-line bg-panel min-[901px]:hidden"
    >
      {shown !== undefined && (
        <div className={cn(k_pop, 'absolute inset-x-2 bottom-full mb-1.5')}>
          {shown.items.map((i) => (
            <PageLink key={i.to} item={i} className="h-9" />
          ))}
        </div>
      )}
      {sections.map((s) => {
        const active = sectionOn(s, pathname)
        return (
          <button
            key={s.key}
            type="button"
            onClick={() => {
              if (s.items.length > 1) setOpen((o) => (o === s.key ? undefined : s.key))
              else if (s.items[0] !== undefined) go(s.items[0].to)
            }}
            className={cn(
              'flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 text-[10px] transition-colors',
              active || open === s.key ? 'text-fg' : 'text-fg-dim',
            )}
          >
            <Icon icon={s.icon} className={cn('size-4', active && 'text-accent')} />
            {s.label}
          </button>
        )
      })}
    </nav>
  )
}

/** the top bar and the rail around a product's pages: brand and switcher left, the search in the middle, the
 *  product's status right, the sections down the side */
export function Frame({
  sections = [],
  center,
  right,
  banner,
  children,
}: {
  sections?: readonly NavSection[]
  center?: ReactNode
  right?: ReactNode
  banner?: ReactNode
  children?: ReactNode
}) {
  const switcher = useContext(SwitcherSlot)
  const [open, setOpen] = useState(savedOpen)
  const toggle = useCallback(
    () =>
      setOpen((o) => {
        try {
          localStorage.setItem(k_rail_key, o ? '0' : '1')
        } catch {
          // a private window keeps nothing; the rail opens collapsed next time
        }
        return !o
      }),
    [],
  )
  useRailKeys(sections, toggle)
  return (
    <SectionsSlot.Provider value={sections}>
      <div className="v3 v3-page flex h-dvh w-screen flex-col overflow-hidden">
        <header className="grid h-11 shrink-0 grid-cols-[minmax(0,1fr)_minmax(10rem,30rem)_minmax(0,1fr)] items-center gap-3 border-b border-line px-3 max-[640px]:grid-cols-[auto_minmax(0,1fr)_auto]">
          <div className="flex min-w-0 items-center gap-3">
            <Link to="/" className="flex shrink-0 items-center" aria-label="TPF Labs">
              <Penguin className="h-6 w-auto text-fg" />
            </Link>
            {switcher}
          </div>
          <div className="min-w-0">{center}</div>
          <div className="flex min-w-0 items-center justify-end gap-3">{right}</div>
        </header>
        {banner}
        <div className="flex min-h-0 flex-1">
          {sections.length > 0 && <Rail sections={sections} open={open} toggle={toggle} />}
          <main className="min-h-0 min-w-0 flex-1">{children}</main>
        </div>
        {sections.length > 0 && <BottomBar sections={sections} />}
      </div>
    </SectionsSlot.Provider>
  )
}
