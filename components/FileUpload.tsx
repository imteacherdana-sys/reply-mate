"use client";
import { useCallback, useRef, useState } from "react";

interface Props {
  onFile: (file: File) => void;
  disabled?: boolean;
}

export function FileUpload({ onFile, disabled }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const file = files[0];
      if (!file.name.match(/\.(xlsx|xls)$/i)) {
        alert("엑셀(.xlsx) 파일만 업로드 가능합니다.");
        return;
      }
      onFile(file);
    },
    [onFile],
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        if (disabled) return;
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => !disabled && inputRef.current?.click()}
      className={[
        "border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition",
        drag ? "border-violet-500 bg-violet-50" : "border-violet-200 bg-white hover:border-violet-400",
        disabled ? "opacity-50 cursor-not-allowed" : "",
      ].join(" ")}
    >
      <div className="text-5xl mb-3">📊</div>
      <div className="font-semibold text-slate-900">
        리뷰 엑셀 파일을 드래그하거나 클릭해서 올려주세요
      </div>
      <div className="text-sm text-slate-500 mt-1">
        ESM Plus·스마트스토어 엑셀 자동 인식 · .xlsx 형식
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
