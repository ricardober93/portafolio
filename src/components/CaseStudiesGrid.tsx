import { useMemo, useState } from 'preact/hooks';

type GridCategory = {
  key: string;
  label: string;
};

type GridCase = {
  slug: string;
  company: string;
  year: string;
  title: string;
  summary: string;
  categories: GridCategory[];
  href: string;
  image?: {
    src: string;
    alt: string;
  };
};

type CaseStudiesGridProps = {
  cases: GridCase[];
  labels: {
    filterLabel: string;
    filterAll: string;
    explore: string;
    categoriesLabel: string;
  };
};

export default function CaseStudiesGrid({
  cases,
  labels,
}: CaseStudiesGridProps) {
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const item of cases) {
      for (const category of item.categories) {
        if (!seen.has(category.key)) {
          seen.set(category.key, category.label);
        }
      }
    }
    return Array.from(seen, ([key, label]) => ({ key, label }));
  }, [cases]);

  const [active, setActive] = useState('all');
  const showFilters = cases.length > 1 && categories.length > 1;
  const visibleCases =
    active === 'all'
      ? cases
      : cases.filter((item) =>
          item.categories.some((category) => category.key === active),
        );

  return (
    <div>
      {showFilters && (
        <div class="case-filters" role="group" aria-label={labels.filterLabel}>
          <span class="case-filters__label">{labels.filterLabel}</span>
          <button
            type="button"
            class="case-filter"
            aria-pressed={active === 'all'}
            onClick={() => setActive('all')}
          >
            {labels.filterAll}
          </button>
          {categories.map((category) => (
            <button
              type="button"
              class="case-filter"
              aria-pressed={active === category.key}
              onClick={() => setActive(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>
      )}

      <div class="case-grid">
        {visibleCases.map((item) => (
          <article key={item.slug} class="case-card">
            <a class="case-card__link" href={item.href}>
              {item.image && (
                <div class="case-card__media">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    width="640"
                    height="400"
                  />
                </div>
              )}
              <div class="case-card__body">
                <div class="case-card__top">
                  <span class="cs-eyebrow">{item.company}</span>
                  <span class="case-card__year">{item.year}</span>
                </div>
                <h3>{item.title}</h3>
                <p class="case-card__summary">{item.summary}</p>
                <ul class="case-card__tags" aria-label={labels.categoriesLabel}>
                  {item.categories.map((category) => (
                    <li class="cs-chip">{category.label}</li>
                  ))}
                </ul>
                <div class="case-card__bottom">
                  <span>{labels.explore}</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
