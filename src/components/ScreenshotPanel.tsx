import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Trash2, Upload } from 'lucide-react';

interface ScreenshotPanelProps {
  previewUrl: string | null;
  fileName: string | null;
  onSelectFile: (file: File | null) => void;
}

export function ScreenshotPanel({
  previewUrl,
  fileName,
  onSelectFile,
}: ScreenshotPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    onSelectFile(file);
  };

  return (
    <section className="rounded-2xl border border-[#212d45] bg-[#0d1320] p-6 sm:p-7">
      <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#1c263b] pb-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-[#f0f4fc]">
          03. Upload device screenshot
        </h2>
        <span className="text-xs text-[#7d8da8] whitespace-nowrap shrink-0">
          Optional
        </span>
      </div>

      <input
        ref={inputRef}
        id="screenshot-input"
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-8 text-center transition-colors ${
            dragging
              ? 'border-[#3de4d2] bg-[#3de4d2]/5'
              : 'border-[#2a3854] bg-[#080d18]'
          }`}
        >
          <Upload className="mb-3 h-5 w-5 text-[#7d8da8]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#d7e1f4]">
            Drop a device info screenshot here
          </p>
          <p className="mt-1 text-xs text-[#7d8da8]">
            PNG, JPG, or WebP stored locally in this tab
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-4 h-10 rounded-lg border border-[#324364] bg-[#141e33] px-4 text-xs font-semibold text-[#edf2fc] transition-colors hover:border-[#3de4d2]/60 hover:text-[#3de4d2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Choose image
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl bg-[#080d18]">
            <img
              src={previewUrl}
              alt="Uploaded device screenshot preview"
              referrerPolicy="no-referrer"
              className="mx-auto max-h-64 w-auto object-contain"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 text-xs text-[#9aa9c4]">
              <ImageIcon className="h-4 w-4 shrink-0 text-[#3de4d2]" aria-hidden="true" />
              <span className="truncate">{fileName ?? 'Screenshot preview'}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="h-9 rounded-lg border border-[#324364] bg-[#141e33] px-3 text-xs font-medium text-[#edf2fc] transition-colors hover:border-[#4c648f] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => {
                  if (inputRef.current) inputRef.current.value = '';
                  onSelectFile(null);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#4a2b36] bg-[#24151c] px-3 text-xs font-medium text-[#f2a8b8] transition-colors hover:bg-[#311c25] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-[#7d8da8]">
        This version previews your screenshot locally for reference. Automatic
        OCR reading is not enabled.
      </p>
    </section>
  );
}
