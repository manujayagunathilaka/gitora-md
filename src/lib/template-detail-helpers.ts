import { getTemplate, getAllTemplates } from "@/templates/registry";
import { getSampleProfile, FULL_STACK_DEVELOPER_SAMPLE } from "@/data/sample-profiles";
import { normalizeTemplateConfig } from "@/types/template";
import type { ProfileData } from "@/types/profile";
import type { TemplateCategory, TemplateCapabilities } from "@/types/template";
import type { TemplateConfig } from "@/schemas/template-config-schema";

export interface SerializableTemplateDetailData {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  tags: string[];
  audience: string;
  features: string[];
  capabilities: TemplateCapabilities;
  defaultConfig: TemplateConfig;
  sampleProfile: ProfileData;
}

/**
 * Pure helper to resolve serializable template detail data and sample profile.
 * Returns undefined if templateId is unknown.
 */
export function getTemplateDetailData(templateId: string): SerializableTemplateDetailData | undefined {
  const template = getTemplate(templateId);
  if (!template) return undefined;

  const sampleProfile = getSampleProfile(template.sampleProfileId) || FULL_STACK_DEVELOPER_SAMPLE;
  const normalizedDefaultConfig = normalizeTemplateConfig(template.defaultConfig, template);

  return {
    id: template.id,
    name: template.name,
    description: template.description,
    category: template.category,
    tags: template.tags || [],
    audience: template.audience || "Developers & Open Source Contributors",
    features: template.features || [
      "GitHub-compatible Markdown output",
      "Customizable section ordering",
      "Responsive GitHub-style typography",
    ],
    capabilities: template.capabilities,
    defaultConfig: normalizedDefaultConfig,
    sampleProfile,
  };
}

/**
 * Returns all static route parameters for registered templates.
 */
export function getTemplateStaticParams(): { templateId: string }[] {
  return getAllTemplates().map((t) => ({ templateId: t.id }));
}
