import "./Filters.css";

function Filters({ filter, onFilterChange, types }) {
    return (
        <div className="filters">
            <label htmlFor="spot-type">Filter by type</label>

            <select
                id="spot-type"
                value={filter}
                onChange={(event) => onFilterChange(event.target.value)}
            >
                <option value="">All spots</option>

                {types.map((type) => (
                    <option key={type} value={type}>
                        {type}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Filters;