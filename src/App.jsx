import Header from "./componentes/Header/Header";
import Footer from "./componentes/Footer/Footer"
import "./App.css";
import { useState } from "react";
import SearchBar from "./componentes/SearchBar/SearchBar";
import Filters from "./componentes/Filters/Filters";

function App() {

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [spots, setSpots] = useState([]);

    const types = [...new Set(spots.map((spot) => spot.type))];

    return (
        <>
            <Header />

            <SearchBar
                search={search}
                onSearchChange={setSearch}
            />

            <Filters
                filter={filter}
                onFilterChange={setFilter}
                types={types}
            />

            <Footer />
        </>
    );
}

export default App;

