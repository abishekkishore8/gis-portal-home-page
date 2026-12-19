import type { CategoryScore, Village } from "./village-types";

// A village can be listed before its indicator scores arrive. Its categories then carry no
// subCategories, and its stored overall score of 0 is a placeholder, not a real result.
export const SCORES_PENDING_LABEL = "Scores pending";

export const isCategoryScored = (category: CategoryScore) => category.subCategories.length > 0;

export const isVillageScored = (village: Village) => village.scores.some(isCategoryScored);
