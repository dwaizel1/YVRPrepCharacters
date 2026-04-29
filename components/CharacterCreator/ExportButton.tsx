"use client";

import { useState } from "react";
import { toPng } from "html-to-image";
import type { RefObject } from "react";

type Props = {
  previewRef: RefObject<HTMLDivElement | null>;
};

export default function ExportButton({ previewRef }: Props) {
  const [status, setStatus] = useState<"idle" | "exporting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleExport() {
    const node = previewRef.current;
    if (!node) return;

    setStatus("exporting");
    setErrorMessage(null);

    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.download = "character.png";
      link.href = dataUrl;
      link.click();
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Export failed");
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleExport}
        disabled={status === "exporting"}
        className="inline-flex w-full items-center justify-center rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
      >
        {status === "exporting" ? "Exporting..." : "Export PNG"}
      </button>
      {status === "error" && (
        <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {errorMessage ?? "Export failed"}
        </div>
      )}
    </div>
  );
}

