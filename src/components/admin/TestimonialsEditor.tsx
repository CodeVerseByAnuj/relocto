"use client";

import { useState, useTransition } from "react";
import { ImageField } from "@/components/admin/ImageField";
import { VideoField } from "@/components/admin/VideoField";
import { Area, RowList, Text, field, labelCls } from "@/components/admin/fields";
import { saveTestimonialsAction } from "@/app/admin/actions";

export interface TestimonialRow {
  quote: string;
  author: string;
  role: string;
  rating: number;
  imageUrl: string;
  videoUrl: string;
  published: boolean;
}

const BLANK: TestimonialRow = {
  quote: "",
  author: "",
  role: "",
  rating: 5,
  imageUrl: "",
  videoUrl: "",
  published: true,
};

export function TestimonialsEditor({ initial }: { initial: TestimonialRow[] }) {
  const [rows, setRows] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const dirty = rows !== saved;

  function save() {
    setError(null);
    startTransition(async () => {
      const result = await saveTestimonialsAction({ testimonials: rows });
      if (result.ok) setSaved(rows);
      else setError(result.error);
    });
  }

  return (
    <div className="space-y-4">
      <RowList
        items={rows}
        onChange={setRows}
        itemLabel="Review"
        blank={BLANK}
      >
        {(row, update) => (
          <>
            <Area
              label="Review"
              value={row.quote}
              onChange={(quote) => update({ quote })}
              rows={3}
            />
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <Text
                label="Customer name"
                value={row.author}
                onChange={(author) => update({ author })}
              />
              <Text
                label="Move / location"
                value={row.role}
                placeholder="e.g. Home Relocation, Mumbai to Delhi"
                onChange={(role) => update({ role })}
              />
              <div>
                <label className={labelCls}>Rating</label>
                <select
                  value={row.rating}
                  onChange={(e) => update({ rating: Number(e.target.value) })}
                  className={field}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {"★".repeat(n)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <ImageField
                label="Customer photo (optional)"
                value={row.imageUrl}
                onChange={(imageUrl) => update({ imageUrl })}
                hint="Shown next to the name and as the video cover."
              />
              <VideoField
                label="Video (optional)"
                value={row.videoUrl}
                onChange={(videoUrl) => update({ videoUrl })}
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={row.published}
                onChange={(e) => update({ published: e.target.checked })}
              />
              Show on the website
            </label>
          </>
        )}
      </RowList>

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <div className="sticky bottom-0 -mx-1 bg-slate-50/90 px-1 py-3 backdrop-blur">
        <button
          type="button"
          onClick={save}
          disabled={pending || !dirty}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {pending ? "Saving…" : dirty ? "Save reviews" : "Saved"}
        </button>
      </div>
    </div>
  );
}
