import "./SearchBar.css";

function SearchBar({ search, setSearch, handleSearch }) {
  return (
    <div className="SearchBar">
      <input
        className="SearchBar-input"
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        name="search"
        className="SearchBar-button"
        onClick={() => handleSearch()}
      >
        <img
          src="/search.svg"
          alt="Search"
          width="24"
          height="24"
          className="lucide lucide-search"
        />
      </button>
    </div>
  );
}

export default SearchBar;
