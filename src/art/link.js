import drawing from './link.svg?raw'
import menuDrawing from './link-menu.svg?raw'
import gear from './link-gear.svg?raw'

export function youngLink(canvas) {
  canvas.insertAdjacentHTML('afterend', drawing + menuDrawing + gear)
  const svg = canvas.nextElementSibling
  const menuPose = svg.nextElementSibling
  const head = svg.querySelector('#link-head')
  const brows = svg.querySelector('#link-brows')
  const mouth = svg.querySelector('#link-mouth')
  const arms = svg.querySelector('#link-arms')
  const elastic = svg.querySelector('#elastic')
  const navi = svg.querySelector('#navi')
  const wings = svg.querySelector('#wings')
  const origin = { x: 0, y: 0 }

  let following, from, current
  let departure = 0

  function fly(time, scale, mark) {
    const size = mark ? Math.max(0.42, Math.min(0.9, innerHeight / 1060)) : scale
    const x = mark ? mark.x : (390 + 12 * Math.cos(time * 1.6)) * scale
    const y = mark
      ? mark.y - size * (55 + 7 * Math.sin(time * 7))
      : innerHeight - (499 - 12 * Math.sin(time * 2.5)) * scale
    if (following !== mark?.target) {
      following = mark?.target
      navi.classList.toggle('bonus', !!mark)
      from = current
      departure = time - (mark?.age ?? 0)
    }
    current = { x, y }
    if (from) {
      const t = Math.min(1, (time - departure) / 0.24)
      current.x += (from.x - x) * (1 - t) ** 2
      current.y += (from.y - y) * (1 - t) ** 2 - Math.sin(Math.PI * t) * 0.08 * innerHeight
      if (t === 1) from = null
    }
    const localY = 580 + (current.y - innerHeight) / scale
    navi.setAttribute('transform', `translate(${current.x / scale} ${localY}) scale(${size / scale})`)
    wings.setAttribute('transform', `scale(${0.79 + 0.21 * Math.cos(time * 22)} 1)`)
  }

  function animate(time, aim, shot, smile, menu, mark) {
    const narrow = innerWidth <= innerHeight
    const size = narrow
      ? Math.min(innerHeight * 0.52, innerWidth * 0.75)
      : Math.min(innerHeight * 1.1, innerWidth * 0.64)
    const playWidth = size * 0.66 * 0.56
    const menuWidth = narrow
      ? Math.min(innerWidth * 1.03, innerHeight * 0.69)
      : Math.min(innerWidth * 0.51, innerHeight * 0.94)
    const width = playWidth + (menuWidth - playWidth) * menu
    const menuLeft = narrow ? innerWidth * 0.98 - menuWidth * 0.98 : innerWidth * 0.965 - menuWidth
    const left = menuLeft * menu
    const dip = Math.min(24, innerHeight * 0.04) * 4 * menu * (1 - menu)
    const pose = Math.min(1, Math.max(0, (menu - 0.24) / 0.44))
    for (const drawing of [svg, menuPose]) {
      drawing.style.width = width + 'px'
      drawing.style.left = left + 'px'
      drawing.style.bottom = -dip + 'px'
    }
    menuPose.style.opacity = pose
    svg.style.opacity = 1 - pose

    const grin = menu ? 0 : Math.min(1, (1 - smile) * 8, smile * 5)
    brows.setAttribute('transform', `translate(0 ${-8 * grin})`)
    mouth.setAttribute('d', `M263 ${271 - 13 * grin}Q281 ${254 + 22 * grin} 306 ${265 - 5 * grin}`)
    head.setAttribute('transform', `translate(0 ${Math.sin(time * 2) * 3 - aim * 6})`)

    if (menu === 1) {
      following = from = current = undefined
      navi.classList.remove('bonus')
      return
    }
    const scale = width / 560

    const x = -shot * 8
    const y = 2 * Math.cos(time * 2) - aim * 23
    arms.setAttribute('transform', `translate(${x} ${y})`)
    elastic.setAttribute('d', `M420 164 L${305 + shot * 168} ${298 - shot * 116} L526 200`)
    fly(time, scale, mark)
    origin.x = (473 + x) * scale
    origin.y = innerHeight - (580 - 182 - y) * scale
  }

  return { animate, origin }
}
