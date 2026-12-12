import * as T from 'three'
import { bake, piece, rock, pole } from './shapes.js'

const fur = 0xed5713,
  sun = 0xff8c16,
  white = 0xffedc7,
  dark = 0x361f2a
const teal = 0x079876,
  pine = 0x035553,
  gold = 0xffb617,
  leather = 0x803822

function head() {
  const fox = new T.Group()
  const tuft = (color, a, b, r) => pole(fox, color, a, b, r, 0, 5)
  tuft(dark, [24, 42, -1], [28.6, 57, -3], 6)
  tuft(sun, [24, 41, -0.5], [28, 54, -1.6], 5.9)
  tuft(0xffb368, [25, 42, 1], [27.3, 51, 1], 3.5)
  rock(fox, fur, [18, 37, 0], [12, 11.7, 10.5], 1)
  rock(fox, sun, [22, 37, 0], [9.7, 10, 9], 1)
  tuft(sun, [17, 46, 1], [10.2, 51.7, 1.5], 3.1)
  tuft(fur, [13, 44, 1], [5, 47, 3], 3)
  tuft(fur, [12, 38, 1], [2, 36.3, 1.4], 5)
  tuft(0xc13a15, [13, 35, 2], [2.5, 30.1, 3], 5)
  tuft(white, [15, 32, 4], [6, 27.5, 5], 4.5)
  rock(fox, white, [23, 32.2, 2], [9, 6.2, 7.3], 1)
  rock(fox, white, [30, 33, 0.8], [5.7, 3.6, 4], 1).rotation.z = 0.09
  rock(fox, dark, [34.5, 34.5, 1.4], [1.9, 1.5, 2])
  rock(fox, 0x784132, [32, 31, 4], [2.2, 0.27, 0.27]).rotation.z = 0.15
  rock(fox, dark, [28.3, 37.9, 5.2], [1.5, 2.5, 1.37], 1).rotation.z = 0.08
  rock(fox, 0x25ba9c, [28.6, 37.1, 6], [0.84, 1.23, 0.65])
  rock(fox, 0x171b2c, [29, 37.8, 6], [0.63, 1.3, 0.79])
  rock(fox, 0xffffff, [28.5, 38.3, 6.9], [0.37, 0.41, 0.35])
  pole(fox, dark, [24.2, 41.2, 6.7], [30.5, 39.1, 5.9], 0.2, 0.69, 5)
  tuft(white, [21, 32, 7], [11, 36.2, 9], 4.5)
  tuft(white, [21, 31, 7], [10, 31.6, 8], 4.4)
  tuft(0xffd49b, [21, 30, 6], [12, 26, 8], 3.6)
  tuft(sun, [20, 39, 6], [23, 32.4, 10], 4.7)
  tuft(fur, [16, 39, 6], [15, 33, 11], 4.8)
  tuft(dark, [14, 43, 6], [5.5, 59, 8], 7)
  pole(fox, fur, [13, 41, 6.8], [9, 52, 7.9], 7.3, 3.9, 6)
  tuft(0x812930, [15, 44, 11], [8.6, 55, 11.2], 4.7)
  tuft(0xffba79, [15, 43, 12], [12.8, 50, 12.6], 3.4)
  piece(fox, new T.TorusGeometry(1.8, 0.54, 6, 14), gold, 8.3, 42.9, 11).rotation.y = 0.51
  return bake(fox)
}

function outfit() {
  const body = new T.Group()
  pole(body, pine, [14, -5, 0], [18, 24, 0], 16, 9)
  rock(body, teal, [15, 14, 4], [15, 12, 9], 1)
  pole(body, leather, [3, -2, 13], [23, 20, 11], 2.1)
  pole(body, gold, [13, 9, 13], [13.8, 9.9, 13], 2.4)
  pole(body, leather, [5, 0, 15], [0, 20, 16], 4.3, 4.9)
  pole(body, gold, [0.3, 18.8, 16], [0, 20.3, 16], 5.1)
  for (let i = 0; i < 3; i++) {
    const x = 3 * i - 5
    pole(body, 0xffd790, [x + 3, 20, 16], [x, 32 + i * 1.6, 17], 0.34)
    pole(body, 0xf94e22, [x + 1.2, 27 + i, 17], [x, 32 + i * 1.6, 17], 1.6, 0.8, 4)
  }
  pole(body, pine, [14, 22, 7], [-10, 14, 6], 3, 4, 5)
  rock(body, pine, [17, 22, 3], [13, 6, 11], 1).rotation.z = -0.2
  rock(body, 0x08b387, [17, 24, 4], [12, 4.8, 11], 1).rotation.z = -0.24
  rock(body, teal, [17, 22.5, 6], [11.6, 3.1, 10], 1).rotation.z = -0.08
  rock(body, gold, [25, 21, 13], [2.4, 3, 1.5])
  piece(body, new T.OctahedronGeometry(1.7), 0x04e5c3, 25, 21, 14)
  return bake(body)
}

