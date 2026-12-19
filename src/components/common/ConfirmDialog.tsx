import { Modal } from './Modal'
import { Button } from './Button'

export function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', onConfirm, onCancel }: {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <Modal open={open} title={title} description={description} onClose={onCancel}>
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  )
}
