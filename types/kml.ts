import type { Feature, FeatureCollection, Geometry } from "geojson";

export interface EnrichedFeatureProperties {
  name: string;
  description?: string;
  code?: string;
  [key: string]: unknown;
}

export type EnrichedFeature = Feature<Geometry, EnrichedFeatureProperties> & {
  centroid: [number, number];
};

export type EnrichedFeatureCollection = FeatureCollection<Geometry, EnrichedFeatureProperties> & {
  features: EnrichedFeature[];
};
