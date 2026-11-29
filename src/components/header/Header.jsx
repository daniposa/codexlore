import Logo from "./Logo";
import User from "./User";
import SearchBar from "./SearchBar";
import "./Header.css";

function Header({ search, setSearch, handleSearch }) {
  return (
    <header className="Header">
      <Logo />
      <SearchBar
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />
      <User />
    </header>
  );
}

export default Header;
