// Category filter of the skills section. Every skill is already in the HTML
// (Skills.astro); this only shows and hides them.
export default function skillsList() {
  const handleSkillsLogic = () => {
    const $btns = document.querySelectorAll('.skills__btn')
    const $items = document.querySelectorAll('.skills__list [data-category]')

    const select = $selected => {
      const { category } = $selected.dataset
      $btns.forEach($btn => {
        $btn.setAttribute('aria-pressed', String($btn === $selected))
      })
      $items.forEach($item => {
        $item.hidden = category !== 'all' && $item.dataset.category !== category
      })
    }

    $btns.forEach($btn => {
      $btn.addEventListener('click', () => select($btn))
    })
  }

  document.addEventListener('astro:page-load', handleSkillsLogic)
}
