"use client";

import type { EnrichedFeature } from "@/types/kml";
import clsx from "clsx";

interface FeatureListProps {
  features: EnrichedFeature[];
  selectedId?: string;
  onSelect: (feature: EnrichedFeature) => void;
  fileName?: string;
}

export default function FeatureList({ features, selectedId, onSelect, fileName }: FeatureListProps) {
  if (features.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500 shadow">
        Upload a KML file to view PSER project features. The agent will decode project codes and map them instantly.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow">
      <header className="border-b border-slate-200 px-5 py-4">
        <p className="text-xs uppercase tracking-wide text-slate-400">Loaded data</p>
        <h3 className="text-base font-semibold text-slate-900">{fileName ?? "PSER Features"}</h3>
        <p className="text-xs text-slate-500">{features.length} map entities parsed</p>
      </header>
      <ul className="max-h-[320px] divide-y divide-slate-100 overflow-y-auto">
        {features.map((feature) => (
          <li
            key={feature.id ?? feature.properties.code ?? feature.properties.name}
            className={clsx(
              "cursor-pointer px-5 py-4 transition hover:bg-slate-50",
              selectedId === feature.id && "bg-brand/10 text-brand-dark"
            )}
            onClick={() => onSelect(feature)}
          >
            <p className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-900">
              <span className="truncate">{feature.properties.name}</span>
              {feature.properties.code && (
                <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand-dark">
                  {feature.properties.code}
                </span>
              )}
            </p>
            <p className="mt-1 text-xs text-slate-500" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {feature.properties.description ?? "No description"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
