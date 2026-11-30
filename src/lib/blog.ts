export const CATEGORIES = ['Тело', 'Смысл', 'Отношения'] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_SLUGS: Record<Category, string> = {
  'Тело': 'telo',
  'Смысл': 'smysl',
  'Отношения': 'otnosheniya',
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  'Тело': 'Дыхание, напряжение, психосоматика — как тело говорит о том, что не сказано словами.',
  'Смысл': 'Выгорание, ценности, потеря ориентиров и возвращение к себе.',
  'Отношения': 'Близость, границы, повторяющиеся сценарии и то, что за ними стоит.',
};

export function categorySlug(category: Category): string {
  return CATEGORY_SLUGS[category];
}

export function slugToCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => CATEGORY_SLUGS[category] === slug);
}

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}
