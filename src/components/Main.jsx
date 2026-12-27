import Home from "./Home.jsx";
import Gallery from "./Gallery.jsx";
import { Routes, Route } from "react-router-dom";

export default function Main() {
    return (
        <main>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery />} />
            </Routes>
        </main>
    );
}