import { useState } from 'react'
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import Button from '@/components/common/Button'
import FactList from '@/components/common/FactList'
import Modal, { ConfirmDialog } from '@/components/common/Modal'
import RecordForm from '@/components/dashboard/RecordForm'
import { inputClass } from '@/components/common/Field'
import { Empty } from '@/components/dashboard/parts'
import { useFeedback } from '@/components/dashboard/useFeedback'
import { db, useCollection } from '@/utils/store'

/**
 * Searchable list with add, edit and delete for one collection. `config` describes it:
 *   name, singular      collection in the store, and what one record is called
 *   only                leaves out records that do not belong in this list
 *   title, columns      name of a record, and [label, render] pairs
 *   search              text a record can be found by
 *   filter              { label, options, value(record) }
 *   status              { options, guard(record, next) } shows a status menu in each row
 *   fields, validate    edit form, see RecordForm; `create: false` hides the add button
 *   prepare             completes a record before it is saved
 *   details             rows for the read-only view
 *   onUpdated, onRemoved  follow-up work
 */
export default function CollectionManager({ config }) {
  const { name, singular, only, title, columns, search, filter, status, fields, create = true, details } = config
  const all = useCollection(name)
  const save = useFeedback()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('')
  const [dialog, setDialog] = useState(null) // { type: 'edit' | 'view' | 'delete', record }

  const own = only ? all.filter(only) : all
  const q = query.trim().toLowerCase()
  const rows = own.filter((r) => (!selected || filter.value(r) === selected) && (!q || search(r).toLowerCase().includes(q)))
  const close = () => setDialog(null)

  const store = (values) => {
    const { record } = dialog
    const ok = save(() => {
      const next = config.prepare ? config.prepare(values, record) : values
      if (record) {
        db.update(name, record.id, next)
        config.onUpdated?.({ ...record, ...next }, record)
      } else db.create(name, next)
    }, record ? 'Changes saved' : `${singular} added`)
    if (ok) close()
  }
  const remove = () => {
    const ok = save(() => {
      db.remove(name, dialog.record.id)
      config.onRemoved?.(dialog.record)
    }, `${singular} deleted`)
    if (ok) close()
  }
  const changeStatus = (record, next) =>
    save(() => {
      const problem = status.guard?.(record, next)
      if (problem) throw new Error(problem)
      db.update(name, record.id, { status: next })
      config.onUpdated?.({ ...record, status: next }, record)
    }, `Status changed to ${next}`)

  const iconButton = 'grid size-10 place-items-center rounded-full transition-colors hover:bg-sand'
  const icon = { className: 'size-4.5', strokeWidth: 1.6 }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-48 flex-1 sm:max-w-xs">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-ash" strokeWidth={1.6} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search this list" className={`${inputClass} border-charcoal/30 !pl-11`} />
        </div>
        {filter && (
          <select aria-label={filter.label} value={selected} onChange={(e) => setSelected(e.target.value)} className={`${inputClass} !w-auto max-w-full border-charcoal/30`}>
            <option value="">{filter.label}: all</option>
            {filter.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        )}
        <p role="status" className="text-sm text-ash">{rows.length} of {own.length}</p>
        {create && <Button size="sm" className="ml-auto !min-h-12" onClick={() => setDialog({ type: 'edit', record: null })}><Plus className="size-4.5" strokeWidth={1.8} aria-hidden="true" /> Add {singular.toLowerCase()}</Button>}
      </div>

      {rows.length === 0 ? (
        <Empty title={own.length ? 'Nothing matches' : 'Nothing here yet'}>
          {own.length ? <Button variant="outline" size="sm" className="mt-3" onClick={() => { setQuery(''); setSelected('') }}>Clear search and filter</Button> : 'New records will appear in this list.'}
        </Empty>
      ) : (
        <div className="overflow-hidden rounded-lg border border-charcoal/12 bg-surface">
          <table className="w-full text-[0.9375rem] max-lg:block">
            <thead className="max-lg:sr-only">
              <tr className="border-b border-charcoal/15 text-left text-sm text-ash">
                {columns.map(([label]) => <th key={label} scope="col" className="px-4 py-3 font-normal">{label}</th>)}
                {status && <th scope="col" className="px-4 py-3 font-normal">Status</th>}
                <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="max-lg:block">
              {rows.map((record) => (
                <tr key={record.id} className="border-b border-charcoal/10 last:border-0 max-lg:grid max-lg:gap-1.5 max-lg:p-4">
                  {columns.map(([label, render], i) => (
                    <td key={label} className="px-4 py-3.5 align-middle break-words max-lg:flex max-lg:justify-between max-lg:gap-4 max-lg:p-0">
                      {i > 0 && <span className="shrink-0 text-ash lg:hidden">{label}</span>}
                      <span className="min-w-0 max-lg:text-right max-lg:first:text-left">{render(record)}</span>
                    </td>
                  ))}
                  {status && (
                    <td className="px-4 py-3.5 max-lg:p-0 max-lg:pt-1">
                      <select aria-label={`Status of ${title(record)}`} value={record.status} onChange={(e) => changeStatus(record, e.target.value)} className={`${inputClass} !min-h-10 !w-auto border-charcoal/30 !px-3 !py-1.5 max-lg:!w-full`}>
                        {status.options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </td>
                  )}
                  <td className="px-4 py-2 max-lg:p-0">
                    <div className="flex justify-end">
                      {details && <button type="button" title="View" aria-label={`View ${title(record)}`} onClick={() => setDialog({ type: 'view', record })} className={iconButton}><Eye {...icon} /></button>}
                      {fields && <button type="button" title="Edit" aria-label={`Edit ${title(record)}`} onClick={() => setDialog({ type: 'edit', record })} className={iconButton}><Pencil {...icon} /></button>}
                      <button type="button" title="Delete" aria-label={`Delete ${title(record)}`} onClick={() => setDialog({ type: 'delete', record })} className={`${iconButton} hover:text-error`}><Trash2 {...icon} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {dialog?.type === 'edit' && (
        <Modal title={dialog.record ? `Edit ${title(dialog.record)}` : `Add ${singular.toLowerCase()}`} onClose={close}>
          <RecordForm fields={fields} record={dialog.record} validate={config.validate} onSave={store} onCancel={close} />
        </Modal>
      )}
      {dialog?.type === 'view' && <Modal title={title(dialog.record)} onClose={close}><FactList rows={details(dialog.record)} /></Modal>}
      {dialog?.type === 'delete' && <ConfirmDialog title={`Delete ${title(dialog.record)}?`} text="This cannot be undone." action="Delete" onConfirm={remove} onClose={close} />}
    </div>
  )
}
