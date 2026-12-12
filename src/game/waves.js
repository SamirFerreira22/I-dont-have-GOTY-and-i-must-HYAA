import { duration } from './round.js'

const patterns = ['parade', 'corners', 'sway', 'rush']
const waveLength = 5
// Menos de três intervalos mantém no máximo três alvos em cena.
const span = 2.75

export function createWaves(random = Math.random) {
  const spawns = []
  let available = 0
  let order = []
  for (let wave = 0; wave < duration / waveLength; wave++) {
    if (!order.length) order = [...patterns]
    let pick = Math.floor(random() * order.length)
    if (order[pick] === spawns.at(-1)?.pattern) pick = (pick + 1) % order.length
    const [pattern] = order.splice(pick, 1)
    const reverse = random() < 0.5
    const count = 8 + Math.floor(wave / 3)
    const interval = waveLength / (count - 1 + span)
    for (let i = 0; i < count; i++) {
      const start = wave * waveLength + i * interval
      const lifetime = pattern === 'parade' || i === count - 1 ? span : span - random() * 0.7
      const end = start + lifetime * interval
      const bonus = start >= available && random() < 0.25
      if (bonus) available = end + 0.3
      spawns.push({ pattern, reverse, index: i, start, end, bonus })
    }
  }
  return spawns
}

export function position({ pattern, reverse, index, start, end }, elapsed) {
  const t = (elapsed - start) / (end - start)
  const side = reverse ? -1 : 1
  const lane = (index % 3 - 1) * side
  const pulse = Math.sin(Math.PI * t)
  if (pattern === 'parade') {
    return { x: 0.5 + side * (t - 0.5) * 0.78, z: -5, lift: 0.2 }
  }
  if (pattern === 'corners') {
    const edge = [-1, 1, 0][index % 3] * side
    const near = index % 2 === 0
    const x = near ? 0.54 + edge * 0.26 : 0.5 + edge * 0.38
    const height = edge === 0 ? 0.2 : near ? 0.5 : 1.55
    return { x, z: near ? 1.85 : -8, lift: pulse * height }
  }
  if (pattern === 'sway') {
    const phase = t * Math.PI * 2 + index * 2
    const x = 0.5 + lane * 0.285 + Math.sin(phase) * 0.075
    const lift = (lane === 0 ? 0.12 : 0.65) * (1 + Math.cos(phase))
    return { x, z: lane === -1 ? -6 : -2 + 2 * Math.cos(phase), lift }
  }
  const z = -8 + 10.4 * (reverse ? 1 - t : t)
  const x = 0.5 + lane * 0.33 + (z + 8) * (lane === -1 ? 0.012 : 0)
  return { x, z, lift: pulse * (lane === 0 ? 0.2 : 0.45) }
}
