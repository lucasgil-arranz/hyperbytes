import { z } from 'zod';

export const createTopicInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(200, 'Title must be 200 characters or less'),
  description: z.string().trim().max(2000, 'Description must be 2000 characters or less'),
});

export const storedTopicSchema = createTopicInputSchema.extend({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
});

export const topicStorageSchema = z.object({
  version: z.literal(1),
  topics: z.array(storedTopicSchema),
});

export type CreateTopicInput = z.infer<typeof createTopicInputSchema>;
export type Topic = z.infer<typeof storedTopicSchema>;
export type TopicStorage = z.infer<typeof topicStorageSchema>;
