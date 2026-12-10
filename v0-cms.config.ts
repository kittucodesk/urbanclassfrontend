import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const common = {
  title: z.string(),
  description: fields.textarea(),
  image: fields.image(),
  location: z.string(),
  status: z.enum(['draft', 'published']),
}

export default defineConfig({
  collections: {
    properties: defineCollection({
      label: 'Properties',
      body: true,
      schema: z.object({
        ...common,
        category: z.enum(['Buy', 'Rent']),
        type: z.string(),
        price: z.string(),
        priceNumeric: z.number().optional(),
        bedrooms: z.number(),
        bathrooms: z.number(),
        size: z.string(),
        sizeNumeric: z.number().optional(),
        plotArea: z.string().optional(),
        furnishing: z.enum(['Furnished', 'Unfurnished', 'Part-Furnished']).optional(),
        referenceNumber: z.string().optional(),
        featured: z.boolean().optional(),
        collectionTag: z.string().optional(),
        completionStatus: z.enum(['Ready', 'Off-Plan']).optional(),
        developer: z.string().optional(),
        gallery: z.array(z.string()).optional(),
        amenities: z.array(z.string()).optional(),
        floorPlan: z.string().optional(),
        agentName: z.string().optional(),
        agentRole: z.string().optional(),
        agentSlug: z.string().optional(),
      }),
    }),
    communities: defineCollection({
      label: 'Communities',
      body: true,
      schema: z.object({
        ...common,
        highlights: z.string(),
        tagline: z.string().optional(),
        architecturalStyle: z.string().optional(),
        lifestyle: z.string().optional(),
      }),
    }),
    projects: defineCollection({
      label: 'Off-plan projects',
      body: true,
      schema: z.object({
        ...common,
        developer: z.string(),
        price: z.string(),
        priceNumeric: z.number().optional(),
        completion: z.string(),
        payment: z.string(),
        type: z.string().optional(),
        projectStatus: z.enum(['New Launch', 'Featured', 'Under Construction']).optional(),
        gallery: z.array(z.string()).optional(),
        amenities: z.array(z.string()).optional(),
      }),
    }),
    journal: defineCollection({
      label: 'Insights & Journal',
      body: true,
      schema: z.object({
        ...common,
        category: z.string(),
        publishedAt: z.string(),
        readTime: z.string(),
        author: z.string(),
        authorRole: z.string().optional(),
        featured: z.boolean().optional(),
      }),
    }),
  },
})
