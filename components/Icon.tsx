import React from 'react'
import {
  LayoutDashboard, Folder, FolderOpen, ClipboardList, Receipt, Users, Calculator, ShoppingCart, Package, Wrench,
  BarChart3, KeyRound, ScrollText, Search, Bell, LogOut, Pencil, PenLine, Trash2, Lock, LockOpen, Eye, Printer,
  Lightbulb, Save, TriangleAlert, Hourglass, Coins, Banknote, Landmark, TrendingDown, Link2, Check, X, SquareCheck,
  Download, Upload, FileDown, Send, Contact, Paperclip, Sparkles, Ban, LayoutGrid, List, RefreshCw, Zap, CalendarDays,
  Flag, Mail, FileText, Target, User, FilePenLine, Construction, Pause, CircleX, CircleCheck, Settings, Cog, Hammer,
  SquareSplitHorizontal, ArrowUpToLine, RotateCcw, CornerDownRight, Circle, ChevronUp, ChevronDown, ChevronLeft,
  ChevronRight, ArrowLeft, ArrowRight, Square, ShieldCheck,
} from 'lucide-react'

// One place that decides which icon stands for which module / action / status.
// `filled` icons are compact solid shapes that read better filled; the rest are line (outline) icons.
const MAP: Record<string, { I: any; filled?: boolean }> = {
  dashboard: { I: LayoutDashboard }, folder: { I: Folder }, 'folder-open': { I: FolderOpen }, clipboard: { I: ClipboardList },
  receipt: { I: Receipt }, users: { I: Users }, calculator: { I: Calculator }, cart: { I: ShoppingCart }, package: { I: Package },
  wrench: { I: Wrench }, chart: { I: BarChart3 }, key: { I: KeyRound }, scroll: { I: ScrollText }, search: { I: Search },
  bell: { I: Bell, filled: true }, logout: { I: LogOut }, edit: { I: Pencil }, sign: { I: PenLine }, trash: { I: Trash2 },
  lock: { I: Lock, filled: true }, unlock: { I: LockOpen }, eye: { I: Eye }, print: { I: Printer }, tip: { I: Lightbulb },
  save: { I: Save }, alert: { I: TriangleAlert }, hourglass: { I: Hourglass }, coins: { I: Coins }, cash: { I: Banknote },
  bank: { I: Landmark }, 'trend-down': { I: TrendingDown }, chain: { I: Link2 }, check: { I: Check }, x: { I: X },
  'check-square': { I: SquareCheck }, download: { I: Download }, upload: { I: Upload }, import: { I: FileDown }, send: { I: Send },
  contact: { I: Contact }, clip: { I: Paperclip }, sparkles: { I: Sparkles, filled: true }, ban: { I: Ban }, grid: { I: LayoutGrid },
  list: { I: List }, refresh: { I: RefreshCw }, zap: { I: Zap, filled: true }, calendar: { I: CalendarDays },
  flag: { I: Flag, filled: true }, mail: { I: Mail }, file: { I: FileText }, target: { I: Target }, user: { I: User },
  note: { I: FilePenLine }, construction: { I: Construction }, pause: { I: Pause, filled: true }, 'circle-x': { I: CircleX },
  'circle-check': { I: CircleCheck }, settings: { I: Settings }, cog: { I: Cog }, hammer: { I: Hammer },
  split: { I: SquareSplitHorizontal }, 'insert-up': { I: ArrowUpToLine }, undo: { I: RotateCcw }, 'sub-row': { I: CornerDownRight },
  dot: { I: Circle, filled: true }, 'chevron-up': { I: ChevronUp }, 'chevron-down': { I: ChevronDown },
  'chevron-left': { I: ChevronLeft }, 'chevron-right': { I: ChevronRight }, 'arrow-left': { I: ArrowLeft },
  'arrow-right': { I: ArrowRight }, square: { I: Square, filled: true }, shield: { I: ShieldCheck },
}

export default function Ic({ n, sp, size = '1.1em', style }: { n: string; sp?: boolean; size?: string | number; style?: React.CSSProperties }) {
  const m = MAP[n]
  if (!m) return null
  const I = m.I
  return (
    <I aria-hidden="true" width={size} height={size} strokeWidth={2} fill={m.filled ? 'currentColor' : 'none'}
      style={{ display: 'inline-block', verticalAlign: '-0.18em', flexShrink: 0, marginRight: sp ? '0.4em' : 0, ...style }} />
  )
}
