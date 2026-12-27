import { useState } from "react";
import { Link } from "react-router-dom";

export default function Gallery() {
    const [photos, setPhotos] = useState(() =>
        JSON.parse(localStorage.getItem("galleryPhotos") ?? "[]")
    );
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    function handleDeletePhoto() {
        if (selectedPhoto === null) return;

        const remainingPhotos = photos.filter((photo) => photo !== selectedPhoto);

        localStorage.setItem("galleryPhotos", JSON.stringify(remainingPhotos));
        setPhotos(remainingPhotos);
        setSelectedPhoto(null);
    }

    return (
        <section className="gallery">
            <div className="gallery-actions">
                <Link to="/" className="btn">
                    Back to Home
                </Link>

                <button
                    type="button"
                    className="btn"
                    onClick={handleDeletePhoto}
                    disabled={selectedPhoto === null}
                >
                    Delete Photo
                </button>
            </div>

            {photos.length === 0 && <p>No photos saved yet.</p>}

            <div className="gallery-photos">
                {photos.map((photo, index) => (
                    <button
                        key={photo}
                        type="button"
                        className="gallery-photo"
                        aria-pressed={selectedPhoto === photo}
                        onClick={() => setSelectedPhoto(photo)}
                    >
                        <img src={photo} alt={`Photo booth shot ${index + 1}`} />
                    </button>
                ))}
            </div>
        </section>
    );
}