// The way over Experience (Way.astro): its links go to an item of the list. On
// small screens the details of that item are folded, so it also unfolds them.
export default function way() {
  document.addEventListener('astro:page-load', () => {
    document.querySelector('#experience')?.addEventListener('click', event => {
      const link = event.target.closest('.way a')
      if (!link) return
      const item = document.getElementById(link.hash.slice(1))
      item?.querySelector('details')?.setAttribute('open', '')
    })
  })
}
