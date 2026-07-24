import { TechnologyItem } from "@/data/technology-catalog";

export type TechnologyPresentation = "text" | "code-pills" | "gitora-icons" | "skill-icons" | "shields";

export interface ProviderRenderOptions {
  items: TechnologyItem[];
  theme?: "dark" | "light";
  perline?: number;
  iconSize?: number;
  alignment?: "left" | "center";
}
