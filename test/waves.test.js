import { test } from 'node:test'
import assert from 'node:assert/strict'
import { duration } from '../src/game/round.js'
import { createWaves, position } from '../src/game/waves.js'

test('cada ciclo alterna os quatro padrões e acelera até o fim da partida', () => {
  const spawns = createWaves(() => 0.5)
  const patterns = spawns.filter((s) => s.index === 0).map((s) => s.pattern)
  assert.equal(spawns[0].start, 0)
  assert.equal(spawns.at(-1).end, duration)
  for (let i = 0; i < patterns.length; i += 4) {
    assert.equal(new Set(patterns.slice(i, i + 4)).size, 4)
  }
  assert.ok(patterns.every((p, i) => p !== patterns[i - 1]))
  assert.ok(spawns.at(-1).index > spawns[7].index)
})

test('o sorteio de 25% reserva uma única marcação por vez para a Navi', () => {
  assert.ok(createWaves(() => 0.25).every((s) => !s.bonus))
  const bonuses = createWaves(() => 0.249).filter((s) => s.bonus)
  assert.ok(bonuses.length > 1)
  for (let i = 1; i < bonuses.length; i++) {
    assert.ok(bonuses[i].start >= bonuses[i - 1].end + 0.3)
  }
})

test('até três alvos dividem o palco e circulam entre o fundo e a frente', () => {
  for (const value of [0, 0.49, 0.999]) {
    const spawns = createWaves(() => value)
    const depths = []
    for (const [i, spawn] of spawns.entries()) {
      if (i >= 3) assert.ok(spawn.start >= spawns[i - 3].end)
      for (const t of [spawn.start, (spawn.start + spawn.end) / 2, spawn.end]) {
        const { x, z, lift } = position(spawn, t)
        assert.ok(x > 0.1 && x < 0.9 && lift >= 0)
        depths.push(z)
      }
    }
    assert.ok(Math.min(...depths) <= -8 && Math.max(...depths) >= 2)
  }
})
