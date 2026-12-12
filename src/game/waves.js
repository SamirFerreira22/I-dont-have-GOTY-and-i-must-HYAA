import { duration } from './round.js'

const patterns = ['corners', 'sway', 'rush']
const lanes = [-1, 0, 1]

export function createWaves(random = Math.random) {
  const spawns = []
  const freeAt = [0, 0, 0]
  const pick = (items) => items[Math.floor(random() * items.length)]
  let start = 0
  let nextParade = 4 + random() * 6
  let nextBonus = 0

  function add(pattern, lane, reverse, lifetime) {
    const end = Math.min(duration, start + lifetime)
    const bonus = start >= nextBonus && random() < 0.25
    if (bonus) nextBonus = end + 0.3
    const phase = random() * 2 * Math.PI
    const turn = pattern === 'rush' && random() < 0.3
    spawns.push({ pattern, lane, reverse, phase, turn, index: spawns.length, start, end, bonus })
    return end
  }

  while (start <= duration - 0.8) {
    const beat = 0.54 - Math.floor(start / 15) * 0.04
    if (start >= nextParade && start < duration - 5) {
      // A fileira atravessa as três faixas e precisa do palco livre.
      start = Math.max(start, ...freeAt)
      const reverse = random() < 0.5
      const count = pick([3, 4, 5])
      for (let i = 0; i < count; i++) {
        add('parade', 0, reverse, beat * 2.75)
        start += beat
      }
      start = spawns.at(-1).end
      nextParade = start + 4 + random() * 6
      continue
    }

    const lane = pick(lanes.filter((l) => freeAt[l + 1] <= start))
    const pattern = pick(patterns.filter((p) => p !== spawns.at(-1)?.pattern))
    const lifetime = beat * (1.95 + random())
    freeAt[lane + 1] = add(pattern, lane, random() < 0.5, lifetime)
    start = Math.max(start + beat * (0.55 + random() * 0.8), Math.min(...freeAt))
  }
  spawns.at(-1).end = duration
  return spawns
}

export function position({ pattern, reverse, lane, phase, turn, start, end }, elapsed) {
  const t = (elapsed - start) / (end - start)
  const side = reverse ? -1 : 1
  const pulse = Math.sin(Math.PI * t)
  const angle = phase + side * t * 2 * Math.PI
  const swing = Math.sin(angle)
  if (pattern === 'parade') {
    return { x: 0.5 + side * (t - 0.5) * 0.78, z: -5 + swing, lift: 0.2 + 0.15 * Math.cos(angle) }
  }
  if (pattern === 'corners') {
    const x = reverse ? 0.54 + lane * 0.26 : 0.5 + lane * 0.38
    const height = lane === 0 ? 0.2 : reverse ? 0.5 : 1.55
    return { x, z: reverse ? 1.85 : -8, lift: pulse * height }
  }
  if (pattern === 'sway') {
    const x = 0.51 + lane * 0.3 + swing * (lane === 0 ? 0.05 : 0.065)
    const lift = (lane === 0 ? 0.12 : 0.65) * (1 + Math.cos(angle))
    return { x, z: lane === -1 ? -6 : -2 + 2 * Math.cos(angle), lift }
  }
  const progress = turn ? pulse : t
  const depth = reverse ? 1 - progress : progress
  const z = -8 + 10.4 * depth
  const drift = 0.05 * swing * (lane === 0 ? 1 : 1 - depth)
  const x = 0.515 + lane * 0.31 + drift + (lane === -1 ? 0.075 * depth : 0)
  return { x, z, lift: pulse * (lane === 0 ? 0.2 : 0.45) }
}
