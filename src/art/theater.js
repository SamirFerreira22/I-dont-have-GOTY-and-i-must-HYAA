import * as T from 'three'
import { bake, piece, pole, rock } from './shapes.js'

function panel(group, width, height, x, y, z, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = Math.round((canvas.width * height) / width)
  const ctx = canvas.getContext('2d')
  ctx.scale(1536 / 1000, 1536 / 1000)
  draw(ctx, (1000 * height) / width)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mesh = new T.Mesh(new T.PlaneGeometry(width, height), new T.MeshBasicMaterial({ map }))
  mesh.position.set(x, y, z)
  group.add(mesh)
  return mesh
}

function glow(ctx, x, y, size, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, size)
  g.addColorStop(0, color)
  g.addColorStop(1, color.slice(0, 7) + '00')
  ctx.fillStyle = g
  ctx.fillRect(x - size, y - size, size * 2, size * 2)
}

function screen(ctx, h) {
  ctx.fillStyle = '#140f3d'
  ctx.fillRect(0, 0, 1000, h)
  glow(ctx, 500, h, 640, '#d13537')
  for (const side of [-1, 1]) {
    glow(ctx, 500 + side * 495, 210, 360, '#7525da')
    for (let i = 0; i < 13; i++) {
      const x = 500 + side * (65 + i * 67)
      ctx.beginPath()
      ctx.moveTo(500 + side * 60, h * 1.14)
      ctx.lineTo(x, 0)
      ctx.lineTo(x + side * 49, 0)
      ctx.fillStyle = i % 2 ? '#ff365042' : '#190f459e'
      ctx.fill()
    }
  }
  for (const r of [160, 166, 198, 200, 250, 310, 385, 470]) {
    ctx.beginPath()
    ctx.arc(500, h * 0.7, r, 0, Math.PI * 2)
    ctx.strokeStyle = r < 210 ? '#ffcc6b' : '#ff976766'
    ctx.lineWidth = r === 160 ? 4 : 1.5
    ctx.stroke()
  }
  for (let i = 0; i < 460; i++) {
    const a = T.MathUtils.seededRandom()
    ctx.fillStyle = a < 0.6 ? '#ffb677a0' : '#fff7dc'
    ctx.fillRect(1000 * T.MathUtils.seededRandom(), h * T.MathUtils.seededRandom(), a * 3, a * 3)
  }
}

function awards(ctx, h) {
  const y = h / 2 + 101
  const gold = ctx.createLinearGradient(0, y - 207, 0, y + 4)
  gold.addColorStop(0, '#fffbd2')
  gold.addColorStop(0.38, '#ffcf48')
  gold.addColorStop(0.49, '#fff0a2')
  gold.addColorStop(0.53, '#d97b08')
  gold.addColorStop(0.88, '#ffc432')
  gold.addColorStop(1, '#fff0a0')
  ctx.textAlign = 'center'
  ctx.font = '900 290px Arial, sans-serif'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = '#210e31'
  ctx.lineWidth = 30
  ctx.strokeText('GOTY', 500, y + 7)
  ctx.strokeStyle = '#9f4809'
  ctx.lineWidth = 12
  ctx.strokeText('GOTY', 500, y + 9)
  ctx.strokeStyle = '#fff2b0'
  ctx.lineWidth = 5
  ctx.strokeText('GOTY', 500, y)
  ctx.fillStyle = gold
  ctx.fillText('GOTY', 500, y)
}

