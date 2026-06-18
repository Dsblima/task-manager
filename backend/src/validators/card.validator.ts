import { z } from 'zod';

export const createCardSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  estimatedHours: z.number().int().nonnegative(),
  projectId: z.string().uuid(),
  assignedTo: z.string().uuid().nullable().optional(),
});

export const updateCardSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  estimatedHours: z.number().int().nonnegative().optional(),
  assignedTo: z.string().uuid().nullable().optional(),
});

export const updateCardStatusSchema = z.object({
  status: z.enum([
    'created',
    'selected',
    'in-progress',
    'to-be-reviewed',
    'in-acceptance',
    'done',
  ]),
});

export const addCommentSchema = z.object({
  body: z.string().min(1),
});

export type CreateCardInput = z.infer<typeof createCardSchema>;
export type UpdateCardInput = z.infer<typeof updateCardSchema>;
export type UpdateCardStatusInput = z.infer<typeof updateCardStatusSchema>;
export type AddCommentInput = z.infer<typeof addCommentSchema>;

