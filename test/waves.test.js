import { test } from 'node:test'
import assert from 'node:assert/strict'
import { duration, maxSpeed } from '../src/game/round.js'
import { createWaves, position } from '../src/game/waves.js'

function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
}

test('combina movimentos simultâneos e varia o ritmo, as fileiras e as trajetórias', () => {
  const spawns = createWaves(seeded(47))
  const active = (time) => spawns.filter((s) => s.start <= time && time < s.end)
  assert.ok(spawns.some((s) => new Set(active(s.start).map((a) => a.pattern)).size === 3))
  assert.ok(spawns.some((s) => s.pattern === 'parade'))
  assert.notEqual(spawns[1].start, spawns[2].start - spawns[1].start)
  assert.notDeepEqual(spawns, createWaves(seeded(48)))
  assert.deepEqual(spawns, createWaves(seeded(47)))
})

test('alguns alvos invertem a direção antes de desaparecer', () => {
  const spawns = createWaves(seeded(8))
  const rush = spawns.filter((s) => s.pattern === 'rush')
  assert.ok(rush.some((s) => !s.turn))
  const s = rush.find((s) => s.turn)
  const start = position(s, s.start).z
  const middle = position(s, (s.start + s.end) / 2).z
  assert.ok(Math.abs(start - middle) > 10)
  assert.ok(Math.abs(start - position(s, s.end).z) < 0.001)
})

test('o sorteio de 25% reserva uma única marcação por vez para a Navi', () => {
  assert.ok(createWaves(() => 0.25).every((s) => !s.bonus))
  const bonuses = createWaves(() => 0.249).filter((s) => s.bonus)
  assert.ok(bonuses.length > 1)
  for (let i = 1; i < bonuses.length; i++) {
    assert.ok(bonuses[i].start >= bonuses[i - 1].end + 0.3)
  }
})

test('os três espaços respeitam os limites do palco e mantêm os centros separados', () => {
  for (const random of [() => 0, () => 0.5, () => 0.999, seeded(5), seeded(76)]) {
    const spawns = createWaves(random)
    assert.equal(spawns[0].start, 0)
    let covered = 0
    for (const s of spawns) {
      assert.ok(s.start <= covered)
      covered = Math.max(covered, s.end)
      assert.ok((s.end - s.start) * 100 / maxSpeed >= 0.75)
      const others = spawns.filter((a) => a.index < s.index && a.end > s.start)
      assert.ok(others.length < 3)
      for (let time = s.start; time < s.end; time += 0.05) {
        const { x, z, lift } = position(s, time)
        assert.ok(x > 0.1 && x < 0.9 && z >= -8 && z < 2.5 && lift >= 0)
        for (const a of others) {
          if (time < a.end) assert.ok(Math.abs(x - position(a, time).x) >= 0.179)
        }
      }
    }
    assert.ok(covered >= duration * maxSpeed / 100)
  }
})
