import Modal from "./Modal";

export default function ConfirmDialog({ open, title, description, onCancel, onConfirm, confirmLabel = "Delete" }) {
  return (
    <Modal open={open} title={title} description={description} onClose={onCancel}>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="btn btn-ghost">
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="btn border-destructive bg-destructive text-background"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
