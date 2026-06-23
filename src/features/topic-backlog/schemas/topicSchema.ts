import { z } from 'zod';

const ratingSchema = z.number().int().min(1).max(5);

export const createTopicInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(200, 'Title must be 200 characters or less'),
  description: z.string().trim().max(2000, 'Description must be 2000 characters or less'),
  rating: ratingSchema.optional(),
});

export const storedTopicSchema = createTopicInputSchema.extend({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
});

export const storedTopicSchemaV1 = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(200, 'Title must be 200 characters or less'),
  description: z.string().trim().max(2000, 'Description must be 2000 characters or less'),
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
});

export const topicStorageSchemaV1 = z.object({
  version: z.literal(1),
  topics: z.array(storedTopicSchemaV1),
});

export const topicStorageSchema = z.object({
  version: z.literal(2),
  topics: z.array(storedTopicSchema),
});

export type CreateTopicInput = z.infer<typeof createTopicInputSchema>;
export type Topic = z.infer<typeof storedTopicSchema>;
export type TopicStorage = z.infer<typeof topicStorageSchema>;
