import "./SpotCard.css";

function SpotCard({ spot, isFavorite, onToggleFavorite }) {
    return (
        <article className="spot-card">

            <div className="spot-image">

                {spot.image ? (
                    <img src={spot.image} alt={spot.name} />
                ) : (
                    <span>No image available</span>
                )}

                <button
                    className="favorite-button"
                    onClick={() => onToggleFavorite(spot)}
                    aria-pressed={isFavorite}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                    {isFavorite ? "♥" : "♡"}
                </button>

            </div>

            <div className="spot-info">
                <h2>{spot.name}</h2>
                <span>{spot.category}</span>
                <p>{spot.description}</p>
            </div>

        </article>
    );
}

export default SpotCard;