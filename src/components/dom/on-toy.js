/** Runs `setup` with the block named `name` on every page that has it. */
export const onToy = (name, setup) =>
  document.addEventListener('astro:page-load', () => {
    const root = document.querySelector(`[data-toy="${name}"]`)
    if (root) setup(root)
  })
