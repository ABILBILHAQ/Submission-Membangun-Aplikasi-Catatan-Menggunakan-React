import SearchButton from './SearchButton';

const Navbar = ({ onSearch, search }) => (
  <nav data-testid="note-app-header" className="note-app__header">
    <h1>Catatan Pribadi By Bilhaq</h1>

    <SearchButton
      onSearch={onSearch}
      search={search}
    />
  </nav>
);

export default Navbar;