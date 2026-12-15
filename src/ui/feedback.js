const layer = document.querySelector('#effects')
let audio
export function enableSound() {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume()
}

export function tone(notes, type = 'triangle') {
  if (!audio) return
  notes.forEach((frequency, i) => {
    const osc = audio.createOscillator(),
      gain = audio.createGain()
    const t = audio.currentTime + i * 0.075
    osc.type = type
    osc.frequency.setValueAtTime(frequency, t)
    gain.gain.setValueAtTime(0.12, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22)
    osc.connect(gain).connect(audio.destination)
    osc.start(t)
    osc.stop(t + 0.23)
  })
}

function effect(name, x, y) {
  const el = document.createElement('div')
  el.className = name
  el.style.left = x + 'px'
  el.style.top = y + 'px'
  el.onanimationend = () => el.remove()
  layer.append(el)
  return el
}

export function feedback(origin, x, y, points, center, bonus) {
  const dx = x - origin.x,
    dy = y - origin.y
  const trail = effect('trail', origin.x, origin.y)
  trail.style.width = Math.hypot(dx, dy) + 'px'
  trail.style.rotate = Math.atan2(dy, dx) + 'rad'
  if (!points) return
  const label = effect(points < 0 ? 'pop miss' : bonus ? 'pop bonus' : 'pop', x, y)
  label.textContent = points < 0 ? points : (bonus ? 'BÔNUS! ' : center ? 'HYAA! ' : '') + '+' + points
  const padding = label.offsetWidth * 0.66
  label.style.left = Math.max(padding, Math.min(innerWidth - padding, x)) + 'px'
  if (points < 0) return
  for (let i = 0; i < 12; i++) {
    const spark = effect('spark', x, y)
    spark.style.setProperty('--dx', Math.sin((i * Math.PI) / 6) * 95 + 'px')
    spark.style.setProperty('--dy', Math.cos((i * Math.PI) / 6) * 95 + 'px')
    if (i % 2) spark.style.background = bonus ? '#ff3046' : '#fff'
  }
}
