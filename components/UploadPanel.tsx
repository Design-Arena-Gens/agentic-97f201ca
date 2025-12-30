"use client";

import { useRef, useState } from "react";

interface UploadPanelProps {
  onFileLoaded: (fileName: string, content: string) => void;
  onReset: () => void;
}

export default function UploadPanel({ onFileLoaded, onReset }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const content = await file.text();
    onFileLoaded(file.name, content);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Upload PSER KML</h2>
        <button
          type="button"
          onClick={() => {
            onReset();
            if (inputRef.current) {
              inputRef.current.value = "";
            }
          }}
          className="rounded-md border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          Reset
        </button>
      </div>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          handleFiles(event.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition ${
          dragging ? "border-brand bg-brand/10 text-brand-dark" : "border-slate-200 text-slate-500 hover:border-brand"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".kml"
          className="hidden"
          onChange={(event) => handleFiles(event.target.files)}
        />
        <span className="text-sm font-medium uppercase tracking-wide">Drop KML here or click to browse</span>
        <span className="mt-2 text-xs text-slate-400">The agent will ingest project codes and locations automatically.</span>
      </label>
    </div>
  );
}
