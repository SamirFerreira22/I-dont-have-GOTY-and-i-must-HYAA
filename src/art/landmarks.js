import * as THREE from 'three'

export function landmarks() {
  const hill = new THREE.Group()
  hill.position.set(14, 5, -41)
  const ivory = 0xffedca,
    stone = 0xd5bfa2,
    shadow = 0x374568
  const blue = 0x137690,
    eaves = 0x194275,
    gold = 0xffb429
  const materials = new Map()

  function place(geometry, color, x, y, z) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color, flatShading: true }))
    const mesh = new THREE.Mesh(geometry, materials.get(color))
    mesh.position.set(x, y, z)
    hill.add(mesh)
    return mesh
  }

  const box = (x, y, z, w, h, d, color) => place(new THREE.BoxGeometry(w, h, d), color, x, y, z)
  const drum = (x, y, z, top, base, height, color, sides = 10) =>
    place(new THREE.CylinderGeometry(top, base, height, sides), color, x, y, z)
  const relief = (shape, depth) =>
    new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 6 })

  function flag(x, y, z, size) {
    drum(x, y + size * 0.55, z, 0.04, 0.06, size * 1.1, gold, 5)
    const pennant = new THREE.Shape()
    pennant.lineTo(0.7, 0.1).lineTo(1.6, -0.19).lineTo(1.13, -0.32)
    pennant.lineTo(1.44, -0.63).lineTo(0.65, -0.42).lineTo(0, -0.52)
    place(relief(pennant, 0.05), 0xf12940, x, y + size, z).scale.setScalar(size)
  }

  function tower(x, z, r, h, banner = 0) {
    drum(x, h / 2 - 0.25, z, r, 1.08 * r, h + 0.5, ivory)
    drum(x, h - 0.24, z, 1.14 * r, r, 0.3, stone)
    drum(x, h - 0.05, z, 1.15 * r, 1.15 * r, 0.25, ivory)
    for (const a of [-1.08, -0.25, 0.58]) {
      box(
        x + Math.sin(a) * r,
        h - 0.96 * r,
        z + Math.cos(a) * r,
        0.2 * r,
        0.59 * r,
        0.15 * r,
        shadow,
      ).rotation.y = a
    }
    drum(x, h + 0.22 * r, z, 0.93 * r, 1.37 * r, 0.44 * r, eaves)
    drum(x, h + 1.42 * r, z, 0, 1.01 * r, 2.06 * r, blue)
    drum(x, h + 2.36 * r, z, 0.08 * r, 0.21 * r, 0.36 * r, gold)
    if (banner) flag(x, h + 2.5 * r, z, banner)
  }

  tower(-3.1, -1.7, 1.05, 4.1, 0.9)
  tower(-0.3, -1, 1.48, 5.05, 1.3)
  tower(2.55, -1.2, 0.96, 3.9, 0.82)
  box(0, 1.53, 0, 6.2, 3.1, 2.9, stone)
  box(0, 3, 0, 6.4, 0.36, 3.1, ivory)
  for (let i = -4; i <= 4; i++) box(i * 0.73, 3.32, 1.3, 0.43, 0.4, 0.42, ivory)
  tower(-4.55, 0.35, 0.86, 2.25)
  tower(4.3, 0.4, 0.92, 2.55)
  box(0, 0.88, 1.85, 9, 1.88, 1.6, ivory)
  for (let i = -6; i <= 6; i++) box(i * 0.67, 1.98, 2.43, 0.37, 0.4, 0.38, ivory)
  tower(-1.97, 2.52, 0.74, 2.6)
  tower(1.97, 2.52, 0.74, 2.6)
  const gate = new THREE.Shape()
  gate.moveTo(-0.64, 0).lineTo(-0.64, 0.96).absarc(0, 0.96, 0.64, Math.PI, 0, true).lineTo(0.64, 0)
  place(relief(gate, 0.1), stone, 0, 0, 2.57).scale.set(1.27, 1.12, 1)
  place(relief(gate, 0.12), shadow, 0, 0, 2.58)
  for (const x of [-3.2, 3.2]) {
    box(x, 1.16, 2.69, 0.6, 1.18, 0.12, 0xcf2e40)
    box(x, 1.75, 2.7, 0.81, 0.14, 0.15, gold)
    box(x, 1.22, 2.77, 0.28, 0.28, 0.09, gold).rotation.z = Math.PI / 4
  }

  const bridge = new THREE.Shape()
  bridge.lineTo(4.5, 0).lineTo(4.5, -7).lineTo(4, -7)
  bridge.absarc(2.25, -2.65, 1.75, 0, Math.PI).lineTo(0.5, -7).lineTo(0, -7)
  for (let x = 4.5; x < 18; x += 4.5) {
    place(relief(bridge, 1.6), stone, x, 0, -0.8)
    box(x + 2.25, 0.08, 0, 4.5, 0.36, 1.92, ivory)
    box(x + 2.25, -0.63, 0.78, 0.44, 0.58, 0.24, ivory)
    for (let i = 0; i < 6; i++) box(x + 0.37 + i * 0.75, 0.42, 0.65, 0.43, 0.38, 0.43, ivory)
  }

  drum(0, -3.7, 0, 6.03, 8.8, 7, 0x807d89)
  drum(0, -0.27, 0, 5.9, 6.26, 0.54, 0x74af45)
  for (let i = 0; i < 15; i++) {
    const a = i * 0.35 - 2.8
    const x = Math.sin(a) * 6.35,
      z = Math.cos(a) * 6.35
    const y = -1.6 + Math.sin(i * 8) * 1.08
    drum(x, (y - 7) / 2, z, 1.4, 2.28, 7 + y, [0xa39389, 0x746f7b, 0x918386][i % 3], 6)
    drum(x, y, z, 1.19, 1.46, 0.39, 0x71a840, 6)
    const h = 1.1 + Math.cos(i * 5) * 0.54
    drum(x, y + h * 0.52, z, 0, h * 0.51, h, 0x186457, 7)
    drum(x, y + h, z, 0, h * 0.38, h * 0.97, 0x27825c, 7)
  }
  return hill
}
