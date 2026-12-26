import type { APIRoute, GetStaticPaths } from 'astro'
import { pixelImages } from '../../lib/pixel-image.js'
import { getProjects } from '../../lib/site.js'

export const prerender = true

// The pictures are the same in both languages
export const getStaticPaths = (async () =>
  (await pixelImages(getProjects('es'))).map(({ file, data }) => ({
    params: { file },
    props: { data }
  }))) satisfies GetStaticPaths

export const GET: APIRoute = ({ props }) =>
  new Response(props.data, { headers: { 'Content-Type': 'image/webp' } })
