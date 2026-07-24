import { z } from "zod";
import {
  ICON_SIZE_MIN,
  ICON_SIZE_MAX,
  ICON_SIZE_DEFAULT,
  SUPPORTED_ICON_ALIGNMENTS,
  SKILL_ICONS_PERLINE_MIN,
  SKILL_ICONS_PERLINE_MAX,
  SKILL_ICONS_PERLINE_DEFAULT,
} from "@/data/icon-constants";

export const templateConfigSchema = z.object({
  version: z.literal(1).default(1),
  technologyPresentation: z
    .enum(["text", "code-pills", "gitora-icons", "skill-icons", "shields"])
    .default("code-pills"),
  skillsDisplayStyle: z.enum(["text", "code-pills", "badges", "icons"]).default("code-pills"),
  toolsDisplayStyle: z.enum(["text", "code-pills", "badges", "icons"]).default("code-pills"),
  skillIconsTheme: z.enum(["dark", "light"]).default("dark"),
  skillIconsPerLine: z
    .number()
    .min(SKILL_ICONS_PERLINE_MIN)
    .max(SKILL_ICONS_PERLINE_MAX)
    .default(SKILL_ICONS_PERLINE_DEFAULT),
  technologyGrouping: z.enum(["flat", "categorized"]).default("flat"),
  iconSize: z.number().min(ICON_SIZE_MIN).max(ICON_SIZE_MAX).default(ICON_SIZE_DEFAULT),
  iconAlignment: z.enum(SUPPORTED_ICON_ALIGNMENTS).default("left"),
  headerAlignment: z.enum(["left", "center"]).default("left"),
  projectDisplayStyle: z.enum(["list", "cards"]).default("list"),
  contactDisplayStyle: z.enum(["list", "inline"]).default("list"),
  showAvatar: z.boolean().default(true),
  showHeadline: z.boolean().default(true),
  showLocation: z.boolean().default(true),
  showSectionDividers: z.boolean().default(false),
  density: z.enum(["normal", "compact"]).default("normal"),
  externalAssets: z.enum(["none", "gitora-icons", "skill-icons", "shields", "badges", "icons"]).default("none"),
});

export type TemplateConfig = z.infer<typeof templateConfigSchema>;

export const DEFAULT_TEMPLATE_CONFIG: TemplateConfig = {
  version: 1,
  technologyPresentation: "code-pills",
  skillsDisplayStyle: "code-pills",
  toolsDisplayStyle: "code-pills",
  skillIconsTheme: "dark",
  skillIconsPerLine: SKILL_ICONS_PERLINE_DEFAULT,
  technologyGrouping: "flat",
  iconSize: ICON_SIZE_DEFAULT,
  iconAlignment: "left",
  headerAlignment: "left",
  projectDisplayStyle: "list",
  contactDisplayStyle: "list",
  showAvatar: true,
  showHeadline: true,
  showLocation: true,
  showSectionDividers: false,
  density: "normal",
  externalAssets: "none",
};
