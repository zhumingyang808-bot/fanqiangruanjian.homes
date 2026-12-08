import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const baseFields = {
  title: z.string(),
  description: z.string(),
  h1: z.string().optional(),
  tags: z.array(z.string()).default([]),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  draft: z.boolean().default(false),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
};

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    ...baseFields,
    category: z.enum(['入门', '客户端', '协议线路', '故障排查', '评测', '选购', '迁移与规则']),
    brand: z.string().optional(),
  }),
});

const clients = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/clients' }),
  schema: z.object({
    ...baseFields,
    kind: z.enum(['图形客户端', '核心程序', '跨平台客户端']),
    platforms: z.array(z.enum(['Windows', 'macOS', 'Android', 'iOS', 'Linux'])),
    developer: z.string(),
    repo: z.string(),
    license: z.string().default('开源'),
    status: z.string().default('持续维护'),
    checked: z.string().default('2026-12-08'),
  }),
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: z.object({
    ...baseFields,
    topic: z.enum(['科学上网基础', '网络协议', '节点与线路', '分流与DNS', '套餐与计费', 'AI与流媒体']),
  }),
});

const troubleshooting = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
  schema: z.object({
    ...baseFields,
    symptom: z.string(),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    ...baseFields,
    brand: z.string(),
  }),
});

export const collections = { guides, clients, knowledge, troubleshooting, reviews };
