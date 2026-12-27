import { useState, useRef, useEffect } from "react";
import {
    SmartSpectraSDK,
    ValidationCode,
    breathingMetrics,
    faceMetrics,
} from "@smartspectra/node-sdk/renderer";
import Countdown from "./Countdown.jsx";

const requestedMetrics = [...breathingMetrics, ...faceMetrics];

const VALIDATION_NAMES = Object.fromEntries(
    Object.entries(ValidationCode).map(([key, value]) => [
        value,
        key.replace(/^k/, ""),
    ]),
);

const prompts = [
    "Count to three and strike a completely different emotion.",
    "Look like you just spotted your ex.",
    "Pose like you saw a ghost standing right behind the photographer.",
];

export default function Ready({ setPhotoTaken }) {
    const [cameraStatus, setCameraStatus] = useState(null);
    const [randomPrompt, setRandomPrompt] = useState(null);
    const [secondsLeft, setSecondsLeft] = useState(null);
    const [cameraEnabled, setCameraEnabled] = useState(false);
    const [cameraBusy, setCameraBusy] = useState(false);

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const sdkRef = useRef(null);

    const isOk = cameraStatus === "Ok";
    const isChestNotVisible = cameraStatus === "ChestNotVisible";
    const isFaceTooHigh = cameraStatus === "FaceTooHigh";
    const isFaceTooLow = cameraStatus === "FaceTooLow";
    const isNoFaceFound = cameraStatus === "NoFaceFound";
    const isExcessiveMotion = cameraStatus === "ExcessiveMotion";

    async function handleTestCamera() {
        const sdk = new SmartSpectraSDK({
            apiKey: import.meta.env.VITE_SMARTSPECTRA_API_KEY,
            requestedMetrics,
        });

        sdk.on("validationStatus", (code) => {
            const status = VALIDATION_NAMES[code];
            console.log("Live camera status:", code, status);
            setCameraStatus(status);
        });

        sdk.on("error", (code, message, retryable) => {
            console.error("SmartSpectra error:", code, message, { retryable });
        });

        sdk.on("streamAvailable", (stream) => {
            const video = videoRef.current;
            if (!video) return;

            video.srcObject = stream;
            video.play().catch((error) => {
                console.error("Preview could not play:", error);
            });
        });

        await sdk.start();
        sdkRef.current = sdk;
        setCameraEnabled(true);
    }

    async function handleCameraToggle() {
        setCameraBusy(true);

        try {
            if (cameraEnabled) {
                await sdkRef.current.stop();
                sdkRef.current = null;

                if (videoRef.current) {
                    videoRef.current.srcObject = null;
                }

                setCameraStatus(null);
                setCameraEnabled(false);
            } else {
                await handleTestCamera();
            }
        } catch (error) {
            console.error("Could not change camera state:", error);
        } finally {
            setCameraBusy(false);
        }
    }

    function handleStartRound() {
        const randomIndex = Math.floor(Math.random() * prompts.length);
        setRandomPrompt(prompts[randomIndex]);
        setSecondsLeft(10);
    }

    function takePhoto() {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const context = canvas.getContext("2d");
        context.drawImage(video, 0, 0);
        setPhotoTaken(canvas.toDataURL());
    }

    useEffect(() => {
        function handleShortcut(event) {
            const isRoundShortcut =
                event.metaKey && event.shiftKey && event.key.toLowerCase() === "y";

            if (!isRoundShortcut) return;

            event.preventDefault();

            if (
                event.repeat ||
                cameraBusy ||
                !cameraEnabled ||
                secondsLeft !== null ||
                !videoRef.current?.videoWidth
            ) {
                return;
            }

            handleStartRound();
        }

        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, [cameraBusy, cameraEnabled, secondsLeft, handleStartRound]);

    useEffect(() => {
        if (secondsLeft === 0) {
            takePhoto();
            return;
        }

        if (secondsLeft === null || secondsLeft <= 0) return;

        const timeout = setTimeout(() => {
            setSecondsLeft(secondsLeft - 1);
        }, 1000);

        return () => clearTimeout(timeout);
    }, [secondsLeft]);

    return (
        <>
            <div className="ready-screen">
                <h2>
                    {isOk
                        ? "Say cheese when you are ready!"
                        : isChestNotVisible
                            ? "Move back a little!"
                            : isFaceTooHigh
                                ? "Move down a little!"
                                : isFaceTooLow
                                    ? "Move up a little!"
                                    : isNoFaceFound
                                        ? "Move your face into the frame."
                                        : isExcessiveMotion
                                            ? "Hold still for a moment."
                                            : "Get into position!"}
                </h2>

                {!cameraEnabled && (
                    <p id="camera-notice">
                        The camera is used for a live preview and positioning guidance.
                        After the countdown, you can choose whether to save your photo
                        to the gallery.
                    </p>
                )}

                <button
                    type="button"
                    className="btn"
                    aria-describedby={cameraEnabled ? undefined : "camera-notice"}
                    onClick={handleCameraToggle}
                    disabled={cameraBusy || secondsLeft !== null}
                >
                    {cameraEnabled ? "Disable Camera" : "Enable Camera"}
                </button>

                <Countdown randomPrompt={randomPrompt} />

                {secondsLeft > 0 && (
                    <span className="countdown-number">{secondsLeft}</span>
                )}
            </div>

            <div className="camera-frame">
                <video ref={videoRef} />
            </div>

            <canvas ref={canvasRef} />
        </>
    );
}