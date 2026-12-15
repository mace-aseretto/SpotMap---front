import "./SearchBar.css";

function SearchBar({ search, onSearchChange }) {
    return (
        <div className="search-bar">
            <input
                type="search"
                placeholder="Search for a skate spot..."
                aria-label="Search for a skate spot"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />
        </div>
    );
}

export default SearchBar;