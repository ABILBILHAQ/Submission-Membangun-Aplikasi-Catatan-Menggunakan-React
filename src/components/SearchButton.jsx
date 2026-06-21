const SearchButton = ({ onSearch, search }) => (
  <div data-testid="note-search" className="note-search-container">
    <input
      data-testid="note-search-input"
      type="text"
      className="note-search"
      placeholder="Cari Catatan..."
      value={search}
      onChange={onSearch}
    />
  </div>
);

export default SearchButton;