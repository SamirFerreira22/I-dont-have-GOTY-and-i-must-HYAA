import drawing from './link.svg?raw'

export function youngLink(canvas) {
  canvas.insertAdjacentHTML('afterend', drawing)
  const svg = canvas.nextElementSibling
  const head = svg.querySelector('#link-head')
  const arms = svg.querySelector('#link-arms')
  const elastic = svg.querySelector('#elastic')
  const navi = svg.querySelector('#navi')
  const wings = svg.querySelector('#wings')
  const origin = { x: 0, y: 0 }

  function animate(time, aim, shot, menu) {
    const size = innerWidth <= innerHeight
      ? Math.min(innerHeight * 0.52, innerWidth * 0.75)
      : Math.min(innerHeight * 1.1, innerWidth * 0.64)
    const scale = size * (menu ? 1 : 0.66) / 1000
    svg.style.width = 560 * scale + 'px'

    const x = -shot * 8
    const y = 2 * Math.cos(time * 2) - aim * 23
    head.setAttribute('transform', `translate(0 ${Math.sin(time * 2) * 3 - aim * 6})`)
    arms.setAttribute('transform', `translate(${x} ${y})`)
    elastic.setAttribute('d', `M420 164 L${305 + shot * 168} ${298 - shot * 116} L526 200`)
    navi.setAttribute('transform', `translate(${390 + 12 * Math.cos(time * 1.6)} ${81 + 12 * Math.sin(time * 2.5)})`)
    wings.setAttribute('transform', `scale(${0.79 + 0.21 * Math.cos(time * 22)} 1)`)
    origin.x = (473 + x) * scale
    origin.y = innerHeight - (580 - 182 - y) * scale
  }

  return { animate, origin }
}
