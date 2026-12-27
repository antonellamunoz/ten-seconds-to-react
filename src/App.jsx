import "./App.css";
import Main from "./components/Main.jsx";
import { BrowserRouter } from "react-router-dom";

export default function App() {
    return (
        <BrowserRouter>
            <Main />
        </BrowserRouter>
    );
}

