import { test } from 'node:test'
import assert from 'node:assert/strict'
import { advance, newRound, shoot, hitZone } from '../src/game/round.js'

test('o centro vale o dobro e o terceiro acerto inicia o combo', () => {
  const round = newRound()
  assert.equal(shoot(round, 'body'), 100)
  assert.equal(shoot(round, 'center'), 200)
  assert.equal(shoot(round, 'center'), 400)
  assert.equal(round.score, 700)
})

test('o bônus triplica a figura e o centro com o combo, sem alterar o próximo acerto', () => {
  const round = newRound()
  assert.equal(shoot(round, 'body', true), 300)
  assert.equal(shoot(round, 'center'), 200)
  assert.equal(shoot(round, 'center', true), 1200)
  assert.equal(shoot(round, 'body'), 200)
  assert.equal(round.score, 1900)
})

test('o multiplicador tem limite e um erro interrompe a sequência', () => {
  const round = newRound()
  for (let i = 0; i < 18; i++) shoot(round, 'body')
  assert.equal(round.multiplier, 5)
  assert.equal(shoot(round), 0)
  assert.equal(shoot(round, 'body'), 100)
  assert.equal(round.shots, 20)
  assert.equal(round.hits, 19)
})

test('só os acertos aceleram os alvos e o HYAA pesa o dobro, mesmo com bônus', () => {
  const round = newRound()
  advance(round, 16)
  shoot(round)
  assert.equal(round.speed, 100)
  shoot(round, 'body')
  assert.equal(round.speed, 101)
  advance(round, 1)
  shoot(round, 'center', true)
  shoot(round)
  assert.equal(round.speed, 103)
  assert.equal(round.targetTime, 17.01)
  advance(round, 1)
  assert.ok(Math.abs(round.targetTime - 18.04) < 1e-9)
  assert.equal(round.time, 42)
})

test('a velocidade para em 1,4× e o cronômetro dura 60 segundos', () => {
  const round = newRound()
  for (let i = 0; i < 100; i++) shoot(round, 'center')
  assert.equal(round.speed, 140)
  advance(round, 59)
  assert.equal(round.time, 1)
  advance(round, 2)
  assert.equal(round.time, 0)
  assert.equal(round.targetTime, 84)
  assert.equal(newRound().speed, 100)
})

test('o placar fica congelado depois da partida', () => {
  const round = newRound()
  round.time = 0
  const before = { ...round }
  assert.equal(shoot(round, 'center'), 0)
  assert.deepEqual(round, before)
})

test('a mira usa a opacidade e a posição do centro na textura', () => {
  const pixels = { width: 200, height: 250, data: new Uint8Array(200 * 250 * 4) }
  pixels.data.fill(255, 4 * 100 * 200)
  assert.equal(hitZone(0.5, 0.268, pixels), 'center')
  assert.equal(hitZone(0.7, 0.268, pixels), 'body')
  assert.equal(hitZone(0.5, 0.9, pixels), undefined)
  assert.equal(hitZone(1, 0.5, pixels), undefined)
})
