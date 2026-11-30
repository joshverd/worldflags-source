/**
 * Types for flags.json.
 *
 * The const arrays are exported too, so a UI can loop over them
 * (e.g. to render region filter buttons) without repeating the values.
 */

/** Where a flag's code comes from. */
export const FLAG_TYPES = [
  /** An ISO 3166-1 alpha-2 code. All 249 are present. */
  "country",
  /** An ISO 3166-2 subdivision code, e.g. GB-SCT, ES-CT. */
  "subdivision",
  /** A code ISO formally reserves, e.g. IC (Canary Islands), DG, CP. */
  "reserved",
  /** A code from ISO's user-assigned X-range, e.g. XK (Kosovo). */
  "user-assigned",
  /** An international organisation, e.g. EU, UN, EAC. */
  "organization",
  /** A stand-in image, e.g. XX for an unknown flag. */
  "placeholder",
] as const;

export type FlagType = (typeof FLAG_TYPES)[number];

/** UN M49 continents. */
export const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"] as const;

export type Region = (typeof REGIONS)[number];

export interface Flag {
  /** Short display name, e.g. "South Korea". */
  name: string;
  /** Formal name, e.g. "Republic of Korea". */
  officialName: string;
  type: FlagType;
  /** null for Antarctica, organisations and placeholders. */
  region: Region | null;
  /** Code of the country this belongs to. Only set for subdivisions and reserved territories. */
  parent?: string;
}

/** The shape of flags.json: flag code (also the SVG file name) to its details. */
export type FlagsManifest = Record<string, Flag>;
