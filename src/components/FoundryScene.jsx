import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const MAX_PIXEL_RATIO = 1.5
const MOBILE_BREAKPOINT = 760
const TUNNEL_END = -44

function seededRandom(seed = 0x51f0a7) {
  let state = seed >>> 0

  return () => {
    state += 0x6d2b79f5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function smoothStep(value) {
  const clamped = THREE.MathUtils.clamp(value, 0, 1)
  return clamped * clamped * (3 - 2 * clamped)
}

function FoundryScene({ className = '', style }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    const isMobile = window.innerWidth <= MOBILE_BREAKPOINT
    const random = seededRandom()
    const geometries = new Set()
    const materials = new Set()
    const rememberGeometry = (geometry) => {
      geometries.add(geometry)
      return geometry
    }
    const rememberMaterial = (material) => {
      materials.add(material)
      return material
    }

    let renderer

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.02

    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    canvas.setAttribute('role', 'presentation')
    canvas.tabIndex = -1
    Object.assign(canvas.style, {
      display: 'block',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
    })
    mount.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.08, 110)
    camera.position.set(0, 0.2, 9)
    scene.add(camera)

    const world = new THREE.Group()
    const architecture = new THREE.Group()
    const documentField = new THREE.Group()
    const coreAssembly = new THREE.Group()
    world.add(architecture, documentField, coreAssembly)
    scene.add(world)

    const carbonMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0x101615,
        roughness: 0.94,
        metalness: 0.08,
      }),
    )
    const carbonLiftMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0x28302d,
        roughness: 0.97,
        metalness: 0.02,
      }),
    )
    const paperMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0xeadfc9,
        roughness: 0.91,
        metalness: 0,
      }),
    )
    const orangeMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0xf0642b,
        roughness: 0.79,
        metalness: 0.02,
      }),
    )
    const cyanMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0x54b9b4,
        roughness: 0.86,
        metalness: 0.03,
      }),
    )
    const locatorMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.82,
        metalness: 0.01,
      }),
    )
    const inkMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        color: 0x303735,
        roughness: 1,
        metalness: 0,
      }),
    )

    const cubeGeometry = rememberGeometry(new THREE.BoxGeometry(1, 1, 1))
    const gateCount = isMobile ? 7 : 10

    for (let index = 0; index < gateCount; index += 1) {
      const gate = new THREE.Group()
      const depth = 3.2 - index * (isMobile ? 6.55 : 4.75)
      const width = (isMobile ? 5.3 : 6.15) + (random() - 0.5) * 0.22
      const height = (isMobile ? 4.15 : 4.7) + (random() - 0.5) * 0.18

      gate.position.set(
        (random() - 0.5) * 0.16,
        (random() - 0.5) * 0.12,
        depth,
      )
      gate.rotation.z = (random() - 0.5) * 0.025

      const leftPost = new THREE.Mesh(cubeGeometry, carbonMaterial)
      leftPost.position.set(-width * 0.5, 0, 0)
      leftPost.scale.set(0.2, height, 0.26)

      const rightPost = new THREE.Mesh(cubeGeometry, carbonMaterial)
      rightPost.position.set(width * 0.5, 0, 0)
      rightPost.scale.copy(leftPost.scale)

      const topBeam = new THREE.Mesh(cubeGeometry, carbonMaterial)
      topBeam.position.set(0, height * 0.5, 0)
      topBeam.scale.set(width + 0.2, 0.18, 0.26)

      const lowerBrace = new THREE.Mesh(cubeGeometry, carbonLiftMaterial)
      lowerBrace.position.set(0, -height * 0.5, 0)
      lowerBrace.scale.set(width + 0.2, 0.075, 0.18)

      gate.add(leftPost, rightPost, topBeam, lowerBrace)

      if (index % 2 === 0) {
        const locator = new THREE.Mesh(cubeGeometry, orangeMaterial)
        locator.position.set(
          index % 4 === 0 ? -width * 0.5 : width * 0.5,
          height * (0.12 + random() * 0.23),
          0.19,
        )
        locator.scale.set(0.32, 0.16, 0.12)
        gate.add(locator)
      }

      architecture.add(gate)
    }

    const tunnelLength = 52
    const tunnelMidpoint = 6 - tunnelLength * 0.5
    const railCoordinates = [
      [-2.55, 1.73],
      [2.55, 1.73],
      [-2.55, -1.73],
      [2.55, -1.73],
    ]

    railCoordinates.forEach(([x, y], index) => {
      const rail = new THREE.Mesh(cubeGeometry, carbonLiftMaterial)
      rail.position.set(x, y, tunnelMidpoint)
      rail.scale.set(index < 2 ? 0.08 : 0.11, 0.08, tunnelLength)
      architecture.add(rail)
    })

    const seamSegmentCount = isMobile ? 6 : 10
    for (let index = 0; index < seamSegmentCount; index += 1) {
      const segmentLength = isMobile ? 4.4 : 3.45
      const gap = isMobile ? 3.7 : 1.7
      const z = 4.3 - index * (segmentLength + gap)
      const topSeam = new THREE.Mesh(cubeGeometry, cyanMaterial)
      topSeam.position.set(2.42, 1.62, z - segmentLength * 0.5)
      topSeam.scale.set(0.025, 0.025, segmentLength)
      architecture.add(topSeam)

      if (!isMobile || index % 2 === 0) {
        const lowerSeam = new THREE.Mesh(cubeGeometry, cyanMaterial)
        lowerSeam.position.set(-2.42, -1.62, z - segmentLength * 0.5)
        lowerSeam.scale.set(0.022, 0.022, segmentLength * 0.72)
        architecture.add(lowerSeam)
      }
    }

    const documentCount = isMobile ? 8 : 15
    const documentGeometry = rememberGeometry(
      new THREE.BoxGeometry(1, 1, 0.075),
    )
    const detailGeometry = rememberGeometry(
      new THREE.BoxGeometry(1, 1, 0.025),
    )
    const paperSheets = new THREE.InstancedMesh(
      documentGeometry,
      paperMaterial,
      documentCount,
    )
    const paperBackings = new THREE.InstancedMesh(
      documentGeometry,
      carbonMaterial,
      documentCount,
    )
    const dataMarks = new THREE.InstancedMesh(
      detailGeometry,
      inkMaterial,
      documentCount * 2,
    )
    const locatorCount = Math.ceil(documentCount / 3)
    const documentLocators = new THREE.InstancedMesh(
      detailGeometry,
      locatorMaterial,
      locatorCount,
    )

    const orange = new THREE.Color(0xf0642b)
    const cyan = new THREE.Color(0x54b9b4)
    const documentData = []
    let locatorIndex = 0

    for (let index = 0; index < documentCount; index += 1) {
      const side = index % 2 === 0 ? -1 : 1
      const normalized = documentCount === 1 ? 0 : index / (documentCount - 1)
      const hasLocator = index % 3 === 1
      const item = {
        x: side * (0.9 + random() * (isMobile ? 1.05 : 1.45)),
        y: (random() - 0.5) * (isMobile ? 2.15 : 2.65),
        z: 1.1 - normalized * 38.6 + (random() - 0.5) * 1.4,
        rx: (random() - 0.5) * 0.16,
        ry: (random() - 0.5) * 0.34,
        rz: (random() - 0.5) * 0.27,
        width: (isMobile ? 0.9 : 1.1) + random() * 0.62,
        height: 0.54 + random() * 0.52,
        phase: random() * Math.PI * 2,
        locatorIndex: hasLocator ? locatorIndex : -1,
      }
      documentData.push(item)

      if (hasLocator) {
        documentLocators.setColorAt(
          locatorIndex,
          locatorIndex % 3 === 2 ? cyan : orange,
        )
        locatorIndex += 1
      }
    }

    paperSheets.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    paperBackings.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    dataMarks.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    documentLocators.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    paperSheets.frustumCulled = false
    paperBackings.frustumCulled = false
    dataMarks.frustumCulled = false
    documentLocators.frustumCulled = false
    documentField.add(
      paperBackings,
      paperSheets,
      dataMarks,
      documentLocators,
    )

    const pulseGeometry = rememberGeometry(new THREE.SphereGeometry(0.105, 12, 8))
    const pulse = new THREE.Mesh(pulseGeometry, orangeMaterial)
    pulse.scale.set(1, 1, 2.35)
    architecture.add(pulse)

    const particleCount = isMobile ? 110 : 280
    const particlePositions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)

    for (let index = 0; index < particleCount; index += 1) {
      const offset = index * 3
      particlePositions[offset] = (random() - 0.5) * 5.2
      particlePositions[offset + 1] = (random() - 0.5) * 3.55
      particlePositions[offset + 2] = 6 - random() * 52

      const particleColor = random() > 0.86 ? cyan : new THREE.Color(0xd8cdb8)
      particleColors[offset] = particleColor.r
      particleColors[offset + 1] = particleColor.g
      particleColors[offset + 2] = particleColor.b
    }

    const particleGeometry = rememberGeometry(new THREE.BufferGeometry())
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3),
    )
    particleGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3),
    )
    particleGeometry.computeBoundingSphere()

    const particleMaterial = rememberMaterial(
      new THREE.PointsMaterial({
        size: isMobile ? 0.026 : 0.032,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    )
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    architecture.add(particles)

    const rawCoreGeometry = new THREE.IcosahedronGeometry(
      isMobile ? 1.02 : 1.3,
      1,
    )
    const coreGeometry = rawCoreGeometry.index
      ? rawCoreGeometry.toNonIndexed()
      : rawCoreGeometry
    if (coreGeometry !== rawCoreGeometry) rawCoreGeometry.dispose()
    rememberGeometry(coreGeometry)

    const coreColors = new Float32Array(
      coreGeometry.attributes.position.count * 3,
    )
    const corePalette = [
      new THREE.Color(0xe9dec8),
      new THREE.Color(0xcbbfa9),
      new THREE.Color(0x343b38),
      orange,
      cyan,
    ]

    for (let index = 0; index < coreGeometry.attributes.position.count; index += 3) {
      const selector = random()
      const faceColor =
        selector > 0.91
          ? corePalette[4]
          : selector > 0.76
            ? corePalette[3]
            : selector > 0.56
              ? corePalette[2]
              : selector > 0.24
                ? corePalette[1]
                : corePalette[0]

      for (let vertex = 0; vertex < 3; vertex += 1) {
        const offset = (index + vertex) * 3
        coreColors[offset] = faceColor.r
        coreColors[offset + 1] = faceColor.g
        coreColors[offset + 2] = faceColor.b
      }
    }
    coreGeometry.setAttribute('color', new THREE.BufferAttribute(coreColors, 3))

    const coreMaterial = rememberMaterial(
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        flatShading: true,
        roughness: 0.86,
        metalness: 0.04,
      }),
    )
    const core = new THREE.Mesh(coreGeometry, coreMaterial)

    const coreEdgeGeometry = rememberGeometry(new THREE.EdgesGeometry(coreGeometry, 28))
    const coreEdgeMaterial = rememberMaterial(
      new THREE.LineBasicMaterial({
        color: 0x151a18,
        transparent: true,
        opacity: 0.58,
      }),
    )
    const coreEdges = new THREE.LineSegments(coreEdgeGeometry, coreEdgeMaterial)
    core.add(coreEdges)

    const ringGeometry = rememberGeometry(
      new THREE.TorusGeometry(isMobile ? 1.38 : 1.75, 0.045, 8, 56),
    )
    const coreRing = new THREE.Mesh(ringGeometry, carbonLiftMaterial)
    const seamRingGeometry = rememberGeometry(
      new THREE.TorusGeometry(isMobile ? 1.18 : 1.53, 0.015, 6, 48),
    )
    const seamRing = new THREE.Mesh(seamRingGeometry, cyanMaterial)
    seamRing.rotation.set(0.94, 0.12, 0)

    coreAssembly.position.set(0, 0.05, TUNNEL_END)
    coreAssembly.rotation.set(-0.08, 0.18, 0)
    coreAssembly.add(coreRing, seamRing, core)

    const hemisphere = new THREE.HemisphereLight(0xffefd7, 0x080d0c, 1.35)
    scene.add(hemisphere)

    const keyLight = new THREE.DirectionalLight(0xffdec0, 2.35)
    keyLight.position.set(4.5, 6, 5)
    scene.add(keyLight)

    const sideLight = new THREE.DirectionalLight(0x7ec9c3, 0.52)
    sideLight.position.set(-4, 0.5, -8)
    scene.add(sideLight)

    const cameraFill = new THREE.PointLight(0xffedda, 4.2, 18, 1.8)
    cameraFill.position.set(0, 1.6, 1.5)
    camera.add(cameraFill)

    const coreLight = new THREE.PointLight(0xf0642b, 3.6, 8.5, 2)
    coreLight.position.set(1.6, 0.6, TUNNEL_END + 1.6)
    scene.add(coreLight)

    const pointerTarget = new THREE.Vector2()
    const pointerCurrent = new THREE.Vector2()
    const documentPosition = new THREE.Vector3()
    const backingPosition = new THREE.Vector3()
    const localOffset = new THREE.Vector3()
    const facingNormal = new THREE.Vector3()
    const documentRotation = new THREE.Euler()
    const documentQuaternion = new THREE.Quaternion()
    const dummy = new THREE.Object3D()
    const lookTarget = new THREE.Vector3()
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionQuery.matches
    let elapsed = 0
    let lastTime = performance.now()
    let frameId = null
    let destroyed = false
    let scrollTarget = 0
    let scrollCurrent = 0

    const scrollRoot =
      mount.closest('.cinematic-hero') ||
      document.querySelector('.cinematic-hero') ||
      mount.closest('.hero-section') ||
      mount

    const initialBounds = scrollRoot.getBoundingClientRect()
    let isVisible =
      initialBounds.width > 0 &&
      initialBounds.height > 0 &&
      initialBounds.bottom >= -160 &&
      initialBounds.top <= window.innerHeight + 160

    const readScrollProgress = () => {
      const bounds = scrollRoot.getBoundingClientRect()
      const stickyTravel = bounds.height - window.innerHeight
      const travel =
        stickyTravel > window.innerHeight * 0.2
          ? stickyTravel
          : Math.max(window.innerHeight * 0.82, bounds.height)
      scrollTarget = THREE.MathUtils.clamp(-bounds.top / travel, 0, 1)
    }

    const updateDocumentMatrices = (time, allowDrift) => {
      let activeLocator = 0

      documentData.forEach((item, index) => {
        const drift = allowDrift ? Math.sin(time * 0.34 + item.phase) * 0.028 : 0
        const depthFactor = THREE.MathUtils.clamp(
          1 - Math.abs(item.z - camera.position.z) / 18,
          0,
          1,
        )
        documentPosition.set(
          item.x + pointerCurrent.x * (0.035 + depthFactor * 0.065),
          item.y - pointerCurrent.y * (0.03 + depthFactor * 0.045) + drift,
          item.z,
        )
        documentRotation.set(
          item.rx - pointerCurrent.y * 0.015,
          item.ry + pointerCurrent.x * 0.02,
          item.rz,
        )
        documentQuaternion.setFromEuler(documentRotation)
        facingNormal.set(0, 0, 1).applyQuaternion(documentQuaternion)

        dummy.position.copy(documentPosition)
        dummy.quaternion.copy(documentQuaternion)
        dummy.scale.set(item.width, item.height, 1)
        dummy.updateMatrix()
        paperSheets.setMatrixAt(index, dummy.matrix)

        backingPosition
          .copy(documentPosition)
          .addScaledVector(facingNormal, -0.07)
        dummy.position.copy(backingPosition)
        dummy.scale.set(item.width + 0.075, item.height + 0.075, 1.08)
        dummy.updateMatrix()
        paperBackings.setMatrixAt(index, dummy.matrix)

        for (let mark = 0; mark < 2; mark += 1) {
          const markIndex = index * 2 + mark
          localOffset
            .set(
              -item.width * (mark === 0 ? 0.13 : 0.2),
              item.height * (mark === 0 ? 0.12 : -0.05),
              0.055,
            )
            .applyQuaternion(documentQuaternion)
          dummy.position.copy(documentPosition).add(localOffset)
          dummy.scale.set(
            item.width * (mark === 0 ? 0.48 : 0.32),
            0.022,
            0.68,
          )
          dummy.updateMatrix()
          dataMarks.setMatrixAt(markIndex, dummy.matrix)
        }

        if (item.locatorIndex >= 0) {
          localOffset
            .set(item.width * 0.32, -item.height * 0.28, 0.06)
            .applyQuaternion(documentQuaternion)
          dummy.position.copy(documentPosition).add(localOffset)
          dummy.scale.set(0.1, 0.1, 0.72)
          dummy.updateMatrix()
          documentLocators.setMatrixAt(activeLocator, dummy.matrix)
          activeLocator += 1
        }
      })

      paperSheets.instanceMatrix.needsUpdate = true
      paperBackings.instanceMatrix.needsUpdate = true
      dataMarks.instanceMatrix.needsUpdate = true
      documentLocators.instanceMatrix.needsUpdate = true
    }

    const setScenePose = (progress, time, allowMotion) => {
      const easedProgress = smoothStep(progress)
      const finalApproach = smoothStep((progress - 0.76) / 0.24)
      const pathX = Math.sin(easedProgress * Math.PI * 2.15) * 0.28
      const pathY = Math.sin(easedProgress * Math.PI * 1.35 + 0.55) * 0.18

      camera.position.set(
        pathX + pointerCurrent.x * 0.18,
        0.18 + pathY - pointerCurrent.y * 0.12,
        THREE.MathUtils.lerp(9, -38.2, easedProgress),
      )

      lookTarget.set(
        THREE.MathUtils.lerp(pathX * 0.18, 0, finalApproach),
        THREE.MathUtils.lerp(pathY * 0.12, 0.05, finalApproach),
        THREE.MathUtils.lerp(camera.position.z - 8.5, TUNNEL_END, finalApproach),
      )
      camera.lookAt(lookTarget)

      world.rotation.y = pointerCurrent.x * 0.006
      world.rotation.x = pointerCurrent.y * 0.004
      particles.position.x = pointerCurrent.x * -0.045
      particles.position.y = pointerCurrent.y * 0.035

      const pulseProgress = allowMotion ? (time * 0.105) % 1 : 0.48
      pulse.position.set(
        2.42,
        1.62,
        THREE.MathUtils.lerp(4.4, TUNNEL_END + 1.2, pulseProgress),
      )
      pulse.rotation.x = Math.PI * 0.5

      coreAssembly.rotation.y = 0.18 + (allowMotion ? time * 0.075 : 0.22)
      core.rotation.x = allowMotion ? time * 0.035 : 0.16
      core.rotation.y = allowMotion ? -time * 0.052 : -0.2
      coreRing.rotation.z = allowMotion ? time * 0.04 : 0.18
      seamRing.rotation.z = allowMotion ? -time * 0.055 : -0.24

      updateDocumentMatrices(time, allowMotion)
      renderer.render(scene, camera)
    }

    const animate = (time) => {
      if (destroyed || reducedMotion || !isVisible || document.hidden) {
        frameId = null
        return
      }

      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      elapsed += delta
      const scrollEase = 1 - Math.exp(-delta * 5.4)
      const pointerEase = 1 - Math.exp(-delta * 4.6)
      scrollCurrent = THREE.MathUtils.lerp(
        scrollCurrent,
        scrollTarget,
        scrollEase,
      )
      pointerCurrent.lerp(pointerTarget, pointerEase)
      setScenePose(scrollCurrent, elapsed, true)
      frameId = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (
        frameId !== null ||
        destroyed ||
        reducedMotion ||
        !isVisible ||
        document.hidden
      ) {
        return
      }
      lastTime = performance.now()
      frameId = requestAnimationFrame(animate)
    }

    const stopAnimation = () => {
      if (frameId === null) return
      cancelAnimationFrame(frameId)
      frameId = null
    }

    const setReducedMotionPose = () => {
      pointerTarget.set(0, 0)
      pointerCurrent.set(0, 0)
      scrollCurrent = 0.72
      elapsed = 0
      setScenePose(0.72, 0, false)
    }

    const resizeScene = () => {
      if (destroyed) return
      const width = Math.max(1, Math.round(mount.clientWidth))
      const height = Math.max(1, Math.round(mount.clientHeight))
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        isMobile ? 1.35 : MAX_PIXEL_RATIO,
      )

      renderer.setPixelRatio(pixelRatio)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.fov = width / height < 0.78 ? 51 : 42
      camera.updateProjectionMatrix()
      readScrollProgress()

      if (reducedMotion) setReducedMotionPose()
      else setScenePose(scrollCurrent, elapsed, false)
    }

    const handlePointerMove = (event) => {
      if (reducedMotion || event.pointerType === 'touch') return
      const bounds = mount.getBoundingClientRect()
      if (bounds.width <= 0 || bounds.height <= 0) return

      pointerTarget.set(
        THREE.MathUtils.clamp(
          ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
          -1,
          1,
        ),
        THREE.MathUtils.clamp(
          ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
          -1,
          1,
        ),
      )
    }

    const handlePointerLeave = () => {
      pointerTarget.set(0, 0)
    }

    const handleScroll = () => {
      readScrollProgress()
      startAnimation()
    }

    const handleVisibilityChange = () => {
      if (document.hidden) stopAnimation()
      else startAnimation()
    }

    const handleMotionChange = (event) => {
      reducedMotion = event.matches
      if (reducedMotion) {
        stopAnimation()
        setReducedMotionPose()
      } else {
        readScrollProgress()
        scrollCurrent = scrollTarget
        startAnimation()
      }
    }

    const resizeObserver = new ResizeObserver(resizeScene)
    resizeObserver.observe(mount)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio > 0
        if (isVisible) {
          if (reducedMotion) setReducedMotionPose()
          else startAnimation()
        } else {
          stopAnimation()
        }
      },
      { rootMargin: '180px 0px', threshold: 0.01 },
    )
    intersectionObserver.observe(scrollRoot)

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange)
    } else {
      motionQuery.addListener(handleMotionChange)
    }

    readScrollProgress()
    scrollCurrent = scrollTarget
    resizeScene()
    if (reducedMotion) setReducedMotionPose()
    else startAnimation()

    return () => {
      destroyed = true
      stopAnimation()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)

      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleMotionChange)
      } else {
        motionQuery.removeListener(handleMotionChange)
      }

      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
      scene.clear()
      renderer.renderLists.dispose()
      renderer.dispose()
      renderer.forceContextLoss()

      if (canvas.parentNode === mount) mount.removeChild(canvas)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className={className}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    />
  )
}

export default FoundryScene
