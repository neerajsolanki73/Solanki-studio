/** Two-column list of facts. Rows without a value are left out. */
export default function FactList({ rows, className = '' }) {
  return (
    <dl className={`border-t border-charcoal/15 ${className}`}>
      {rows.filter(([, value]) => value).map(([term, value]) => (
        <div key={term} className="flex justify-between gap-6 border-b border-charcoal/15 py-3.5">
          <dt className="text-ash">{term}</dt>
          <dd className="min-w-0 text-right break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
