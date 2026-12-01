'use client'
import { useEffect, useRef } from 'react'

// Global-search hits link to a module with ?open=<Kind>|<id>&q=<text>.
// The module calls useSearchOpen once its data has loaded; the matching handler opens the record's
// own window. If there is no handler, the record is not found, or the user cannot open it,
// the matching row is scrolled into view and highlighted instead.

export const SEARCH_OPENABLE = ['Quotation', 'Quotation Item', 'Invoice', 'Invoice Item', 'Project', 'Material', 'Equipment', 'Expense']

export function highlightByText(q: string, accent = '#2e9e4f') {
  const needle = q.trim().toLowerCase()
  if (!needle) return
  let tries = 0, done = false
  const timer = setInterval(() => {
    tries++
    const root = document.querySelector('main') || document.body
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let n: Node | null
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !n.nodeValue.toLowerCase().includes(needle)) continue
      const el = n.parentElement
      if (!el || el.closest('input,textarea,select,script,style')) continue
      const target = (el.closest('tr') || el.closest('[data-row]') || el) as HTMLElement
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      const prev = target.style.cssText
      target.style.transition = 'box-shadow .4s, background .4s'
      target.style.boxShadow = `0 0 0 3px ${accent}`
      target.style.background = `${accent}18`
      setTimeout(() => { target.style.cssText = prev }, 3200)
      done = true
      break
    }
    if (done || tries > 24) clearInterval(timer)
  }, 350)
}

export function useSearchOpen(ready: boolean, handlers: Record<string, (id: string) => boolean>) {
  const handled = useRef(false)
  useEffect(() => {
    if (!ready || handled.current) return
    const sp = new URLSearchParams(window.location.search)
    const open = sp.get('open')
    if (!open) return
    handled.current = true
    const q = sp.get('q') || ''
    const cut = open.indexOf('|')
    const kind = cut < 0 ? open : open.slice(0, cut)
    const id = cut < 0 ? '' : open.slice(cut + 1)
    let opened = false
    try { opened = !!handlers[kind]?.(id) } catch { opened = false }
    // drop the search params so a refresh does not reopen the window
    sp.delete('open'); sp.delete('q')
    const qs = sp.toString()
    window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''))
    if (!opened) highlightByText(q)
  })
}
