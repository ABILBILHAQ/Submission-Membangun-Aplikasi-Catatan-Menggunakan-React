import NoteItem from './NoteItem';

const NoteList = ({ notes, onDelete, onToggle, listTestId, searchKeyword }) => {
  // Grouping logic based on month-year
  const groupedNotes = notes.reduce((acc, note) => {
    const date = new Date(note.createdAt);
    const groupKey = `${date.toLocaleString('id-ID', { month: 'long' })}-${date.getFullYear()}`;
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(note);
    return acc;
  }, {});

  return (
    <div data-testid={listTestId} className="notes-list">
      {notes.length !== 0 ? (
        Object.entries(groupedNotes).map(([groupKey, groupNotes]) => (
          <section key={groupKey} data-testid={`${groupKey.replace(/\s+/g, '-').toLowerCase()}-group`} className="notes-group">
            <h3>{groupKey}</h3>
            <span data-testid={`${groupKey.replace(/\s+/g, '-').toLowerCase()}-group-count`}>
              {groupNotes.length} catatan
            </span>
            <div className="notes-list__items">
              {groupNotes.map((note) => (
                <NoteItem
                  key={note.id}
                  id={note.id}
                  onDelete={onDelete}
                  onToggle={onToggle}
                  archived={note.archived}
                  searchKeyword={searchKeyword}
                  {...note}
                />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div data-testid={`${listTestId}-empty`} className="notes-list__empty-message">
          <p>Tidak ada catatan</p>
        </div>
      )}
    </div>
  );
};

export default NoteList;