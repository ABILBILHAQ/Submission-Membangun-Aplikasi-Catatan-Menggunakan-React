const UpdateButton = ({ id, onToggle, children }) => (
  <button
    data-testid="note-item-archive-button"
    className="note-item__archive-button"
    onClick={() => onToggle(id)}
  >
    {children}
  </button>
);

export default UpdateButton;