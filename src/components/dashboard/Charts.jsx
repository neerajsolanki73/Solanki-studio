function DataTable({ caption, data, head }) {
  return (
    <details className="mt-5 text-[0.9375rem]">
      <summary className="inline-block text-sm text-ash underline underline-offset-4">Show as table</summary>
      <table className="mt-3 w-full tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead><tr className="border-b border-charcoal/20 text-left text-sm text-ash"><th scope="col" className="py-1.5 font-normal">{head}</th><th scope="col" className="py-1.5 text-right font-normal">Inquiries</th></tr></thead>
        <tbody>{data.map((d) => <tr key={d.label} className="border-b border-charcoal/10"><th scope="row" className="py-1.5 text-left font-normal">{d.full ?? d.label}</th><td className="text-right">{d.value}</td></tr>)}</tbody>
      </table>
    </details>
  )
}

const tip = 'pointer-events-none absolute z-10 rounded bg-[#171512] px-2.5 py-1.5 text-xs whitespace-nowrap text-[#f7f3ed] opacity-0 transition-opacity group-hover:opacity-100'

/** Counts over time. One series, so the panel title names it and there is no legend. */
export function ColumnChart({ caption, data }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <figure>
      <div aria-hidden="true" className="flex h-44 items-end gap-1 border-b border-charcoal/30">
        {data.map((d, i) => (
          <div key={d.label} className="group relative flex h-full flex-1 flex-col items-center justify-end">
            <span className={`${tip} bottom-full mb-1 ${i > data.length / 2 ? 'right-0' : 'left-0'}`}>{d.full}: {d.value}</span>
            {d.value > 0 && <span className="mb-1.5 text-sm tabular-nums">{d.value}</span>}
            <span className="w-full max-w-6 rounded-t bg-bronze transition-colors group-hover:bg-gold" style={{ height: `${(d.value / max) * 80}%` }} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-1 text-center text-xs text-ash">{data.map((d, i) => <span key={d.label} className={`flex min-w-0 flex-1 justify-center whitespace-nowrap ${i % 2 ? 'max-sm:invisible' : ''}`}>{d.label}</span>)}</div>
      <DataTable caption={caption} data={data} head="Week" />
    </figure>
  )
}

/** Categories by size, with the value at the end of each bar. */
export function BarList({ caption, data }) {
  const max = Math.max(1, ...data.map((d) => d.value))
  return (
    <figure>
      <ul aria-hidden="true" className="space-y-3.5">
        {data.map((d) => (
          <li key={d.label} className="text-[0.9375rem]">
            <span className="block">{d.label}</span>
            <span className="mt-1 flex items-center gap-2.5"><span className="h-2.5 min-w-1 rounded-r bg-bronze" style={{ width: `${(d.value / max) * 88}%` }} /><span className="tabular-nums">{d.value}</span></span>
          </li>
        ))}
      </ul>
      <DataTable caption={caption} data={data} head="Project type" />
    </figure>
  )
}
