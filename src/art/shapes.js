import * as T from 'three'

export function piece(parent, geometry, color, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geometry, new T.MeshLambertMaterial({ color, flatShading: true }))
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}

export function rock(parent, color, pos, size, detail = 0) {
  const mesh = piece(parent, new T.DodecahedronGeometry(1, detail), color, ...pos)
  mesh.scale.set(...size)
  return mesh
}

export function pole(parent, color, start, end, radius, tip = radius, sides = 8) {
  const a = new T.Vector3(...start)
  const b = new T.Vector3(...end)
  const geometry = new T.CylinderGeometry(tip, radius, a.distanceTo(b), sides)
  const mesh = piece(parent, geometry, color)
  mesh.position.lerpVectors(a, b, 0.5)
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize())
  return mesh
}

// Agrupa as peças imóveis em uma única chamada de desenho.
export function bake(group) {
  const positions = [],
    colors = []
  const point = new T.Vector3()
  group.updateMatrixWorld()
  group.traverse((mesh) => {
    if (!mesh.isMesh) return
    const { index, attributes } = mesh.geometry
    for (let i = 0; i < (index || attributes.position).count; i++) {
      point.fromBufferAttribute(attributes.position, index ? index.getX(i) : i)
      point.applyMatrix4(mesh.matrixWorld)
      positions.push(point.x, point.y, point.z)
      const { r, g, b } = mesh.material.color
      colors.push(r, g, b)
    }
  })
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.computeVertexNormals()
  return new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }))
}
