export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    title?: string;
    description?: string;
    icon?: string;
    image?: CosmicImage;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    plan_name?: string;
    price?: string;
    billing_period?: string;
    description?: string;
    included_features?: string;
    most_popular?: boolean;
    button_label?: string;
  };
}

export interface FAQ extends CosmicObject {
  type: 'faq';
  metadata: {
    question?: string;
    answer?: string;
    category?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    quote?: string;
    customer_name?: string;
    job_title?: string;
    company?: string;
    photo?: CosmicImage;
    rating?: number;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}