const DeleteButton = ({ id, onDelete }) => (
  <button
    data-testid="note-item-delete-button"
    className="note-item__delete-button"
    onClick={() => onDelete(id)}
  >
    Delete
  </button>
);

export default DeleteButton;