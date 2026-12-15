import SpotCard from "../SpotCard/SpotCard";
import "./Spotlist.css";

function SpotList({ spots, favorites, onToggleFavorite }) {
    return (
        <section className="spot-list">

            <h2 className="spot-list-title">Explore spots</h2>

            {spots.length === 0 ? (
                <p>No spots found.</p>
            ) : (
                <div className="spot-grid">

                    {spots.map((spot) => (
                        <SpotCard
                            key={spot._id}
                            spot={spot}
                            isFavorite={favorites.some(
                                (favorite) => favorite._id === spot._id
                            )}
                            onToggleFavorite={onToggleFavorite}
                        />
                    ))}

                </div>
            )}

        </section>
    );
}

export default SpotList;