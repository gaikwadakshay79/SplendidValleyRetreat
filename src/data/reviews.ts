import data from '../../content/reviews.json' with { type: 'json' };

/** Guest reviews from the retreat's Google listing. Edit content/reviews.json. */
export interface Review {
  name: string;
  /** How they came, as Google records it, when it does. */
  trip?: string;
  rating: number;
  text: string;
}

export const reviews = data.reviews as Review[];
