import SpotCard from "../SpotCard/SpotCard";
import "./Favorites.css";

function Favorites({ favorites, onToggleFavorite }) {
    return (
        <section className="favorites">

            <h2 className="favorites-title">Your favorite spots</h2>

            {favorites.length === 0 ? (
                <p>You haven't saved any spots yet.</p>
            ) : (
                <div className="spot-grid">

                    {favorites.map((spot) => (
                        <SpotCard
                            key={spot._id}
                            spot={spot}
                            isFavorite={true}
                            onToggleFavorite={onToggleFavorite}
                        />
                    ))}

                </div>
            )}

        </section>
    );
}

export default Favorites;