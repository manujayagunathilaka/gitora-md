import {
  ProfileDraft,
  DEFAULT_PROFILE_DRAFT,
  profileDraftSchema,
  DRAFT_SCHEMA_VERSION,
} from "@/schemas/draft-schema";
import { DEFAULT_TEMPLATE_ID, getTemplate } from "@/templates/registry";
import { DEFAULT_TEMPLATE_CONFIG, templateConfigSchema } from "@/schemas/template-config-schema";
import { getTechnologyById } from "@/data/technology-catalog";

export const LOCAL_STORAGE_DRAFT_KEY = "gitora_md_draft";

export interface StoredDraftContainer {
  version: number;
  selectedTemplateId: string;
  profileDraft: ProfileDraft;
}

/**
 * Safely migrates raw unknown or older draft objects into a valid Version 2 draft container.
 * Retains all user-entered profile fields intact while injecting missing defaults.
 */
export function migrateDraftPayload(rawObj: unknown): StoredDraftContainer {
  if (!rawObj || typeof rawObj !== "object") {
    return {
      version: DRAFT_SCHEMA_VERSION,
      selectedTemplateId: DEFAULT_TEMPLATE_ID,
      profileDraft: DEFAULT_PROFILE_DRAFT,
    };
  }

  const record = rawObj as Record<string, unknown>;
  const rawDraft = (record.profileDraft || record) as Record<string, unknown>;

  const selectedTemplateId =
    typeof record.selectedTemplateId === "string" && getTemplate(record.selectedTemplateId)
      ? record.selectedTemplateId
      : DEFAULT_TEMPLATE_ID;

  // Filter out unknown technology IDs
  const rawTechIds = Array.isArray(rawDraft.selectedTechIds) ? rawDraft.selectedTechIds : [];
  const validTechIds = rawTechIds.filter((id) => typeof id === "string" && getTechnologyById(id));

  // Validate or fall back templateConfig
  const parsedConfig = templateConfigSchema.safeParse(rawDraft.templateConfig);
  const safeConfig = parsedConfig.success ? parsedConfig.data : DEFAULT_TEMPLATE_CONFIG;

  const candidateDraft = {
    ...DEFAULT_PROFILE_DRAFT,
    ...rawDraft,
    version: DRAFT_SCHEMA_VERSION,
    selectedTechIds: validTechIds,
    templateConfig: safeConfig,
  };

  const parseResult = profileDraftSchema.safeParse(candidateDraft);
  if (parseResult.success) {
    return {
      version: DRAFT_SCHEMA_VERSION,
      selectedTemplateId,
      profileDraft: parseResult.data,
    };
  }

  // Fallback: recover individual safe sections if full parse fails
  return {
    version: DRAFT_SCHEMA_VERSION,
    selectedTemplateId,
    profileDraft: {
      ...DEFAULT_PROFILE_DRAFT,
      basics: {
        ...DEFAULT_PROFILE_DRAFT.basics,
        ...(typeof rawDraft.basics === "object" && rawDraft.basics ? rawDraft.basics : {}),
      },
      about: {
        ...DEFAULT_PROFILE_DRAFT.about,
        ...(typeof rawDraft.about === "object" && rawDraft.about ? rawDraft.about : {}),
      },
      templateConfig: safeConfig,
    },
  };
}

export function loadStoredDraft(): StoredDraftContainer {
  if (typeof window === "undefined") {
    return {
      version: DRAFT_SCHEMA_VERSION,
      selectedTemplateId: DEFAULT_TEMPLATE_ID,
      profileDraft: DEFAULT_PROFILE_DRAFT,
    };
  }

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_DRAFT_KEY);
    if (!raw) {
      return {
        version: DRAFT_SCHEMA_VERSION,
        selectedTemplateId: DEFAULT_TEMPLATE_ID,
        profileDraft: DEFAULT_PROFILE_DRAFT,
      };
    }

    const parsed = JSON.parse(raw);
    return migrateDraftPayload(parsed);
  } catch {
    return {
      version: DRAFT_SCHEMA_VERSION,
      selectedTemplateId: DEFAULT_TEMPLATE_ID,
      profileDraft: DEFAULT_PROFILE_DRAFT,
    };
  }
}

export function saveStoredDraft(
  profileDraft: ProfileDraft,
  selectedTemplateId: string
): boolean {
  if (typeof window === "undefined") return false;

  try {
    const container: StoredDraftContainer = {
      version: DRAFT_SCHEMA_VERSION,
      selectedTemplateId,
      profileDraft,
    };
    localStorage.setItem(LOCAL_STORAGE_DRAFT_KEY, JSON.stringify(container));
    return true;
  } catch {
    return false;
  }
}

export function clearStoredDraft(): boolean {
  if (typeof window === "undefined") return false;

  try {
    localStorage.removeItem(LOCAL_STORAGE_DRAFT_KEY);
    return true;
  } catch {
    return false;
  }
}
