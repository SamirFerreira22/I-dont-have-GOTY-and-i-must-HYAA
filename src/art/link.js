import * as T from 'three'
import { bake, piece, pole, rock } from './shapes.js'

const skin = 0xffc28b,
  blush = 0xd97852,
  green = 0x4e9c38,
  forest = 0x206336
const hair = 0xffbf37,
  honey = 0xe18a1f,
  gold = 0xffd044,
  leather = 0x853e23,
  bark = 0x512b22

// Cada seção define altura, centro (x, z) e raios (x, z), da base ao topo.
function sculpt(group, color, sections, sides = 10) {
  const vertices = [],
    indices = []
  for (const [y, x, z, rx, rz] of sections) {
    const offset = vertices.length / 3
    for (let j = 0; j < sides; j++) {
      const a = (j * Math.PI * 2) / sides
      vertices.push(x + rx * Math.sin(a), y, z + rz * Math.cos(a))
      if (!offset) continue
      const i = offset + j,
        k = offset + ((j + 1) % sides)
      indices.push(i - sides, k - sides, i, k - sides, k, i)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  piece(group, geometry, color)
}

function head() {
  const model = new T.Group(),
    face = new T.Group()
  face.rotation.y = 0.91
  face.rotation.z = -0.045
  face.position.set(18, 38, 0)
  model.add(face)
  sculpt(
    face,
    skin,
    [
      [-11.2, 0, 6, 0, 0],
      [-10.7, 0, 5.1, 4.3, 3.9],
      [-8.4, 0, 3.1, 7.5, 7.35],
      [-5, 0, 1.1, 10.3, 10.2],
      [-1.5, 0, 0, 11.4, 11.4],
      [3, 0, 0, 11.9, 11.6],
      [8, 0, 0, 10.8, 9.6],
      [12, 0, 0, 6, 5],
      [13, 0, 0, 0, 0],
    ],
    18,
  )
  rock(face, skin, [0, -3.3, 11.36], [1, 1.2, 1.52])
  rock(face, 0x994824, [0, -6.7, 10.94], [1.97, 0.2, 0.19], 1).rotation.z = -0.08
  for (const side of [-1, 1]) {
    const eye = new T.Group()
    eye.position.set(side * 4.57, -0.73, 10.44)
    eye.scale.set(0.94, 0.94, 0.8)
    eye.rotation.y = side * 0.42
    face.add(eye)
    rock(eye, 0x4b2d27, [0, 0.23, 0.03], [2.83, 3.21, 0.62], 1).rotation.z = side * 0.13
    rock(eye, 0xfff8e9, [0, -0.05, 0.15], [2.72, 3.15, 0.69], 1)
    rock(eye, 0x142856, [0.28, 0.04, 0.56], [1.94, 2.9, 0.7], 1)
    rock(eye, 0x178edc, [0.24, -0.33, 0.8], [1.72, 2.38, 0.58], 1)
    rock(eye, 0x64e6ff, [0.25, -1.34, 1], [1.28, 1.21, 0.39], 1)
    rock(eye, 0x121932, [0.55, 0.05, 1.14], [1.17, 1.95, 0.42], 1)
    rock(eye, 0xffffff, [-0.17, 1.39, 1.59], [0.59, 0.68, 0.22], 1)
    rock(eye, 0xf2fdff, [0.98, -1.3, 1.56], [0.27, 0.28, 0.18])
    pole(eye, 0x773c1b, [-side * 2.4, 3.43, 0.6], [side * 1.4, 4.75, 0.35], 0.51, 0.71, 6)
    pole(eye, 0x773c1b, [side * 1.4, 4.75, 0.35], [side * 3, 4.27, 0], 0.7, 0.06, 6)
    sculpt(
      face,
      skin,
      [
        [-5.7, side * 11, 0, 0, 0],
        [-3.3, side * 12, 0, 2.8, 2],
        [0, side * 13, -0.8, 3.5, 2.2],
        [3.6, side * 16, -2, 2.2, 1.3],
        [6.5, side * 19.5, -4.5, 0, 0],
      ],
      7,
    )
    sculpt(
      face,
      blush,
      [
        [-3, side * 12.7, 1.81, 0, 0],
        [0, side * 13.3, 1.15, 1.9, 0.72],
        [4.8, side * 17.3, -1.55, 0, 0],
      ],
      6,
    )
    rock(face, 0xffcf8a, [side * 11.95, -4, 1.47], [1.22, 1.04, 0.75])
  }

  rock(face, honey, [0, 4, -2.1], [13.1, 11.94, 12.55], 1)
  for (let i = 0; i < 5; i++) {
    const x = -11.6 + i * 2.6,
      z = -3.85 - i * 1.82
    sculpt(
      face,
      i % 2 ? honey : hair,
      [
        [-8.4 + (i % 3), x + 1, z - 0.4, 0, 0],
        [-2, x, z, 2.9, 3.1],
        [6, x + 1, z + 0.5, 2.9, 3],
        [10, x + 3, z, 0, 0],
      ],
      6,
    )
  }
  for (const side of [-1, 1]) {
    sculpt(
      face,
      hair,
      [
        [-8.6, side * 9.6, 6.6, 0, 0],
        [-3.2, side * 10.7, 5.7, 1.86, 2.4],
        [6, side * 10, 4.5, 2.85, 3.4],
        [11, side * 6, 3, 1.72, 2.1],
      ],
      7,
    )
    sculpt(
      face,
      honey,
      [
        [-2.7, side * 9.9, 8, 0, 0],
        [4, side * 8.5, 8.2, 3.6, 3.4],
        [9.8, side * 6.3, 6.1, 5.1, 4.5],
        [14.5, side * 3, 3, 0, 0],
      ],
      8,
    )
    sculpt(
      face,
      hair,
      [
        [-0.5, side * 9.55, 9, 0, 0],
        [5.7, side * 7.25, 10.15, 3.1, 2.64],
        [9.3, side * 4.43, 9.28, 4.56, 3.8],
        [12.8, side * 3.62, 6.19, 4.58, 4.5],
        [15.3, side * 3.25, 3.3, 2.26, 2.8],
        [15.5, side * 3, 3, 0, 0],
      ],
      8,
    )
    sculpt(
      face,
      0xffdf70,
      [
        [2, side * 8.6, 11, 0, 0],
        [7, side * 6.56, 12.8, 0.7, 0.54],
        [10.1, side * 4.84, 12.63, 1.12, 0.43],
        [13.48, side * 2.8, 9.64, 0, 0],
      ],
      5,
    )
    sculpt(
      face,
      0xffc444,
      [
        [-1.85, side * 12, 3.3, 0, 0],
        [5, side * 11.13, 4.3, 2.7, 3.2],
        [11.75, side * 7.52, 3.24, 3.25, 3.84],
        [14.95, side * 4.25, 1, 0, 0],
      ],
      7,
    )
  }
  sculpt(model, 0x2b843f, [
    [22, 3, -3.1, 0, 0],
    [27, 3.3, -4, 2.4, 4.3],
    [33, 2.5, -5, 4.1, 6.2],
    [40, 4.7, -3, 6, 9.15],
    [47, 8, -2, 7.1, 11.2],
    [53, 12, -1.2, 7.5, 10],
    [56, 15, -0.6, 6.1, 7.8],
    [57.1, 16, -0.4, 0, 0],
  ])
  sculpt(
    face,
    green,
    [
      [-0.5, 0, -11, 0, 0],
      [4, 0, -7.65, 12, 7.9],
      [8, 0, -5.2, 13.7, 11.1],
      [12, 0, -3.1, 11.9, 10.4],
      [16.5, 0, -2.5, 8, 7.8],
      [18.3, 0, -3, 0, 0],
    ],
    14,
  )
  const band = piece(face, new T.TorusGeometry(12.36, 0.68, 6, 24), bark, 0, 8, -3.42)
  band.rotation.x = Math.PI / 2 - 0.45
  for (let i = 0; i < 8; i++) {
    const a = i * 0.21 - 1.53
    rock(
      face,
      [0xea9834, 0x9a411d, 0xffda67][i % 3],
      [12.6 * Math.sin(a), 8 + 5.52 * Math.cos(a), -3.4 + 11.4 * Math.cos(a)],
      [0.86, 0.83, 0.93],
    )
  }
  return bake(model)
}

function tunic() {
  const body = new T.Group()
  pole(body, skin, [18, 16, 0], [18, 31, 0], 4.4, 4.2)
  sculpt(body, green, [
    [-8, 13, 0, 15, 10],
    [9, 14, 0, 13.6, 9.5],
    [17, 16, 0, 11.4, 8.1],
    [21, 17, 0, 6, 5],
    [21, 17, 0, 0, 0],
  ])
  pole(body, forest, [17, 19, 0], [17, 25.46, 0], 7, 8.9, 9)
  rock(body, 0x61ae35, [14, 21.4, 6.2], [8.7, 3.88, 4.6]).rotation.z = -0.45
  pole(body, bark, [23, -4, 10], [8, 20, 12], 1.96)
  pole(body, leather, [23, -4, 10.6], [8, 20, 12.7], 1.59)
  pole(body, gold, [18.2, 4.3, 12.6], [17.58, 5.57, 12.91], 2.16)
  pole(body, leather, [19, 3.47, 13.7], [18.22, 4.9, 14.04], 1.14)
  return bake(body)
}

const tips = [-1, 1].map((side) => new T.Vector3(48 + side * 5.92, 41 - side * 1.78, side * 4.72))

function arms() {
  const model = new T.Group()
  pole(model, skin, [24, 15, -3], [46, 25, -2], 3.5, 2.14, 10)
  pole(model, green, [18, 14, -3], [33, 18.8, -2], 6.2, 4.6, 10)
  pole(model, forest, [31.4, 18.28, -2], [33, 18.8, -2], 4.8, 4.72)
  pole(model, leather, [41, 22.65, -2], [43, 23.64, -2], 2.67, 2.52)
  rock(model, skin, [47.1, 25.5, -1.8], [3.4, 3.85, 2.6], 1)
  pole(model, bark, [48.4, 19.7, 0], [48, 31.6, 0], 1.37, 1.68)
  pole(model, 0xc07b31, [48.4, 20.5, 0], [48, 31.6, 0], 1.46, 1.56)
  for (const point of tips) {
    const side = Math.sign(point.z)
    const joint = [48 + side * 4.82, 36, side * 3.65]
    const tip = point.toArray()
    pole(model, leather, [48, 31.1, 0], joint, 1.7, 1.32)
    rock(model, leather, joint, [1.46, 1.53, 1.49])
    pole(model, 0xb76926, joint, tip, 1.34, 1.02)
    pole(model, 0xdd3521, tip, [tip[0], tip[1] - 2, tip[2]], 1.44, 1.35)
    rock(model, gold, tip, [1.47, 1.18, 1.44])
  }
  pole(model, gold, [48, 29.4, 0], [48, 30.6, 0], 1.76)
  for (let i = 0; i < 4; i++) rock(model, skin, [49, 23.4 + i * 1.4, 1.23], [1.73, 0.86, 1.25], 1)
  rock(model, skin, [46.89, 27.8, 1.27], [1.45, 1.88, 1.24], 1).rotation.z = -0.5

  rock(model, green, [10, 13, 8.5], [7.1, 7.1, 6.3], 1)
  pole(model, green, [11, 14, 9], [5.2, 3.6, 12], 7, 5.8, 10)
  pole(model, forest, [6.4, 5.75, 11.4], [5.2, 3.6, 12], 6.06, 6.03, 10)
  rock(model, skin, [6.2, 3.5, 14.2], [5.2, 5.2, 5.2], 1)
  pole(model, skin, [6.2, 3.5, 15.2], [26.8, 25.9, 13.7], 4.59, 2.54, 10)
  pole(model, leather, [19.5, 18.05, 14.27], [23.2, 22.03, 13.99], 3.85, 3.49)
  pole(model, gold, [22.7, 21.59, 13.98], [23.4, 22.4, 13.91], 3.65, 3.61)
  rock(model, skin, [26.8, 26.1, 13.7], [3.92, 3.8, 3.33], 1)
  for (let i = 0; i < 3; i++) rock(model, skin, [28.96, 25.4 + i * 1.48, 15], [1.83, 1.08, 1.69], 1)
  rock(model, skin, [26.83, 28.02, 15.52], [1.31, 2.15, 1.15], 1).rotation.z = -0.45
  return bake(model)
}

function fairy() {
  const light = new T.Group()
  const core = new T.Mesh(new T.IcosahedronGeometry(1.64, 1), new T.MeshBasicMaterial({ color: 0xffffff }))
  light.add(core)
  const wings = new T.Group()
  const material = new T.MeshBasicMaterial({ color: 0xd9ffff, transparent: true, opacity: 0.81 })
  for (const side of [-1, 1]) {
    for (const upper of [true, false]) {
      const wing = new T.Mesh(new T.SphereGeometry(1, 7, 5), material)
      wing.scale.set(upper ? 0.95 : 0.75, upper ? 2.8 : 1.63, 0.3)
      wing.position.set(side * 1.83, upper ? 2.77 : -0.71, 0)
      wing.rotation.z = side * (upper ? -0.57 : 1.22)
      wings.add(wing)
    }
  }
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')
  const aura = ctx.createRadialGradient(64, 64, 12, 64, 64, 64)
  aura.addColorStop(0, '#a6faff')
  aura.addColorStop(0.4, '#229cffa6')
  aura.addColorStop(1, '#006aff00')
  ctx.fillStyle = aura
  ctx.fillRect(0, 0, 128, 128)
  const sprite = new T.Sprite(
    new T.SpriteMaterial({ map: new T.CanvasTexture(canvas), depthWrite: false, blending: T.AdditiveBlending }),
  )
  sprite.scale.set(14, 14, 1)
  light.add(sprite, wings)
  light.animate = (t) => {
    light.position.set(36.9 + Math.cos(t * 1.64) * 1.35, 51 + Math.sin(t * 2.5) * 1.2, 6)
    wings.rotation.y = Math.sin(t * 19) * 0.88
  }
  return light
}

export function youngLink() {
  const actor = new T.Group()
  const face = head(),
    hands = new T.Group()
  const navi = fairy()
  const seed = rock(hands, 0x784225, [29, 28, 13], [1.54, 1.52, 1.43])
  const axis = new T.Vector3(0, 1, 0),
    direction = new T.Vector3()
  const bands = tips.map(() => pole(hands, 0xffb831, [0, 0, 0], [0, 1, 0], 0.35))
  hands.add(arms())
  actor.add(face, tunic(), hands, navi)
  actor.animate = (t, aim, shot) => {
    face.position.y = Math.sin(t * 2) * 0.28 + aim * 0.64
    hands.position.y = Math.cos(t * 2) * 0.22 + aim * 2
    hands.position.x = -shot * 0.62
    navi.animate(t)
    seed.visible = shot < 0.12
    seed.position.set(29 + 19 * shot, 28 + 13 * shot, 13 - 13 * shot)
    bands.forEach((band, i) => {
      direction.subVectors(seed.position, tips[i])
      band.position.lerpVectors(tips[i], seed.position, 0.5)
      band.scale.y = direction.length()
      band.quaternion.setFromUnitVectors(axis, direction.normalize())
    })
  }
  return actor
}
