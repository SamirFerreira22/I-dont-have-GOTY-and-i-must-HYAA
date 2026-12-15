import { test } from 'node:test'
import assert from 'node:assert/strict'
import { advance, newRound, shoot, hitZone } from '../src/game/round.js'

test('cada acerto soma um ao combo e o terceiro dobra o multiplicador', () => {
  const round = newRound()
  assert.equal(shoot(round, 'body'), 100)
  assert.equal(round.streak, 1)
  assert.equal(round.multiplier, 1)
  assert.equal(shoot(round, 'center'), 200)
  assert.equal(round.streak, 2)
  assert.equal(shoot(round, 'body'), 200)
  assert.equal(round.streak, 3)
  assert.equal(round.multiplier, 2)
  assert.equal(round.score, 500)
})

test('o bônus triplica a figura e o centro com o combo, sem alterar o próximo acerto', () => {
  const round = newRound()
  assert.equal(shoot(round, 'body', true), 300)
  assert.equal(shoot(round, 'center'), 200)
  assert.equal(shoot(round, 'center', true), 1200)
  assert.equal(shoot(round, 'body'), 200)
  assert.equal(round.score, 1900)
})

test('o multiplicador tem limite e um erro desconta pontos e interrompe o combo', () => {
  const round = newRound()
  for (let i = 0; i < 18; i++) shoot(round, 'body')
  assert.equal(round.streak, 18)
  assert.equal(round.multiplier, 5)
  const score = round.score
  assert.equal(shoot(round), -50)
  assert.equal(round.score, score - 50)
  assert.equal(round.streak, 0)
  assert.equal(round.multiplier, 1)
  assert.equal(shoot(round, 'body'), 100)
  assert.equal(round.streak, 1)
  assert.equal(round.shots, 20)
  assert.equal(round.hits, 19)
})

test('um erro desconta somente os pontos disponíveis até o mínimo de zero', () => {
  const round = newRound()
  round.score = 25
  assert.equal(shoot(round), -25)
  assert.equal(round.score, 0)
  assert.equal(shoot(round), 0)
  assert.equal(round.score, 0)
  assert.equal(round.shots, 2)
  assert.equal(round.hits, 0)
})

test('os alvos começam mais devagar e aceleram com os acertos', () => {
  const round = newRound()
  advance(round, 10)
  shoot(round)
  assert.equal(round.speed, 70)
  assert.equal(round.targetTime, 7)
  shoot(round, 'body')
  assert.equal(round.speed, 71)
  advance(round, 10)
  assert.equal(round.targetTime, 14.1)
  shoot(round, 'center', true)
  shoot(round)
  assert.equal(round.speed, 73)
  advance(round, 10)
  assert.equal(round.targetTime, 21.4)
  assert.equal(round.time, 30)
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
  assert.equal(newRound().speed, 70)
})

test('o placar fica congelado depois da partida', () => {
  const round = newRound()
  round.time = 0
  const before = { ...round }
  assert.equal(shoot(round, 'center'), 0)
  assert.equal(shoot(round), 0)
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
