import manifest from "@/generated/media.json";

export type MediaImage = { name: string; src: string; width: number; height: number };
export type AboutMedia =
  | ({ type: "image" } & MediaImage)
  | { type: "video"; src: string; poster: string | null };
export type MediaDocument = { name: string; src: string; size: number };
export type FoodKey = "breakfast" | "lunch" | "snack" | "fourth";

type Manifest = {
  hero: MediaImage | null;
  about: AboutMedia | null;
  logo: MediaImage | null;
  gallery: MediaImage[];
  food: Partial<Record<FoodKey, MediaImage>>;
  documents: MediaDocument[];
};

export const media = manifest as Manifest;
