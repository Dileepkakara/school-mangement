import type { ReactNode } from 'react'

export type Column<T> = {
  key: string
  header: string
  render: (item: T) => ReactNode
}

export function DataTable<T>({
  columns,
  rows,
  keyField,
  emptyMessage = 'No records found.',
}: {
  columns: Column<T>[]
  rows: T[]
  keyField: keyof T
  emptyMessage?: string
}) {
  if (!rows.length) {
    return <div className="empty-state">{emptyMessage}</div>
  }
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>{columns.map((column) => <th key={column.key}>{column.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row[keyField])}>
              {columns.map((column) => <td key={column.key}>{column.render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
