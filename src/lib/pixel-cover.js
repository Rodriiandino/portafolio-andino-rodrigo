// The cover of each project in the pixel style: a drawing of its own, made by
// scripts/pixel/covers/. It has the name of the first image of the project,
// without its number. A project without one shows its screenshot.
const covers = import.meta.glob('/src/assets/pixel/covers/*.webp', {
  eager: true
})

export const pixelCover = ({ images }) => {
  const [, name] = images[0].src.match(/([^/]+)_1\.webp$/) ?? []
  return covers[`/src/assets/pixel/covers/${name}.webp`]?.default
}