function marquee(ctx, h) {
  ctx.fillStyle = '#140f3d'
  ctx.fillRect(0, 0, 1000, h)
  glow(ctx, 820, 0, 640, '#5b2494')
  glow(ctx, 110, h, 625, '#49229c')
  ctx.strokeStyle = '#faba65'
  ctx.lineWidth = 6
  ctx.strokeRect(11, 11, 978, h - 22)
  ctx.strokeStyle = '#ff905b66'
  ctx.strokeRect(28, 28, 944, h - 56)
  ctx.fillStyle = '#ffcf64'
  const star = new Path2D('M0 -45 L10 -10 47 0 10 10 0 45 -10 10 -47 0 -10 -10 Z')
  for (const y of [h * 0.18, h * 0.82]) {
    ctx.save()
    ctx.translate(500, y)
    ctx.fill(star)
    ctx.fillRect(-295, -4, 225, 8)
    ctx.fillRect(70, -4, 225, 8)
    ctx.restore()
  }
  awards(ctx, h)
}

function floor(ctx, h) {
  ctx.fillStyle = '#10102e'
  ctx.fillRect(0, 0, 1000, h)
  ctx.save()
  ctx.scale(1, 2)
  for (const [x, color] of [
    [250, '#3851c8'],
    [370, '#a02aa6'],
    [500, '#9d354e'],
    [630, '#a02aa6'],
    [750, '#3851c8'],
  ]) {
    glow(ctx, x, 110, 153, color)
  }
  ctx.restore()
  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = i % 2 ? '#0b0b2514' : '#ffffff05'
    ctx.fillRect(20 * i, 0, 19.6, h)
  }
  ctx.strokeStyle = '#e8d1ff1d'
  for (let i = 0; i < h; i += 30) {
    ctx.beginPath()
    ctx.moveTo(0, i)
    ctx.lineTo(1000, i)
    ctx.stroke()
  }
  for (const r of [115, 119, 166, 218, 224, 254, 289, 294]) {
    ctx.beginPath()
    ctx.arc(500, 166, r, 0, Math.PI * 2)
    ctx.strokeStyle = r === 119 || r === 224 ? '#ffc270' : '#ccc5ff6e'
    ctx.lineWidth = r === 224 ? 2.2 : 0.96
    ctx.shadowColor = '#ff9856'
    ctx.shadowBlur = 6
    ctx.stroke()
  }
}

