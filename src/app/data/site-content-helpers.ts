import type { SiteContent } from './site-content';

export const categoryIcons: Record<string, string> = {
  "Community Awareness": "🌿",
  "Community Based Institution": "🏛️",
  "Hygiene and Sanitation": "🧹",
  "Livelihood and Skill Development": "💼",
  "Renewable Energy": "⚡",
  "Agriculture": "🌾",
  "Animal Husbandry": "🐄",
  "Fishery": "🐟",
  "Biodiversity Conservation Plan": "🦋",
};

// Names shown to visitors where they differ from the category key stored in the database
const categoryLabels: Record<string, string> = {
  "Fishery": "Fisheries",
  "Biodiversity Conservation Plan": "Biodiversity and Habitat Management",
};

export function getCategoryLabel(category: string): string {
  return categoryLabels[category] || category;
}

export function getIndicatorLabel(indicator: string): string {
  return indicator.replace(/^Protection status of critical habitats/i, "Status of critical habitats");
}

export function getCategoryIcon(category: string): string {
  return categoryIcons[category] || "📋";
}

export function getSolutionsForCategory(siteContent: SiteContent, categoryName: string) {
  return siteContent.solutions.filter((solution) => solution.indicator === categoryName);
}

export function getSolutionLevel(scoreOnScale10: number): 'low' | 'medium' | 'high' {
  if (scoreOnScale10 <= 2.0) {
    return 'low';
  }

  if (scoreOnScale10 <= 3.5) {
    return 'medium';
  }

  return 'high';
}