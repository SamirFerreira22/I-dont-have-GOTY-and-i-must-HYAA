import * as T from 'three'
import { theater } from '../art/theater.js'
import { youngLink } from '../art/link.js'
import { bake, pole } from '../art/shapes.js'
import lucia from '../art/lucia.svg'
import jason from '../art/jason.svg'
import { hitZone } from './round.js'

async function portrait(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 750
  const ctx = canvas.getContext('2d')
  ctx.drawImage(image, 0, 0, 600, 750)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const material = new T.MeshBasicMaterial({ map, alphaTest: 0.48, side: T.DoubleSide })
  material.userData.pixels = ctx.getImageData(0, 0, 600, 750)
  return material
}

function target(material) {
  const model = new T.Group()
  const base = new T.Group()
  pole(base, 0x22204a, [0, 0, 0], [0, 0.39, 0], 1.02, 0.91, 14)
  pole(base, 0xffae20, [0, 0.27, 0], [0, 0.39, 0], 0.97, 0.97, 14)
  pole(base, 0x734094, [0, 0.39, 0], [0, 0.47, 0], 0.9, 0.83, 14)
  pole(base, 0xb27a32, [0, 0.44, 0], [0, 0.89, 0], 0.16)
  const panel = new T.Mesh(new T.PlaneGeometry(2.32, 2.9).translate(0, 1.45, 0), material)
  panel.position.set(0, 0.8, 0.2)
  const shadow = new T.Mesh(
    new T.CircleGeometry(1.26, 16),
    new T.MeshBasicMaterial({ color: 0x090329, transparent: true, opacity: 0.58 }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.set(0.17, 0.054, -0.12)
  model.add(bake(base), panel, shadow)
  return { model, panel, down: 0 }
}

function lights(scene) {
  const sun = new T.DirectionalLight(0xfff1ca, 2.15)
  sun.position.set(-5, 9, 4)
  scene.add(new T.HemisphereLight(0xfff8ee, 0xafd8ff, 2), sun)
}

export async function createScene(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false })
  renderer.autoClear = false
  const world = new T.Scene(),
    front = new T.Scene()
  const camera = new T.PerspectiveCamera(46, 1, 0.1, 150)
  camera.position.set(0, 3.6, 12)
  camera.rotation.x = (-5 * Math.PI) / 180
  const near = new T.OrthographicCamera(0, 100, 100, 0, 0.1, 120)
  near.position.z = 60
  const actor = youngLink()
  front.add(actor)
  lights(front)
  lights(world)
  const stage = theater(world)
  const fill = new T.DirectionalLight(0xfff4e9, 1.11)
  fill.position.set(6, 5, 6)
  front.add(fill)
  const [her, him] = await Promise.all([portrait(lucia), portrait(jason)])
  const targets = [her, him, him, her].map(target)
  for (const { model } of targets) world.add(model)

  let aspect,
    clock = 0,
    recoil = 0,
    aim = 0
  const origin = { x: 0, y: 0 }
  function resize() {
    aspect = innerWidth / innerHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    renderer.setSize(innerWidth, innerHeight)
    stage.scale.x = Math.max(0.61, aspect / 1.78)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    near.right = 100 * aspect
    near.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  function render(delta, menu, elapsed, pointer) {
    clock += delta
    stage.animate(clock, menu)
    const narrow = aspect <= 1
    const scale = (narrow ? Math.min(0.52, aspect * 0.82) : Math.min(1.1, aspect * 0.64)) * (menu ? 1 : 0.66)
    actor.scale.setScalar(scale)
    actor.position.x = (narrow ? -5 : 0) * scale
    actor.rotation.y = menu ? 0 : (0.5 - pointer.x / innerWidth) * 0.38
    recoil = Math.max(0, recoil - delta * 4.5)
    aim = T.MathUtils.lerp(aim, menu ? 0 : 1 - (pointer.y / innerHeight) * 2, Math.min(1, delta * 14))
    actor.animate(clock, aim, recoil)
    origin.x = ((actor.position.x + 48 * scale) * innerHeight) / 100
    origin.y = innerHeight * (1 - ((41 + aim * 2) * scale) / 100)

    const positions = menu
      ? narrow
        ? [0.19, 0.5, 0.81]
        : [0.429, 0.612, 0.795]
      : narrow
        ? [0.18, 0.5, 0.82]
        : [0.285, 0.46, 0.635, 0.81]
    targets.forEach(({ model, panel, down }, i) => {
      model.visible = i < positions.length
      if (!model.visible) return
      const far = i % 2 === 1
      const phase = elapsed * (1 + elapsed / 115) + i * 2.45
      const z = (far ? -6.7 : -0.6) + (menu ? 0 : 1.45 * Math.sin(phase * 0.68))
      const swing = menu ? 0 : Math.sin(phase * 0.82 - i * 1.22) * 0.04
      const x = (positions[i] + swing - 0.5) * Math.min(aspect, 2.1) * (12 - z) * 0.849
      model.position.set(x, 0, z)
      const size = narrow ? (far ? 1.72 : 1.13) : 0.66
      model.scale.setScalar(Math.min(1, aspect * size))
      const remaining = (targets[i].down = elapsed === 0 ? 0 : Math.max(0, down - delta))
      panel.rotation.x = (Math.PI / 2) * Math.min(1, remaining * 5, (0.94 - remaining) * 9)
      panel.rotation.z = Math.sin(clock * 1.9 + i) * 0.035
      panel.position.y = 0.8 + (menu ? 0 : Math.sin(phase * 1.5) * 0.12)
    })
    renderer.clear()
    renderer.render(world, camera)
    renderer.clearDepth()
    renderer.render(front, near)
  }

  const ray = new T.Raycaster()
  function fire(x, y) {
    recoil = 1
    ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, camera)
    const live = targets.filter((t) => t.model.visible && t.down === 0)
    for (const { object, uv } of ray.intersectObjects(
      live.map((t) => t.panel),
      false,
    )) {
      const zone = hitZone(uv.x, uv.y, object.material.userData.pixels)
      if (zone) {
        live.find((t) => t.panel === object).down = 0.94
        return zone
      }
    }
  }

  return { render, fire, origin }
}
