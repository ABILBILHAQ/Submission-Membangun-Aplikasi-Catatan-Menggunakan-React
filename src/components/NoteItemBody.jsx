import { showFormattedDate } from '../utils';

// Helper for Search Highlighting
const highlightText = (text, query) => {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, index) =>
    regex.test(part) ? <mark key={index}>{part}</mark> : part
  );
};

const NoteItemBody = ({ title, body, createdAt, searchKeyword }) => (
  <div data-testid="note-item-content" className="note-item__content">
    <h3 data-testid="note-item-title" className="note-item__title">
      {highlightText(title, searchKeyword)}
    </h3>

    <p data-testid="note-item-date" className="note-item__date">
      {showFormattedDate(createdAt)}
    </p>
    <p data-testid="note-item-body" className="note-item__body">
      {highlightText(body, searchKeyword)}
    </p>
  </div>
);

export default NoteItemBody;