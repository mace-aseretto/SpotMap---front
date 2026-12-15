    import { useState, useEffect } from "react";


import { getSpots } from "./services/spotServices";
import Header from "./componentes/Header/Header";
import SearchBar from "./componentes/SearchBar/SearchBar";
import Filters from "./componentes/Filters/Filters";
import SpotList from "./componentes/SpotList/SpotList";
import Favorites from "./componentes/Favorites/Favorites";
import Footer from "./componentes/Footer/Footer";

import "./App.css";

function App() {

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [spots, setSpots] = useState([]);

    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem("favorites");

        return savedFavorites ? JSON.parse(savedFavorites) : [];
    });

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const types = [...new Set(spots.map((spot) => spot.category))];

const filteredSpots = spots.filter((spot) => {
    const matchesSearch = spot.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = filter === "" || spot.category === filter;

    return matchesSearch && matchesCategory;
});
useEffect(() => {
    async function loadSpots() {
        try {
            const data = await getSpots();
            setSpots(data);
        } catch (error) {
            console.error("Error loading spots:", error);
        }
    }

    loadSpots();
}, []);


    function toggleFavorite(spot) {
        setFavorites((previousFavorites) => {
            const exists = previousFavorites.some(
                (favorite) => favorite._id === spot._id
            );

            if (exists) {
                return previousFavorites.filter(
                    (favorite) => favorite._id !== spot._id
                );
            }

            return [...previousFavorites, spot];
        });
    }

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

            <SpotList
                spots={filteredSpots}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
            />

            <Favorites
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
            />

            <Footer />
        </>
    );
}

export default App;