import type { FaqItem } from '../config'

// Native details elements: the full answers are in the page HTML for search engines, and it needs no JavaScript.
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-accent/15 rounded-2xl border border-accent/15 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-bold">
            <h3 className="text-lg font-bold">{item.q}</h3>
            <span aria-hidden="true" className="mt-1 text-xl leading-none text-accent group-open:hidden">
              +
            </span>
            <span aria-hidden="true" className="mt-1 hidden text-xl leading-none text-accent group-open:inline">
              −
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-slate-700">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
