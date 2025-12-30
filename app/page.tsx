"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import UploadPanel from "@/components/UploadPanel";
import FeatureList from "@/components/FeatureList";
import FeatureDetails from "@/components/FeatureDetails";
import { parseKml } from "@/lib/kml";
import type { EnrichedFeature } from "@/types/kml";
import type { MapViewProps } from "@/components/MapView";

const MapView = dynamic<MapViewProps>(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 shadow">
      Initializing interactive map…
    </div>
  )
});

type StatusState =
  | { type: "idle" }
  | { type: "loading"; message: string }
  | { type: "error"; message: string }
  | { type: "success"; message: string };

export default function HomePage() {
  const [features, setFeatures] = useState<EnrichedFeature[]>([]);
  const [selected, setSelected] = useState<EnrichedFeature | undefined>(undefined);
  const [status, setStatus] = useState<StatusState>({ type: "idle" });
  const [loadedFile, setLoadedFile] = useState<string | undefined>(undefined);

  const handleFileLoaded = useCallback(async (fileName: string, content: string) => {
    setStatus({ type: "loading", message: "Parsing KML and preparing spatial intelligence…" });
    try {
      const collection = parseKml(content);
      if (!collection.features.length) {
        setFeatures([]);
        setSelected(undefined);
        setStatus({ type: "error", message: "No placemarks found in the supplied KML file." });
        return;
      }
      setFeatures(collection.features);
      setSelected(collection.features[0]);
      setLoadedFile(fileName);
      setStatus({ type: "success", message: `Loaded ${collection.features.length} PSER project features.` });
    } catch (error) {
      setFeatures([]);
      setSelected(undefined);
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Unexpected error while decoding the KML, please try another file."
      });
    }
  }, []);

  const handleReset = useCallback(() => {
    setFeatures([]);
    setSelected(undefined);
    setLoadedFile(undefined);
    setStatus({ type: "idle" });
  }, []);

  const statusBanner = useMemo(() => {
    if (status.type === "idle") return null;
    const base =
      "rounded-md border px-3 py-2 text-xs font-medium tracking-wide uppercase flex items-center gap-2 justify-center";
    if (status.type === "loading") {
      return <div className={`${base} border-amber-200 bg-amber-50 text-amber-700`}>{status.message}</div>;
    }
    if (status.type === "error") {
      return <div className={`${base} border-red-200 bg-red-50 text-red-700`}>{status.message}</div>;
    }
    if (status.type === "success") {
      return <div className={`${base} border-emerald-200 bg-emerald-50 text-emerald-700`}>{status.message}</div>;
    }
    return null;
  }, [status]);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 text-slate-900 shadow">
        <h1 className="text-3xl font-bold">PSER Intelligence Agent</h1>
        <p className="text-sm text-slate-600">
          Upload any PSER KML map to translate coded placemarks into human-readable project intelligence. Click a map
          feature to reveal its decoded metadata, location, and AI-curated highlights.
        </p>
        {statusBanner}
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(320px,420px)_1fr]">
        <div className="space-y-4">
          <UploadPanel onFileLoaded={handleFileLoaded} onReset={handleReset} />
          <FeatureList
            features={features}
            selectedId={selected?.id as string | undefined}
            onSelect={setSelected}
            fileName={loadedFile}
          />
        </div>

        <div className="space-y-4">
          <MapView
            features={features}
            selectedId={selected?.id as string | undefined}
            onSelect={(feature) => setSelected(feature)}
          />
          <FeatureDetails feature={selected} />
        </div>
      </section>
    </main>
  );
}
