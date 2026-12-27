import photoBooth from "../assets/photo-booth.png";
import { Link } from "react-router-dom";

export default function Welcome({ handleClick }) {
    return (
        <div className="welcome-container">
            <h1>Ten Seconds to React!</h1>
            <p>Say “cheese” to start. You have ten seconds to react.</p>

            <img
                src={photoBooth}
                className="welcome-img"
                alt="Retro photo booth"
            />

            <div className="btn-container">
                <button type="button" className="btn" onClick={handleClick}>
                    Open Photo Booth
                </button>

                <Link to="/gallery" className="btn">
                    View Gallery
                </Link>
            </div>
        </div>
    );
}