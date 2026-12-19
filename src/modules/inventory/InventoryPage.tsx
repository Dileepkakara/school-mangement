import { useMemo, useState } from 'react'
import { Plus, SlidersHorizontal, Trash2 } from 'lucide-react'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { DataTable } from '../../components/common/DataTable'
import { Modal } from '../../components/common/Modal'
import { StatusBadge } from '../../components/common/StatusBadge'
import { useToast } from '../../components/common/Toast'
import { useRecords } from '../../hooks/useRecords'
import { inventoryHistoryService, inventoryService } from '../../services/inventoryService'
import type { InventoryItem } from '../../types/common.types'

export function InventoryPage() {
  const { records, create, update, remove } = useRecords(inventoryService)
  const { records: history, create: createHistory } = useRecords(inventoryHistoryService)
  const { showToast } = useToast()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<InventoryItem | undefined>()
  const [deleteTarget, setDeleteTarget] = useState<InventoryItem | undefined>()
  const [form, setForm] = useState({ itemName: '', itemCode: '', category: 'Furniture', quantity: 0, unitPrice: 0, supplier: '', location: '' })
  const [adjustTarget, setAdjustTarget] = useState<InventoryItem | undefined>()
  const [adjustment, setAdjustment] = useState(0)
  const lowStock = useMemo(() => records.filter((item) => item.quantity <= 5), [records])

  const openCreate = () => {
    setEditing(undefined)
    setForm({ itemName: '', itemCode: '', category: 'Furniture', quantity: 0, unitPrice: 0, supplier: '', location: '' })
    setModalOpen(true)
  }
  const save = () => {
    if (!form.itemName || !form.itemCode || form.quantity < 0 || form.unitPrice < 0) return showToast('Complete item details and enter valid quantities.', 'error')
    const status = form.quantity === 0 ? 'Out of Stock' : form.quantity <= 5 ? 'Low Stock' : 'Available'
    const values = { ...form, status } as const
    if (editing) update(editing.id, values)
    else create(values)
    setModalOpen(false)
    showToast(editing ? 'Asset updated.' : 'Asset added.')
  }
  const applyAdjustment = () => {
    if (!adjustTarget || adjustment === 0) return
    const quantity = Math.max(0, adjustTarget.quantity + adjustment)
    const status = quantity === 0 ? 'Out of Stock' : quantity <= 5 ? 'Low Stock' : 'Available'
    update(adjustTarget.id, { quantity, status })
    createHistory({ itemId: adjustTarget.id, itemName: adjustTarget.itemName, quantity: adjustment, type: adjustment > 0 ? 'Stock In' : 'Stock Out', date: new Date().toISOString().slice(0,10), note: 'Manual stock adjustment' })
    setAdjustTarget(undefined)
    setAdjustment(0)
    showToast('Stock adjusted.')
  }

  return (
    <>
      <PageHeader title="Assets & inventory" description="Manage school assets, stock levels and movement history." actions={<Button onClick={openCreate}><Plus size={16} />Add asset</Button>} />
      <section className="metric-strip">
        <article className="card"><span>Total items</span><strong>{records.length}</strong></article>
        <article className="card"><span>Low stock alerts</span><strong>{lowStock.length}</strong></article>
        <article className="card"><span>Inventory value</span><strong>₹{records.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0).toLocaleString('en-IN')}</strong></article>
      </section>
      <section className="card table-card">
        <div className="card-header"><div><h2>Inventory records</h2><p>Current assets and available stock</p></div></div>
        <div className="card-body">
          <DataTable rows={records} keyField="id" emptyMessage="No inventory items have been added." columns={[
            { key: 'item', header: 'Item', render: (item) => <div><strong>{item.itemName}</strong><small>{item.itemCode} · {item.category}</small></div> },
            { key: 'quantity', header: 'Quantity', render: (item) => item.quantity },
            { key: 'value', header: 'Unit value', render: (item) => `₹${item.unitPrice.toLocaleString('en-IN')}` },
            { key: 'location', header: 'Location', render: (item) => item.location },
            { key: 'status', header: 'Status', render: (item) => <StatusBadge tone={item.status === 'Available' ? 'success' : item.status === 'Low Stock' ? 'warning' : 'danger'}>{item.status}</StatusBadge> },
            { key: 'actions', header: 'Actions', render: (item) => <div className="row-actions"><button className="row-action" onClick={() => { setAdjustTarget(item); setAdjustment(0) }} aria-label="Adjust stock"><SlidersHorizontal size={14} /></button><button className="row-action" onClick={() => { setEditing(item); setForm({ itemName: item.itemName, itemCode: item.itemCode, category: item.category, quantity: item.quantity, unitPrice: item.unitPrice, supplier: item.supplier, location: item.location }); setModalOpen(true) }} aria-label="Edit asset"><Plus size={14} /></button><button className="row-action danger" onClick={() => setDeleteTarget(item)} aria-label="Delete asset"><Trash2 size={14} /></button></div> },
          ]} />
        </div>
      </section>
      <section className="card" style={{ marginTop: 18 }}>
        <div className="card-header"><div><h2>Stock movement history</h2><p>Recent stock-in, stock-out and adjustment records</p></div></div>
        <div className="card-body"><DataTable rows={history} keyField="id" emptyMessage="No stock movements have been recorded." columns={[{ key:'item', header:'Item', render:(movement)=>movement.itemName },{ key:'type', header:'Type', render:(movement)=>movement.type },{ key:'quantity', header:'Quantity', render:(movement)=>movement.quantity },{ key:'date', header:'Date', render:(movement)=>movement.date },{ key:'note', header:'Note', render:(movement)=>movement.note }]} /></div>
      </section>
      <Modal open={modalOpen} title={editing ? 'Edit asset' : 'Add asset'} onClose={() => setModalOpen(false)}>
        <div className="form-grid">
          <label className="field"><span className="field-label">Item name</span><input className="field-control" value={form.itemName} onChange={(event) => setForm({ ...form, itemName: event.target.value })} /></label>
          <label className="field"><span className="field-label">Item code</span><input className="field-control" value={form.itemCode} onChange={(event) => setForm({ ...form, itemCode: event.target.value })} /></label>
          <label className="field"><span className="field-label">Category</span><select className="field-control" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{['Furniture','Computers','Laboratory Equipment','Sports Equipment','Books','Stationery','Other'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field"><span className="field-label">Quantity</span><input className="field-control" type="number" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: Number(event.target.value) })} /></label>
          <label className="field"><span className="field-label">Unit price</span><input className="field-control" type="number" value={form.unitPrice} onChange={(event) => setForm({ ...form, unitPrice: Number(event.target.value) })} /></label>
          <label className="field"><span className="field-label">Supplier</span><input className="field-control" value={form.supplier} onChange={(event) => setForm({ ...form, supplier: event.target.value })} /></label>
          <label className="field span-2"><span className="field-label">Location</span><input className="field-control" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} /></label>
        </div>
        <div className="form-actions"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save}>Save asset</Button></div>
      </Modal>
      <Modal open={Boolean(adjustTarget)} title="Adjust stock" onClose={() => setAdjustTarget(undefined)}>
        <p style={{ color: 'var(--muted)', fontSize: 12 }}>Use a positive number for stock in or a negative number for stock out.</p>
        <label className="field"><span className="field-label">Quantity change</span><input className="field-control" type="number" value={adjustment} onChange={(event) => setAdjustment(Number(event.target.value))} /></label>
        <div className="form-actions"><Button variant="secondary" onClick={() => setAdjustTarget(undefined)}>Cancel</Button><Button onClick={applyAdjustment}>Apply adjustment</Button></div>
      </Modal>
      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete asset?" description="This removes the asset record. Stock movement history remains available." onCancel={() => setDeleteTarget(undefined)} onConfirm={() => { if (deleteTarget) remove(deleteTarget.id); setDeleteTarget(undefined); showToast('Asset deleted.') }} />
    </>
  )
}
