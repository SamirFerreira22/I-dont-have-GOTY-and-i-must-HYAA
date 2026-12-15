export const duration = 60
export const maxSpeed = 140
const missPenalty = 50

export function newRound() {
  return { time: duration, targetTime: 0, speed: 70, score: 0, streak: 0, multiplier: 1, hits: 0, shots: 0 }
}

export function advance(round, delta) {
  const step = Math.min(round.time, delta)
  round.time -= step
  round.targetTime += step * round.speed / 100
}

export function shoot(round, hit, bonus = false) {
  if (round.time <= 0) return 0
  round.shots++
  round.streak = hit ? round.streak + 1 : 0
  round.multiplier = Math.min(5, 1 + Math.floor(round.streak / 3))
  if (!hit) {
    const previousScore = round.score
    round.score = Math.max(0, previousScore - missPenalty)
    return round.score - previousScore
  }
  round.hits++
  const precision = hit === 'center' ? 2 : 1
  round.speed = Math.min(maxSpeed, round.speed + precision)
  const points = 100 * precision * round.multiplier * (bonus ? 3 : 1)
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
