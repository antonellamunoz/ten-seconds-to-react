import Welcome from "./Welcome.jsx";
import Ready from "./Ready.jsx";
import Result from "./Result.jsx";
import { useState } from "react";

export default function Home() {
    const [isReady, setIsReady] = useState(false);
    const [photoTaken, setPhotoTaken] = useState(null);

    function handleClick() {
        setIsReady(true);
    }

    function handleTryAgain() {
        console.log("Try Again clicked");
        setPhotoTaken(null);
    }

    if (photoTaken) {
        return (
            <Result
                photoTaken={photoTaken}
                handleTryAgain={handleTryAgain}
            />
        );
    }

    return (
        <>
            {isReady ? (
                <Ready setPhotoTaken={setPhotoTaken} />
            ) : (
                <Welcome handleClick={handleClick} />
            )}
        </>
    );
}