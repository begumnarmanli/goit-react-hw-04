import { toast } from "react-hot-toast";
import { useState } from "react";
import style from "./SearchBar.module.css";

const SearchBar = ({ onSubmit }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      toast.error("Please enter a search term");
      return;
    }

    onSubmit(query);
    setQuery("");
  };

  return (
    <header className={style.searchBar}>
      <form onSubmit={handleSubmit} className={style.searchForm}>
        <input
          className={style.searchInput}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className={style.searchButton}>
          Search
        </button>
      </form>
    </header>
  );
};

export default SearchBar;
