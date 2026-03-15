"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Camera, SwitchCamera, X } from "lucide-react";

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
  onClose: () => void;
}

export function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const t = useTranslations("tryOn");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setStream(newStream);
      setError(null);
    } catch {
      setError(t("cameraError"));
    }
  }, [facingMode, stream, t]);

  useEffect(() => {
    startCamera();
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facingMode]);

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(video, 0, 0);
    const imageData = canvas.toDataURL("image/jpeg", 0.9);
    stream?.getTracks().forEach((track) => track.stop());
    onCapture(imageData);
  };

  const switchCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button onClick={onClose} className="btn-outline">
          {t("retake")}
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="relative aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden bg-black">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{ transform: facingMode === "user" ? "scaleX(-1)" : "none" }}
        />
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        <button
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-slate hover:bg-white transition-colors shadow-md"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <button
          onClick={capture}
          className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-slate hover:bg-gold-light transition-colors shadow-lg"
          aria-label={t("capture")}
        >
          <Camera size={28} />
        </button>

        <button
          onClick={switchCamera}
          className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-slate hover:bg-white transition-colors shadow-md"
          aria-label={t("switchCamera")}
        >
          <SwitchCamera size={20} />
        </button>
      </div>
    </div>
  );
}
