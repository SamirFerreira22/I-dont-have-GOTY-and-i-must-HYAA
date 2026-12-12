import * as T from 'three'
import { landmarks } from './landmarks.js'
import { bake, pole, rock, piece } from './shapes.js'

const random = T.MathUtils.seededRandom

function sky() {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 1024
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createLinearGradient(0, 0, 0, 440)
  gradient.addColorStop(0, '#249bde')
  gradient.addColorStop(0.68, '#74def9')
  gradient.addColorStop(1, '#f5ffe7')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 2048, 1024)
  for (let i = 0; i < 31; i++) {
    const x = random() * 2048
    const y = random() * 315 + 50
    const w = random() * 130 + 40
    ctx.fillStyle = i % 3 ? '#ffffffae' : '#e1ffff88'
    ctx.beginPath()
    for (let j = -3; j <= 3; j++) {
      ctx.ellipse(x + (j * w) / 4, y, w / 3, w * (4 - Math.abs(j)) * random() * 0.09, 0, Math.PI, Math.PI * 2)
    }
    ctx.closePath()
    ctx.fill()
  }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

function tree(group, x, z, h) {
  const wood = 0x674134
  pole(group, wood, [x, -0.1, z], [x + 0.4, h * 0.75, z], h * 0.085, h * 0.029)
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4
    const dx = Math.sin(a) * h * 0.28
    const dz = Math.cos(a) * h * 0.26
    const y = h * (0.56 + i * 0.05)
    pole(group, wood, [x + 0.2, y * 0.56, z], [x + dx, y, z + dz], 0.037 * h, 0.018 * h)
    rock(
      group,
      [0x17604b, 0x207347, 0x368539, 0x509e2d, 0x6bb928, 0x9ac928, 0x9ac928][i],
      [x + dx, y, z + dz],
      [h * 0.31, h * 0.21, h * 0.27],
    ).rotation.y = a
  }
}

function flags(group, side) {
  const point = (t) => [side * (5.4 + t * 11), 4.77 + 3.8 * t - 1.12 * Math.sin(t * Math.PI), -8 + t * 6]
  const [x, y, z] = point(0)
  pole(group, 0x733a22, [x, 0, z], [x, y + 0.36, z], 0.102)
  rock(group, 0xffbb27, [x, y + 0.39, z], [0.19, 0.23, 0.19])
  for (let i = 0; i < 15; i++) {
    const a = point(i / 15),
      b = point((i + 1) / 15)
    pole(group, 0x573828, a, b, 0.021)
    const geo = new T.BufferGeometry()
    const tip = point((i + 0.6) / 15)
    tip[1] -= 0.83
    tip[2] += 0.22
    const l = point((i + 0.1) / 15),
      r = point((i + 0.9) / 15)
    const vertices = side === 1 ? [...l, ...tip, ...r] : [...r, ...tip, ...l]
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    piece(group, geo, [0xef3742, 0xffc126, 0x09aaa0][i % 3])
  }
}

