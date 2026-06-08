# My Product SaaS Landing

![App Preview](https://imgix.cosmicjs.com/b230e880-6371-11f1-ac8c-330ac011d850-autopilot-photo-1438761681033-6461ffad8d80-1780947539713.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, fully responsive SaaS landing page for **My Product**, powered by [Cosmic](https://www.cosmicjs.com). It showcases product features, pricing tiers, frequently asked questions, and customer testimonials — all dynamically pulled from your Cosmic bucket.

## Features

- 🎨 Modern, responsive landing page with smooth gradients and clean typography
- ⚡ Features showcase pulled from your `features` object type
- 💳 Pricing tiers with "Most Popular" highlighting from `pricing-tiers`
- ❓ FAQ section with category grouping from `faq`
- 💬 Customer testimonials with star ratings from `testimonials`
- 📱 Mobile-first design built with Tailwind CSS
- 🚀 Server-rendered with Next.js 16 App Router for top performance
- 🔒 Secure server-side data fetching with the Cosmic SDK

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a2719fd7da35436b10896a0&clone_repository=6a271ae47da35436b108a3d9)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials.
>
> User instructions: A SaaS landing page with features, pricing tiers, FAQ, and testimonials"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Product". The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, faq, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A SaaS landing page with features, pricing tiers, FAQ, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `features`, `pricing-tiers`, `faq`, and `testimonials` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set the following environment variables (provided automatically when cloned in Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all features
const { objects: features } = await cosmic.objects
  .find({ type: 'features' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch pricing tiers
const { objects: tiers } = await cosmic.objects
  .find({ type: 'pricing-tiers' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads from four object types:

- **features** — `title`, `description`, `icon`, `image`
- **pricing-tiers** — `plan_name`, `price`, `billing_period`, `description`, `included_features`, `most_popular`, `button_label`
- **faq** — `question`, `answer`, `category`
- **testimonials** — `quote`, `customer_name`, `job_title`, `company`, `photo`, `rating`

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter for connected metafields.

## Deployment Options

- **Vercel**: Connect your repo and add the environment variables in the project settings.
- **Netlify**: Set the build command to `bun run build` and add the environment variables.

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform dashboard.
<!-- README_END -->