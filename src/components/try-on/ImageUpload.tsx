"use client";

import { useRef, useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Upload, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
  onUpload: (imageData: string) => void;
}

export function ImageUpload({ onUpload }: ImageUploadProps) {
  const t = useTranslations("tryOn");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      if (file.size > 10 * 1024 * 1024) return; // 10MB limit

      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onUpload(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    },
    [onUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`border-2 border-dashed rounded-2xl p-8 md:p-12 text-center transition-colors cursor-pointer ${
        isDragging
          ? "border-gold bg-gold/5"
          : "border-sage-light hover:border-gold"
      }`}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-cream-dark flex items-center justify-center">
          {isDragging ? (
            <ImageIcon size={28} className="text-gold" />
          ) : (
            <Upload size={28} className="text-sage" />
          )}
        </div>
        <div>
          <p className="font-medium text-forest">{t("uploadFile")}</p>
          <p className="text-sm text-sage mt-1">{t("dragDrop")}</p>
          <p className="text-xs text-sage-light mt-2">
            {t("supportedFormats")}
          </p>
        </div>
      </div>
    </div>
  );
}
