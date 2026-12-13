import { createScene } from './game/scene.js'
import { advance, newRound, shoot } from './game/round.js'
import { enableSound, tone, feedback } from './ui/feedback.js'

const $ = (selector) => document.querySelector(selector)
const main = $('main'),
  canvas = $('#game'),
  dialog = $('dialog'),
  motionButton = $('#motion')
const pointer = { x: innerWidth / 2, y: innerHeight / 2 }
const keys = new Set()
const introDuration = 1.15
let game,
  round = newRound(),
  mode = 'menu',
  intro = 0,
  motion = true,
  sound = true,
  best = 0
try {
  best = Number(localStorage.getItem('hyaa.record')) || 0
  motion = localStorage.getItem('hyaa.motion') !== 'off'
} catch {}

function syncMotion() {
  main.dataset.motion = motion ? 'on' : 'off'
  motionButton.ariaPressed = String(motion)
}

function hud() {
  const menu = mode === 'menu'
  $('#label').textContent = menu ? 'Recorde' : 'Pontos'
  $('#points').textContent = (menu ? best : round.score).toLocaleString('pt-BR')
  $('#combo').textContent = round.multiplier > 1 ? 'Combo ' + round.multiplier + '×' : ''
  const seconds = Math.ceil(round.time)
  $('#timer').textContent = seconds === 60 ? '1:00' : '0:' + String(seconds).padStart(2, '0')
  $('#timer').classList.toggle('low', seconds <= 10)
}

function screen(next) {
  mode = next
  main.dataset.mode = mode
  $('#menu').inert = mode !== 'menu'
  keys.clear()
  $('#aim').hidden = mode !== 'play' || matchMedia('(pointer: coarse)').matches
  if (dialog.open) dialog.close()
  if (mode === 'play' || mode === 'intro') canvas.focus()
  if (mode === 'menu') {
    round = newRound()
    $('#start').focus()
  }
  hud()
}

function start() {
  const animate = mode === 'menu' && motion
  if (sound) {
    enableSound()
    tone([392, 523, 784])
  }
  round = newRound()
  game.start()
  intro = 0
  move(innerWidth / 2, innerHeight / 2)
  screen(animate ? 'intro' : 'play')
  game.render(0, Number(animate), 0, pointer, motion)
}

function showDialog(next) {
  if (next !== 'help') screen(next)
  keys.clear()
  const help = next === 'help',
    end = next === 'end'
  $('#instructions').hidden = !help
  $('#result').hidden = help
  $('#home').hidden = help
  $('#heading').textContent = help ? 'Como jogar' : end ? 'Tempo esgotado!' : 'Pausa'
  $('#continue').textContent = help ? 'Entendi' : end ? 'Jogar de novo' : 'Continuar'
  if (!help) {
    const hits = round.hits === 1 ? '1 acerto' : round.hits + ' acertos'
    const shots = round.shots === 1 ? '1 disparo' : round.shots + ' disparos'
    $('#result').textContent = round.score.toLocaleString('pt-BR') + ' pontos · ' + hits + ' em ' + shots
  }
  if (end) {
    if (sound) tone([659, 523, 392, 523])
    if (round.score > best) {
      best = round.score
      $('#heading').textContent = 'Novo recorde!'
      try {
        localStorage.setItem('hyaa.record', best)
      } catch {}
    }
  }
  dialog.showModal()
}

function move(x, y) {
  pointer.x = Math.max(0, Math.min(x, innerWidth))
  pointer.y = Math.max(0, Math.min(y, innerHeight))
  $('#aim').style.left = pointer.x + 'px'
  $('#aim').style.top = pointer.y + 'px'
}

function fire() {
  if (mode !== 'play') return
  const { x, y } = pointer
  const { zone, bonus } = game.fire(x, y) ?? {}
  const points = shoot(round, zone, bonus)
  feedback(game.origin, x, y, points, zone === 'center', bonus)
  if (sound) {
    if (bonus) tone([784, 988, 1175, 1568])
    else tone(zone === 'center' ? [659, 880, 1319] : points ? [523, 784] : [160, 95])
  }
  hud()
}

$('#audio').onclick = () => {
  sound = !sound
  $('#audio use').setAttribute('href', sound ? '#sound' : '#mute')
  $('#audio').ariaLabel = sound ? 'Desativar som' : 'Ativar som'
  if (sound) {
    enableSound()
    tone([523, 784])
  }
}
$('#help').onclick = () => showDialog('help')
motionButton.onclick = () => {
  motion = !motion
  syncMotion()
  try {
    localStorage.setItem('hyaa.motion', main.dataset.motion)
  } catch {}
}
$('#pause').onclick = () => showDialog('pause')
$('#start').onclick = start
$('#continue').onclick = () => {
  if (mode === 'end') start()
  else if (mode === 'pause') screen('play')
  else dialog.close()
}
$('#home').onclick = () => screen('menu')
dialog.oncancel = (event) => {
  event.preventDefault()
  if (mode === 'end') screen('menu')
  else $('#continue').click()
}
canvas.tabIndex = -1
canvas.onpointermove = (event) => {
  if (mode === 'play') move(event.clientX, event.clientY)
}
canvas.onpointerdown = (event) => {
  if (event.button !== 0 || mode !== 'play') return
  move(event.clientX, event.clientY)
  fire()
}
window.addEventListener('keydown', (event) => {
  if (mode !== 'play' || event.repeat) return
  if (event.code === 'Escape') {
    event.preventDefault()
    showDialog('pause')
  }
  if (event.code.startsWith('Arrow')) {
    keys.add(event.code)
    $('#aim').hidden = false
  }
  if (event.code === 'Space' && event.target.tagName !== 'BUTTON') {
    event.preventDefault()
    fire()
  }
})
window.addEventListener('keyup', (e) => keys.delete(e.code))
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'play') showDialog('pause')
})

let previous
function frame(now) {
  const delta = previous ? (now - previous) / 1000 : 0
  previous = now
  if (mode === 'intro') {
    if (!document.hidden) intro += Math.min(delta, 0.1)
    if (intro >= introDuration) screen('play')
  } else if (mode === 'play') {
    const step = delta * innerHeight * 0.8
    if (keys.size)
      move(
        pointer.x + step * (keys.has('ArrowRight') - keys.has('ArrowLeft')),
        pointer.y + step * (keys.has('ArrowDown') - keys.has('ArrowUp')),
      )
    const seconds = Math.ceil(round.time)
    advance(round, delta)
    if (Math.ceil(round.time) !== seconds) hud()
    if (!round.time) showDialog('end')
  }
  const progress = intro / introDuration
  const menu = mode === 'menu' ? 1 : mode === 'intro' ? 1 - progress ** 2 * (3 - 2 * progress) : 0
  const animate = mode === 'play' || mode === 'menu' || mode === 'intro'
  game.render(animate ? delta : 0, menu, round.targetTime, pointer, motion)
  requestAnimationFrame(frame)
}

syncMotion()
hud()
try {
  game = await createScene(canvas)
  requestAnimationFrame(frame)
  $('#start').disabled = false
  $('#hint').textContent = 'Acerte os alvos em 60 segundos!'
} catch (error) {
  $('#hint').textContent = 'Falha ao iniciar. Verifique o WebGL 2 e recarregue.'
  console.error(error)
}
