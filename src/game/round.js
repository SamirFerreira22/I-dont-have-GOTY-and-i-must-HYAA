export const duration = 60

export function newRound() {
  return { time: duration, score: 0, streak: 0, multiplier: 1, hits: 0, shots: 0 }
}

export function shoot(round, hit, bonus = false) {
  if (round.time <= 0) return 0
  round.shots++
  round.streak = hit ? round.streak + 1 : 0
  round.multiplier = Math.min(5, 1 + Math.floor(round.streak / 3))
  if (!hit) return 0
  round.hits++
  const points = (hit === 'center' ? 200 : 100) * round.multiplier * (bonus ? 3 : 1)
  round.score += points
  return points
}

export function hitZone(u, v, pixels) {
  const x = Math.floor(u * pixels.width)
  const y = Math.floor((1 - v) * pixels.height)
  if (x < 0 || y < 0 || x >= pixels.width || y >= pixels.height) return
  if (pixels.data[(y * pixels.width + x) * 4 + 3] < 128) return
  return Math.hypot(u * 200 - 100, (1 - v) * 250 - 183) <= 17 ? 'center' : 'body'
}
