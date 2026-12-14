const API_URL = "http://localhost:3000/api/spots";

export async function getSpots() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Error fetching spots");
    }

    const result = await response.json();

    return result.data;
}