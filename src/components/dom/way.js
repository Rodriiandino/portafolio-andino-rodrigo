// The way over Experience (Way.astro). Its links go to an item of the list: on
// small screens the details of that item are folded, so it also unfolds them.
export default function way() {
  document.addEventListener('click', event => {
    const link = event.target.closest('.way a')
    if (!link) return
    const item = document.getElementById(link.hash.slice(1))
    item?.querySelector('details')?.setAttribute('open', '')
  })
}