function lights(group) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  ctx.scale(1, 2)
  glow(ctx, 128, 34, 33, '#ffffff')
  for (let i = 0; i < 11; i++) {
    const width = 28 + i * 7
    const g = ctx.createLinearGradient(0, 34, 0, 256)
    g.addColorStop(0, '#ffffff23')
    g.addColorStop(1, '#ffffff00')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(126, 34)
    ctx.lineTo(128 - width, 256)
    ctx.lineTo(128 + width, 256)
    ctx.lineTo(130, 34)
    ctx.fill()
  }
  const map = new T.CanvasTexture(canvas)
  const geometry = new T.PlaneGeometry(7, 13).translate(0, -4.8, 0)
  const beams = []
  for (const side of [-1, 1]) {
    for (const [x, y, z, tilt, color] of [
      [14.6, 10.34, -9, -0.44, 0x74bdff],
      [9.2, 10.34, -9, -0.48, 0xffab57],
      [7.75, 9.2, -12, -0.49, 0xff63b0],
      [5.85, 9, -12, 0.43, 0x83baff],
      [3.28, 8.8, -12, 0.08, 0xffdd98],
    ]) {
      const beam = new T.Mesh(
        geometry,
        new T.MeshBasicMaterial({
          map,
          color,
          transparent: true,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      )
      beam.position.set(side * x, y, z)
      beam.userData.tilt = side * tilt
      group.add(beam)
      beams.push(beam)
    }
  }
  return beams
}

export function theater(scene) {
  T.MathUtils.seededRandom(26)
  scene.background = new T.Color(0x090925)
  const group = new T.Group(),
    hall = new T.Group()
  scene.add(group)
  const box = (color, x, y, z, w, h, d) => piece(hall, new T.BoxGeometry(w, h, d), color, x, y, z)
  const navy = 0x121338,
    plum = 0x381c5e,
    strip = 0xffbb50
  panel(group, 50, 32, 0, -0.01, -5, floor).rotation.x = -Math.PI / 2
  panel(group, 23.6, 10.4, 0, 6.2, -17.5, screen)
  const title = panel(group, 9.6, 4.4, 0, 6.57, -17.43, awards)
  title.material.transparent = true
  for (let i = 0; i < 5; i++) {
    const y = i * 0.28,
      z = -11.5 - i * 1.15
    box(navy, 0, y, z, 29, 0.41, 1.2)
    box(i % 2 ? 0xff784d : strip, 0, y + 0.14, z + 0.61, 29, 0.065, 0.04)
  }
  for (let i = 0; i < 114; i++) {
    const a = (i * Math.PI) / 113
    for (const r of [10.8, 11.75]) {
      const x = r * Math.cos(a),
        z = -16 + r * Math.sin(a),
        y = 9.8 + 0.47 * Math.sin(a)
      pole(hall, plum, [x, y, z], [r * Math.cos(a + 0.03), y, -16 + r * Math.sin(a + 0.03)], 0.13)
      if (i % 2 === 0) rock(hall, i % 4 ? strip : 0xfff3ed, [x, y - 0.17, z], [0.115, 0.12, 0.13])
    }
  }

  for (const side of [-1, 1]) {
    panel(group, 7.65, 5.05, side * 14.73, 7.1, -16.25, marquee).rotation.y = -side * 0.29
    for (let i = 0; i < 9; i++) {
      const x = side * (11.1 + i * 1.1)
      box(i % 2 ? plum : navy, x, 6, -18.7, 1.1, 13, 0.65)
      box(i % 2 ? 0xce3c7c : strip, x, 6, -18.32, 0.075, 13, 0.1)
    }
    for (const r of [0, 1, 2]) {
      const x = side * (8.8 + r * 0.46)
      box(plum, x, 5.94, -14.75, 0.32, 9, 0.42)
      box(r === 1 ? 0xff4666 : strip, x, 5.94, -14.5, 0.085, 9, 0.12)
    }
    for (let i = 0; i < 10; i++) {
      const x = side * (8.1 + i * 0.98)
      box(navy, x, 3.26, -15.35, 0.94, 0.82, 0.46)
      rock(hall, i % 3 ? 0xffb547 : 0xffecb1, [x, 3.25, -15.07], [0.18, 0.18, 0.13])
    }
    for (let row = 0; row < 7; row++) {
      const y = 1.36 - row * 0.24,
        z = -16.1 + row * 1.05
      box(navy, side * 16.1, y - 0.1, z, 14, 0.45, 1.25)
      for (let i = 0; i < 12; i++) {
        const x = side * (9.7 + i * 0.99 + (row % 2) * 0.35)
        box(0x77244d, x, y + 0.43, z, 0.91, 0.96, 0.34)
        const h = y + 1.13 + T.MathUtils.seededRandom() * 0.38
        pole(hall, i % 3 ? 0x1c1943 : 0x392255, [x, y + 0.12, z + 0.31], [x, h - 0.2, z + 0.31], 0.4, 0.33, 6)
        rock(hall, [0x975069, 0x412445, 0xe98862, 0x523361][(i + row) % 4], [x, h, z + 0.31], [0.29, 0.35, 0.3])
        rock(hall, 0x1c1435, [x, h + 0.14, z + 0.27], [0.32, 0.26, 0.34])
        if ((i + row * 2) % 5 === 0) box(0x91ecff, x + 0.17, h - 0.23, z + 0.59, 0.14, 0.2, 0.08)
      }
    }
  }
  group.add(bake(hall))
  const beams = lights(group)
  group.animate = (time, menu) => {
    title.visible = !menu
    title.scale.x = Math.min(1.23, 1 / group.scale.x)
    beams.forEach((beam, i) => {
      beam.rotation.z = beam.userData.tilt + Math.sin(time * 0.74 + i) * 0.14
    })
  }
  return group
}
