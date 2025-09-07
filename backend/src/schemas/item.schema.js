const { z } = require('zod');

const createItemSchema = z.object({
  title: z.string().min(1, 'title is required'),
  description: z.string().optional(),
  done: z.boolean().optional(),
  status: z.enum(['todo','doing','done']).optional(),
  tags: z.array(z.string()).optional(),
});

const updateItemSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  done: z.boolean().optional(),
  status: z.enum(['todo','doing','done']).optional(),
  tags: z.array(z.string()).optional(),
});

module.exports = { createItemSchema, updateItemSchema };
