"use client";
import { useEffect, useRef, useState } from "react";

export default function Detector() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream)
          .getTracks()
          .forEach((t) => t.stop());
      }
    };
  }, []);

  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setStreaming(true);
      }
    } catch (e: any) {
      setError(e?.message || "Tidak dapat mengakses kamera");
    }
  };

  const stop = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream)
        .getTracks()
        .forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setStreaming(false);
    setPrediction(null);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10">
        Deteksi SIBI Real-Time
      </h1>
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="mb-6 py-6 bg-gray-50 rounded-md text-center text-sm text-gray-600 font-medium min-h-[72px] flex flex-col justify-center">
          <span className="text-gray-500 mb-1">Prediksi Huruf/Kata:</span>
            <span className="text-xl tracking-wider font-semibold text-blue-600">
              {prediction || (
                <span className="inline-flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse [animation-delay:300ms]" />
                </span>
              )}
            </span>
        </div>
        <div className="aspect-video w-full bg-[#0D1321] rounded-md flex items-center justify-center overflow-hidden mb-6 relative">
          {!streaming && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-gray-400 text-sm px-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10 mb-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5M4.5 9h15.75a2.25 2.25 0 012.25 2.25v6.75A2.25 2.25 0 0120.25 20.25H3.75A2.25 2.25 0 011.5 18V11.25A2.25 2.25 0 013.75 9H4.5z"
                />
              </svg>
              Kamera tidak aktif
              <span className="mt-1">
                Klik "Mulai Deteksi" untuk mengaktifkan kamera.
              </span>
            </div>
          )}
          <video
            ref={videoRef}
            className={`w-full h-full object-cover ${
              !streaming ? "opacity-0" : "opacity-100"
            }`}
            muted
            playsInline
          />
        </div>
        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
        <div className="flex flex-col sm:flex-row gap-4">
          {!streaming ? (
            <button
              onClick={start}
              className="flex-1 inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow hover:bg-blue-700"
            >
              Mulai Deteksi
            </button>
          ) : (
            <button
              onClick={stop}
              className="flex-1 inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Hentikan Deteksi
            </button>
          )}
          <button
            disabled
            className="flex-1 inline-flex items-center justify-center rounded-md bg-gray-200 px-6 py-3 text-sm font-medium text-gray-500 cursor-not-allowed"
          >
            Simpan (Coming Soon)
          </button>
        </div>
      </div>
    </section>
  );
}