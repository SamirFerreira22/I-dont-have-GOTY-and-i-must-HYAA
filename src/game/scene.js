import * as T from 'three'
import { theater } from '../art/theater.js'
import { youngLink } from '../art/link.js'
import { bake, pole } from '../art/shapes.js'
import lucia from '../art/lucia.svg'
import jason from '../art/jason.svg'
import { hitZone } from './round.js'
import { createWaves, position } from './waves.js'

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
  const post = pole(model, 0xb27a32, [0, 0, 0], [0, 1, 0], 0.16)
  const panel = new T.Mesh(new T.PlaneGeometry(2.32, 2.9).translate(0, 1.45, 0), material)
  panel.position.set(0, 0.8, 0.2)
  const shadow = new T.Mesh(
    new T.CircleGeometry(1.26, 16),
    new T.MeshBasicMaterial({ color: 0x090329, transparent: true, opacity: 0.58 }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.set(0.17, 0.054, -0.12)
  model.add(bake(base), panel, shadow)
  return { model, panel, post, material }
}

function lights(scene) {
  const sun = new T.DirectionalLight(0xfff1ca, 2.15)
  sun.position.set(-5, 9, 4)
  scene.add(new T.HemisphereLight(0xfff8ee, 0xafd8ff, 2), sun)
}

export async function createScene(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false })
  const world = new T.Scene()
  const camera = new T.PerspectiveCamera(46, 1, 0.1, 150)
  camera.position.set(0, 3.6, 12)
  camera.rotation.x = (-5 * Math.PI) / 180
  const actor = youngLink(canvas)
  lights(world)
  const stage = theater(world)

  const faces = await Promise.all([portrait(lucia), portrait(jason)])
  const targets = [faces[0], faces[1], faces[1]].map(target)
  const peak = new T.Vector3()
  for (const { model } of targets) world.add(model)

  let aspect,
    spawns = [],
    clock = 0,
    smile = 0,
    recoil = 0,
    aim = 0

  function start() {
    spawns = createWaves()
    smile = 0
    recoil = 0
    aim = 0
  }

  function resize() {
    aspect = innerWidth / innerHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    renderer.setSize(innerWidth, innerHeight)
    stage.scale.x = aspect <= 1 ? Math.max(0.61, aspect * 1.15) : aspect / 1.78
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  function render(delta, menu, elapsed, pointer) {
    clock += delta
    stage.animate(clock, menu)
    const narrow = aspect <= 1

    smile = menu ? 0 : Math.max(0, smile - delta)
    recoil = Math.max(0, recoil - delta * 4.5)
    aim = T.MathUtils.lerp(aim, menu ? 0 : 1 - (pointer.y / innerHeight) * 2, Math.min(1, delta * 14))
    const positions = narrow ? [0.19, 0.5, 0.81] : [0.429, 0.612, 0.795]
    const active = menu ? [] : spawns.filter((s) => s.start <= elapsed && elapsed < s.end)
    let marked
    targets.forEach((target, i) => {
      const { model, panel, post } = target
      const spawn = active[i]
      const sinceHit = clock - (spawn?.hitAt ?? Infinity)
      model.visible = menu || (!!spawn && sinceHit < 0.17)
      target.live = false
      if (!model.visible) return
      const far = i === 1
      const { x, z, lift } = menu
        ? { x: positions[i], z: far ? -6.7 : -0.6, lift: 0 }
        : position(spawn, elapsed)
      model.position.set((x - 0.5) * Math.min(aspect, 2.1) * (12 - z) * 0.849, 0, z)
      const size = menu ? (narrow ? (far ? 1.72 : 1.13) : 0.66) : 0.34 * Math.sqrt(12 - z)
      model.scale.setScalar(Math.min(1, aspect * size))
      const rise = innerHeight < 520 ? lift * 0.55 : lift
      post.scale.y = 0.45 + rise
      post.position.y = 0.44 + post.scale.y / 2
      panel.position.y = 0.8 + rise
      panel.rotation.z = Math.sin(clock * 1.9 + (spawn?.index ?? i)) * 0.035
      if (menu) {
        panel.rotation.x = 0
        panel.material = target.material
        return
      }

      panel.material = faces[(spawn.index + Number(spawn.reverse)) % 2]
      const edge = Math.min(elapsed - spawn.start, spawn.end - elapsed)
      const fold = Math.max(0, 1 - edge / 0.12, sinceHit / 0.17)
      panel.rotation.x = -fold * Math.PI / 2
      target.spawn = spawn
      target.live = fold < 0.9 && sinceHit < 0
      if (spawn.bonus && sinceHit < 0) marked = target
    })
    renderer.render(world, camera)

    if (marked) {
      peak.set(0, marked.panel.position.y + 2.9, 0.2).applyMatrix4(marked.model.matrixWorld).project(camera)
    }
    actor.animate(clock, aim, recoil, smile, menu, marked && {
      target: marked.spawn,
      age: elapsed - marked.spawn.start,
      x: (peak.x + 1) * innerWidth / 2,
      y: (1 - peak.y) * innerHeight / 2,
    })
  }

  const ray = new T.Raycaster()
  function fire(x, y) {
    recoil = 1
    ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, camera)
    const live = targets.filter((t) => t.live)
    for (const { object, uv } of ray.intersectObjects(
      live.map((t) => t.panel),
      false,
    )) {
      const zone = hitZone(uv.x, uv.y, object.material.userData.pixels)
      if (zone) {
        const target = live.find((t) => t.panel === object)
        target.live = false
        target.spawn.hitAt = clock
        if (target.spawn.bonus) smile = 1
        return { zone, bonus: target.spawn.bonus }
      }
    }
  }

  return { start, render, fire, origin: actor.origin }
}