export function valley(scene) {
  random(197)
  scene.background = sky()
  scene.fog = new T.FogExp2(0xabeaff, 0.0135)
  const field = new T.Group()
  const castle = landmarks()
  castle.position.x = 19.8
  field.add(castle)
  for (let i = -10; i <= 10; i++) {
    const h = 7 + random() * 13
    const x = i * 9
    pole(field, 0x4887aa, [x, -5, -69], [x + 3, h, -69], 20, 0.3, 6)
    if (h > 17) pole(field, 0xe4ffff, [x + 2.4, h * 0.78, -69], [x + 3, h + 0.5, -69], 4.4, 0, 6)
    rock(field, 0x33928b, [x, -4, -52], [17, 7 + random() * 6, 15])
  }

  piece(field, new T.PlaneGeometry(180, 150), 0x80bf31, 0, -0.05, -15).rotation.x = -Math.PI / 2
  for (let i = 0; i < 85; i++) {
    const x = random() * 65 - 32,
      z = -14 - random() * 23
    const h = (3 + random() * 5) * (x > 4 && x < 19 ? 0.72 : 0.91)
    pole(field, 0x5f3c30, [x, 0, z], [x, h * 0.7, z], 0.22)
    for (let j = 0; j < 3; j++) {
      pole(
        field,
        [0x0a645b, 0x138056, 0x339449][j],
        [x, h * (0.16 + j * 0.18), z],
        [x, h * (0.68 + j * 0.18), z],
        h * (0.21 - j * 0.03),
        0,
        7,
      )
    }
  }

  for (const side of [-1, 1]) {
    flags(field, side)
    for (const [x, z, h] of [
      [12, -4, 7],
      [19, -12, 10],
      [23, -19, 11],
      [7.1, 3.5, 8.6],
      [10, 0, 8.4],
    ]) {
      tree(field, (x + (side > 0 ? 1.74 : 0)) * side, z, h + random())
    }
  }
  for (let i = -14; i <= 14; i++) {
    const x = 1.65 * i,
      z = -10 + Math.abs(i) * 0.12
    pole(field, 0x96562b, [x, -0.1, z], [x, 1.4, z], 0.14, 0.13, 5)
    pole(field, 0xfab753, [x, 1.21, z], [x, 1.29, z], 0.145, 0.145, 5)
    for (const y of [0.42, 1.02]) {
      piece(field, new T.BoxGeometry(1.78, 0.2, 0.17), 0xc07b3d, x + 0.8, y, z - 0.08).rotation.y =
        -0.145 * Math.sign(i)
    }
  }
  for (let i = 0; i < 165; i++) {
    const x = random() * 45 - 22,
      z = -10.9 - random() * 2
    rock(field, [0x468d28, 0x84b41e, 0x106d43][i % 3], [x, 0.42, z], [1.5, 0.71 + random() * 1.4, 1.4])
  }

  for (let i = 0; i < 100; i++) {
    const z = random() * 18 - 10
    const x = Math.sin(z * 0.63) * 1.25 + random() * 1.3
    rock(field, i % 4 ? 0xe9ac57 : 0xf1bc68, [x, 0, z], [2.1, 0.025 + random() * 0.012, 1.55])
  }
  for (let i = 0; i < 270; i++) {
    const z = random() * 19 - 10,
      x = random() * 27 - 13.5
    if (Math.abs(x - Math.sin(z * 0.63) * 1.25 - 0.65) < 2) continue
    rock(field, i % 3 ? 0x63aa31 : 0xaacc31, [x, -0.03, z], [1.35, 0.062, 0.49])
    for (let j = -1; j <= 1; j++) {
      pole(
        field,
        j ? 0x639923 : 0x497d34,
        [x + j * 0.045, 0, z],
        [x + j * 0.15, 0.09 + random() * 0.2, z],
        0.042,
        0,
        4,
      )
    }
    if (i % 3 === 0) {
      pole(field, 0x51821d, [x, 0, z], [x, 0.22, z], 0.016)
      rock(field, [0xfffaf5, 0xffc40d, 0xff6435][(i % 7) % 3], [x, 0.25, z], [0.105, 0.1, 0.105])
    }
  }
  for (let i = 0; i < 65; i++) {
    const z = random() * 18 - 10
    const x = (i % 2 ? 1 : -1) * (7.4 + random() * 4 - z * 0.42)
    const size = 0.35 + random() * 0.81
    rock(field, [0x87968a, 0x509120, 0x298227, 0x84b519][i % 4], [x, 0.15, z], [1.6 * size, size, size * 1.2])
  }
  for (let i = 0; i < 48; i++) {
    const x = random() * 12 - 6,
      z = random() * 8
    const nearPath = Math.abs(x - Math.sin(z * 0.63) * 1.25 - 0.65) < 1.95
    if (nearPath) {
      rock(field, i % 2 ? 0xc98437 : 0xffdf83, [x, 0.044, z], [0.12, 0.027, 0.08])
    } else {
      const y = 0.16 + random() * 0.23
      pole(field, 0x337525, [x, 0, z], [x, y, z], 0.015, 0.015, 4)
      for (let j = 0; j < 5; j++) {
        rock(
          field,
          i % 2 ? 0xfff8de : 0xffaf1d,
          [x + 0.076 * Math.cos(j * 1.257), y + 0.076 * Math.sin(j * 1.257), z],
          [0.06, 0.065, 0.054],
        )
      }
      rock(field, 0xff6f00, [x, y, z + 0.05], [0.065, 0.065, 0.04])
    }
  }
  const backdrop = bake(field)
  scene.add(backdrop)
  return backdrop
}
