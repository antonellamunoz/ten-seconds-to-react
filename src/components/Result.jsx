import { Link } from "react-router-dom";

export default function Result({ photoTaken, handleTryAgain }) {
    function handleSavePhoto() {
        try {
            const photos = JSON.parse(localStorage.getItem("galleryPhotos") ?? "[]");

            if (photos.includes(photoTaken)) {
                alert("This photo is already in your gallery.");
                return;
            }

            localStorage.setItem("galleryPhotos", JSON.stringify([photoTaken, ...photos]));
            alert("Photo saved to gallery.");
        } catch (error) {
            console.error("Could not save photo:", error);
            alert("Could not save the photo. The gallery storage may be full.");
        }
    }

    return (
        <div className="result-screen">
            <div className="camera-frame result-frame">
                <img src={photoTaken} alt="Photo booth picture" />
            </div>

            <div className="result-actions">
                <button type="button" onClick={handleTryAgain} className="btn">
                    Try Again
                </button>

                <button type="button" onClick={handleSavePhoto} className="btn">
                    Save to Gallery
                </button>

                <Link to="/gallery" className="btn">
                    View Gallery
                </Link>
            </div>
        </div>
    );
}