function arms() {
  const arms = new T.Group()
  pole(arms, dark, [22, 17, 0], [47, 28, 0], 4, 2.2)
  pole(arms, 0x643024, [34, 22.2, 0], [44, 26.7, 0], 3.5, 2.6)
  for (const [x, y, r] of [
    [34, 22.2, 3.6],
    [43, 26.2, 2.86],
  ]) {
    pole(arms, gold, [x, y, 0], [x + 1, y + 0.45, 0], r)
  }
  pole(arms, teal, [20, 16, 0], [33, 21.9, 0], 5.8, 4.1)
  pole(arms, pine, [30, 20.5, 0], [33, 22, 0], 4.8, 4.55)
  pole(arms, gold, [32, 21.5, 0], [32.7, 21.85, 0], 4.7)
  rock(arms, dark, [48.1, 28, 1], [3.3, 3.6, 2.6])
  for (let i = 0; i < 3; i++) rock(arms, leather, [49.5, 26.3 + i * 1.6, 2], [1.95, 1.12, 1.5])
  for (const dir of [-1, 1]) {
    const nodes = [
      [48.9, 2.6, 1.6],
      [49.6, 7, 2],
      [48.7, 10.7, 1.45],
      [45.7, 18, 1.12],
      [41, 25, 0.74],
      [40.8, 28, 0.7],
      [42, 30.6, 0.1],
    ]
    const pos = ([x, y]) => [x, 28 + dir * y, 0]
    for (let i = 1; i < nodes.length; i++) {
      const a = nodes[i - 1],
        b = nodes[i]
      pole(arms, [0, gold, pine, leather, 0xa85122, gold, gold][i], pos(a), pos(b), a[2], b[2])
      if (i < 6)
        rock(arms, i === 2 || i === 4 ? gold : 0xcc7920, pos(b), [b[2] * 1.18, b[2] * 1.32, b[2] * 1.1])
    }
    piece(arms, new T.OctahedronGeometry(1.34), 0x13dcca, 49.6, 28 + dir * 6.8, 1.6)
    pole(arms, gold, pos(nodes[1]), [53, 28 + dir * 11, 0], 1.35, 0, 5)
    pole(arms, 0xfff7cf, [40.8, 28 + dir * 28, 0], [27, 26, 11], 0.13)
  }
  pole(arms, teal, [6, 1, 15], [14, 12, 15], 7.2, 5)
  rock(arms, teal, [7, 5, 14], [8.2, 8.2, 6.5], 1)
  pole(arms, pine, [10, 6, 15], [13.6, 11.2, 15], 6.8, 5.5)
  pole(arms, gold, [12.7, 10, 15], [13.8, 11.4, 15], 5.87)
  pole(arms, 0x392333, [13, 11, 15], [27, 25, 12], 4.4, 2.6)
  pole(arms, leather, [16, 14, 15], [23.4, 21.5, 12], 4.8, 3.5)
  pole(arms, gold, [22.1, 20.1, 13], [23.6, 21.6, 12], 3.8)
  rock(arms, dark, [27, 25, 12], [3.8, 3.9, 3.4])
  for (let i = 0; i < 3; i++) rock(arms, leather, [28.8, 23.5 + i * 1.7, 14], [2.4, 1.2, 1.5])
  return bake(arms)
}

export function ranger() {
  const actor = new T.Group()
  const face = head(),
    hands = arms()
  const arrow = new T.Group()
  pole(arrow, 0xffd685, [26, 26.5, 12], [56, 32.8, 1.3], 0.38)
  pole(arrow, 0x3d5264, [55, 32.6, 1.6], [59, 33.43, 0.22], 1.53, 0, 4)
  pole(arrow, 0xbde5dd, [55, 33, 2.3], [59, 33.43, 0.22], 0.8, 0, 4)
  pole(arrow, 0xeb3025, [29, 27.3, 12], [34, 28.3, 10], 1.6, 0.42, 4)
  actor.add(face, outfit(), hands, arrow)
  actor.animate = (t, aim, shot) => {
    face.position.y = Math.sin(t * 2) * 0.32 + aim * 0.7
    hands.position.y = Math.cos(t * 2) * 0.25 + aim * 2
    hands.position.x = -shot * 1.1
    arrow.position.y = hands.position.y
    arrow.visible = shot < 0.2
  }
  return actor
}
