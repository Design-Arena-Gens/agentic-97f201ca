"use client";

import { generateInsight } from "@/lib/insights";
import type { EnrichedFeature } from "@/types/kml";
import clsx from "clsx";

interface FeatureDetailsProps {
  feature?: EnrichedFeature;
}

export default function FeatureDetails({ feature }: FeatureDetailsProps) {
  if (!feature) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow">
        Select a feature on the map to view decoded project information.
      </div>
    );
  }

  const insight = generateInsight(feature);

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-slate-400">AI Agent Translation</p>
        <h2 className="text-xl font-semibold text-slate-900">{feature.properties.name}</h2>
        {feature.properties.code && (
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-dark">
            <span className="h-2 w-2 rounded-full bg-brand-dark" />
            Code {feature.properties.code}
          </span>
        )}
      </header>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">Agent Summary</h3>
        <p className="text-sm text-slate-600">{insight.summary}</p>
      </section>

      {insight.codeInterpretation && (
        <section className="space-y-2 rounded-xl bg-slate-50 p-4">
          <h3 className="text-sm font-semibold text-slate-900">Code Interpretation</h3>
          <p className="text-sm text-slate-600">{insight.codeInterpretation}</p>
        </section>
      )}

      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Project Details</h3>
        <dl className="grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-slate-500">Latitude</dt>
            <dd>{feature.centroid[0].toFixed(6)}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-500">Longitude</dt>
            <dd>{feature.centroid[1].toFixed(6)}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-500">Geometry</dt>
            <dd className="capitalize">{feature.geometry.type}</dd>
          </div>
        </dl>
        {feature.properties.description && (
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-600">
            <p className="font-semibold text-slate-500">Source Description</p>
            <p className="mt-1 whitespace-pre-wrap text-slate-600">{feature.properties.description}</p>
          </div>
        )}
      </section>

      {insight.keyFacts.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-900">Key Facts</h3>
          <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600">
            {insight.keyFacts.map((fact) => (
              <li key={fact.key} className={clsx("leading-relaxed")}>
                <span className="font-semibold text-slate-500">{fact.label}:</span> {fact.value}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
