# worldflags-source

Source SVGs for [worldflags.io](https://worldflags.io). Each file in `flags/` is served at
`https://worldflags.io/{CODE}`, so `flags/US.svg` is at `https://worldflags.io/US` or `https://worldflags.io/US.svg`.

```
flags/
  AD.svg
  AE.svg
  ...
  US.svg
```

Most file names are uppercase ISO 3166-1 alpha-2 country codes.

You can browse and search every flag at [worldflags.io](https://worldflags.io/). That website lives in a
separate repository, [worldflags-lander](https://github.com/joshverd/worldflags-lander). Fixes to the landing page go there;
fixes to a flag or to `flags.json` go here.

## Repository layout

| Path | What it is |
|---|---|
| `flags/` | One SVG per flag, named `{CODE}.svg`. |
| `flags/LICENSE` | MIT license for the SVGs, from flag-icons. |
| `flags.json` | Metadata for every flag: names, type, region, parent. |
| `types.ts` | TypeScript types for `flags.json`. |

## Codes

A flag's **code** is the same string everywhere:

- the file name without `.svg`: `flags/GB-SCT.svg`
- the URL path: `https://worldflags.io/GB-SCT`
- the key in `flags.json`: `"GB-SCT"`

Codes are always uppercase. Lowercase URLs such as `/us` return 404.

## flags.json

A single JSON object keyed by code, sorted alphabetically by code. UTF-8; some names contain
non-ASCII characters (`Côte d'Ivoire`, `Åland Islands`, `Türkiye`).

```json
{
  "US": {
    "name": "United States",
    "officialName": "United States of America",
    "type": "country",
    "region": "Americas"
  },
  "GB-SCT": {
    "name": "Scotland",
    "officialName": "Scotland",
    "type": "subdivision",
    "region": "Europe",
    "parent": "GB"
  },
  "EU": {
    "name": "European Union",
    "officialName": "European Union",
    "type": "organization",
    "region": null
  }
}
```

### Fields

| Field | Type | Required | Description |
|---|---|---|---|
| *(key)* | string | yes | The flag code. Matches `flags/{key}.svg` exactly. |
| `name` | string | yes | Short English display name, e.g. `"South Korea"`. |
| `officialName` | string | yes | Formal English name, e.g. `"Republic of Korea"`. Same as `name` when there is no separate formal name. |
| `type` | `FlagType` | yes | Where the code comes from. One of the six values below. |
| `region` | `Region` or `null` | yes | UN M49 continent. One of the five values below, or `null`. |
| `parent` | string | no | Code of the country this flag belongs to. Present only on `subdivision` and `reserved` entries, and always refers to another key in the file. |

There are no other fields.

### `type` values

`type` describes the origin of the code. It does **not** say whether a place is a sovereign state.
`country` is ISO's own term for every ISO 3166-1 entry, so it includes territories such as Puerto Rico,
Greenland and Hong Kong.

| Value | Meaning | Count | Codes |
|---|---|---|---|
| `country` | ISO 3166-1 alpha-2 code | 249 | All of them, `AD` to `ZW` |
| `subdivision` | ISO 3166-2 subdivision code | 10 | `ES-CT` `ES-GA` `ES-PV` `GB-ENG` `GB-NIR` `GB-SCT` `GB-WLS` `SH-AC` `SH-HL` `SH-TA` |
| `reserved` | Code ISO formally reserves for a territory | 3 | `CP` `DG` `IC` |
| `user-assigned` | ISO's user-assigned X-range, never given to a country by ISO | 1 | `XK` (Kosovo) |
| `organization` | International organisation | 5 | `ARAB` `CEFTA` `EAC` `EU` `UN` |
| `placeholder` | Stand-in image | 1 | `XX` (unknown flag) |

Total: 269 entries.

### `region` values

`"Africa"`, `"Americas"`, `"Asia"`, `"Europe"`, `"Oceania"` (UN M49 continents), or `null`.

`region` is `null` for Antarctica (`AQ`), every `organization`, and the `placeholder`.


## types.ts

```ts
export const FLAG_TYPES = ["country", "subdivision", "reserved", "user-assigned", "organization", "placeholder"] as const;
export type FlagType = (typeof FLAG_TYPES)[number];

export const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"] as const;
export type Region = (typeof REGIONS)[number];

export interface Flag {
  name: string;
  officialName: string;
  type: FlagType;
  region: Region | null;
  parent?: string;
}

export type FlagsManifest = Record<string, Flag>;
```

`FLAG_TYPES` and `REGIONS` are also exported as arrays, so code can loop over them (for example, to
render region filters) without repeating the values.

### Using it

Importing JSON makes TypeScript widen `type` and `region` to plain `string`. Annotate the import to get
the unions back:

```ts
import flagsJson from "./flags.json";
import { REGIONS, type FlagsManifest } from "./types";

const flags = flagsJson as FlagsManifest;

// { name: "Scotland", ..., parent: "GB" }
const scotland = flags["GB-SCT"];                 
const countries = Object.entries(flags).filter(([, f]) => f.type === "country");
const europe = countries.filter(([, f]) => f.region === "Europe");

const flagUrl = (code: string) => `https://worldflags.io/${code}`;
```

## Adding or changing a flag

1. Add or replace `flags/{CODE}.svg`, with an uppercase code.
2. Add or update the `"{CODE}"` entry in `flags.json`. Keep the keys sorted, use only the `type` and
   `region` values listed above, and set `parent` only for `subdivision` or `reserved` codes.
3. If you need a new `type` or `region` value, add it to `types.ts` and to the tables in this README
   in the same change.
4. Removing a flag means deleting both the SVG and its `flags.json` entry.

## Credits and license

The SVGs in `flags/` come from [flag-icons](https://github.com/lipis/flag-icons) by Panayiotis Lipiridis,
used under the MIT license. The full text is in [`flags/LICENSE`](flags/LICENSE); keep it with the files
if you copy or self-host them.
