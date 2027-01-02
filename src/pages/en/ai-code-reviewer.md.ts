import type { APIRoute } from 'astro'
import { markdownResponse, reviewerMarkdown } from '../../lib/markdown.js'

export const prerender = true

export const GET: APIRoute = () => markdownResponse(reviewerMarkdown('en'))
