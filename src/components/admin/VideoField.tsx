"use client";

import { useRef, useState } from "react";
import { Film, Loader2, X } from "lucide-react";
import {
  ALLOWED_VIDEO_ACCEPT,
  MAX_VIDEO_BYTES,
  isAllowedVideoType,
  isMediaUrl,
  youTubeId,
} from "@/lib/media";
import { field, labelCls } from "@/components/admin/fields";

interface VideoFieldProps {
  label: string;
  /** "" (none), an uploaded /api/media/<id>, or a YouTube link. */
  value: string;
  onChange: (value: string) => void;
}

/** Upload a short video file, or paste a YouTube link instead. */
export function VideoField({ label, value, onChange }: VideoFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploaded = isMediaUrl(value);
  const ytId = uploaded ? null : youTubeId(value);
  const maxMb = MAX_VIDEO_BYTES / (1024 * 1024);

  async function upload(file: File) {
    setError(null);
    if (!isAllowedVideoType(file.type)) {
      setError("Please choose an MP4 or WebM video.");
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      setError(
        `Video is too large (max ${maxMb} MB). Upload it to YouTube and paste the link instead.`
      );
      return;
    }

    const body = new FormData();
    body.append("file", file);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/media", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? "Upload failed.");
        return;
      }
      onChange(json.url as string);
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <span className={labelCls}>{label}</span>

      {uploaded ? (
        <video
          src={value}
          controls
          preload="metadata"
          className="mb-2 aspect-video w-full max-w-sm rounded-lg bg-black"
        />
      ) : ytId ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`}
          alt="YouTube video preview"
          className="mb-2 aspect-video w-full max-w-sm rounded-lg object-cover"
        />
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_VIDEO_ACCEPT}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void upload(file);
        }}
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
        >
          {busy ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Film className="size-3.5" />
          )}
          {busy ? "Uploading…" : uploaded ? "Replace video" : "Upload video"}
        </button>
        {value ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              onChange("");
              setError(null);
            }}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
          >
            <X className="size-3.5" /> Remove
          </button>
        ) : null}
      </div>

      {!uploaded ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value.trim())}
          placeholder="…or paste a YouTube link"
          className={`${field} mt-2`}
        />
      ) : null}

      <p className="mt-1.5 text-xs text-slate-500">
        {error ? (
          <span className="font-medium text-red-600">{error}</span>
        ) : value && !uploaded && !ytId ? (
          <span className="font-medium text-red-600">
            This isn&apos;t a YouTube video link.
          </span>
        ) : (
          `MP4 or WebM up to ${maxMb} MB, or a YouTube link for longer videos.`
        )}
      </p>
    </div>
  );
}
