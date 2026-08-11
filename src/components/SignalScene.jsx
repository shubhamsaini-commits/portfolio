import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const PARTICLE_COUNT = 1700
const NODE_COUNT = 72
const FRAME_SEGMENTS = 512

const particleVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;

  void main() {
    vColor = color;

    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    float pulse = 0.88 + 0.12 * sin(uTime * 1.55 + aPhase);
    float pointSize = aSize * uPixelRatio * pulse / max(1.0, -viewPosition.z);

    gl_PointSize = clamp(pointSize, 1.0, 7.5 * uPixelRatio);
    gl_Position = projectionMatrix * viewPosition;
  }
`

const particleFragmentShader = /* glsl */ `
  uniform float uOpacity;

  varying vec3 vColor;

  void main() {
    float radial = length(gl_PointCoord - vec2(0.5));
    float edge = 1.0 - smoothstep(0.18, 0.5, radial);
    float core = 1.0 - smoothstep(0.0, 0.16, radial);

    if (edge <= 0.001) discard;

    gl_FragColor = vec4(vColor * (0.9 + core * 0.72), edge * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function seededRandom(seed = 0x5a17c9) {
  let state = seed >>> 0

  return () => {
    state += 0x6d2b79f5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function createPointMaterial(opacity) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: opacity },
    },
    vertexShader: particleVertexShader,
    fragmentShader: particleFragmentShader,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: true,
  })
}

function SignalScene({ className = '', style }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let renderer

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08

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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40)
    camera.position.set(0, 0, 9.5)

    const signal = new THREE.Group()
    scene.add(signal)

    const pathPoints = [
      new THREE.Vector3(2.45, 2.65, -0.12),
      new THREE.Vector3(0.25, 2.8, 0.16),
      new THREE.Vector3(-2.3, 1.88, -0.04),
      new THREE.Vector3(-2.52, 0.72, 0.18),
      new THREE.Vector3(-1.25, 0.02, -0.12),
      new THREE.Vector3(1.65, -0.28, 0.12),
      new THREE.Vector3(2.45, -1.35, -0.16),
      new THREE.Vector3(1.18, -2.35, 0.14),
      new THREE.Vector3(-2.18, -2.48, -0.08),
    ]

    const curve = new THREE.CatmullRomCurve3(
      pathPoints,
      false,
      'catmullrom',
      0.44,
    )

    const frames = curve.computeFrenetFrames(FRAME_SEGMENTS, false)
    const random = seededRandom()
    const orange = new THREE.Color(0xff6b22)
    const cyan = new THREE.Color(0x28d7d4)
    const pale = new THREE.Color(0xfff2dc)
    const point = new THREE.Vector3()
    const normal = new THREE.Vector3()
    const binormal = new THREE.Vector3()
    const color = new THREE.Color()

    const getFrame = (t) => {
      const frameIndex = Math.min(
        FRAME_SEGMENTS,
        Math.floor(t * FRAME_SEGMENTS),
      )
      normal.copy(frames.normals[frameIndex])
      binormal.copy(frames.binormals[frameIndex])
    }

    const particlePositions = new Float32Array(PARTICLE_COUNT * 3)
    const particleColors = new Float32Array(PARTICLE_COUNT * 3)
    const particleSizes = new Float32Array(PARTICLE_COUNT)
    const particlePhases = new Float32Array(PARTICLE_COUNT)

    for (let index = 0; index < PARTICLE_COUNT; index += 1) {
      const t = (index + random() * 0.84) / PARTICLE_COUNT
      curve.getPointAt(t, point)
      getFrame(t)

      const envelope = 0.48 + Math.sin(Math.PI * t) * 0.2
      const dust = random() < 0.13 ? 1.45 + random() * 0.7 : 1
      const radius = (0.035 + Math.pow(random(), 2.05) * envelope) * dust
      const angle = random() * Math.PI * 2

      point.addScaledVector(normal, Math.cos(angle) * radius)
      point.addScaledVector(binormal, Math.sin(angle) * radius * 0.72)

      const positionIndex = index * 3
      particlePositions[positionIndex] = point.x
      particlePositions[positionIndex + 1] = point.y
      particlePositions[positionIndex + 2] = point.z

      const colorSignal = THREE.MathUtils.smoothstep(
        0.5 + 0.5 * Math.sin(t * Math.PI * 13 + angle * 0.72),
        0.28,
        0.72,
      )
      color.copy(orange).lerp(cyan, colorSignal)

      const coreLight = Math.max(0, 1 - radius / (envelope * 0.72)) * 0.22
      color.lerp(pale, coreLight)

      particleColors[positionIndex] = color.r
      particleColors[positionIndex + 1] = color.g
      particleColors[positionIndex + 2] = color.b
      particleSizes[index] = 19 + random() * 17
      particlePhases[index] = random() * Math.PI * 2
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3),
    )
    particleGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3),
    )
    particleGeometry.setAttribute(
      'aSize',
      new THREE.BufferAttribute(particleSizes, 1),
    )
    particleGeometry.setAttribute(
      'aPhase',
      new THREE.BufferAttribute(particlePhases, 1),
    )
    particleGeometry.computeBoundingSphere()

    const particleMaterial = createPointMaterial(0.88)
    const particleField = new THREE.Points(particleGeometry, particleMaterial)
    signal.add(particleField)

    const nodePositions = new Float32Array(NODE_COUNT * 3)
    const nodeColors = new Float32Array(NODE_COUNT * 3)
    const nodeSizes = new Float32Array(NODE_COUNT)
    const nodePhases = new Float32Array(NODE_COUNT)

    for (let index = 0; index < NODE_COUNT; index += 1) {
      const t = (index + 0.35 + random() * 0.3) / NODE_COUNT
      curve.getPointAt(t, point)
      getFrame(t)

      const angle = random() * Math.PI * 2
      const radius = 0.08 + Math.pow(random(), 2.4) * 0.34
      point.addScaledVector(normal, Math.cos(angle) * radius)
      point.addScaledVector(binormal, Math.sin(angle) * radius * 0.65)

      const positionIndex = index * 3
      nodePositions[positionIndex] = point.x
      nodePositions[positionIndex + 1] = point.y
      nodePositions[positionIndex + 2] = point.z

      color.copy(index % 3 === 0 ? cyan : orange).lerp(pale, 0.18)
      nodeColors[positionIndex] = color.r
      nodeColors[positionIndex + 1] = color.g
      nodeColors[positionIndex + 2] = color.b
      nodeSizes[index] = 38 + random() * 24
      nodePhases[index] = random() * Math.PI * 2
    }

    const nodeGeometry = new THREE.BufferGeometry()
    nodeGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(nodePositions, 3),
    )
    nodeGeometry.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3))
    nodeGeometry.setAttribute('aSize', new THREE.BufferAttribute(nodeSizes, 1))
    nodeGeometry.setAttribute(
      'aPhase',
      new THREE.BufferAttribute(nodePhases, 1),
    )
    nodeGeometry.computeBoundingSphere()

    const nodeMaterial = createPointMaterial(0.98)
    const nodes = new THREE.Points(nodeGeometry, nodeMaterial)
    signal.add(nodes)

    const linePositions = []
    const lineColors = []

    const pushLineColor = (t, strand) => {
      const blend = 0.5 + 0.5 * Math.sin(t * Math.PI * 5.5 + strand * 1.7)
      color.copy(orange).lerp(cyan, THREE.MathUtils.smoothstep(blend, 0.22, 0.78))
      lineColors.push(color.r, color.g, color.b)
    }

    const sampleRibbonPoint = (t, strand, target) => {
      curve.getPointAt(t, target)
      getFrame(t)

      const phase = strand * 1.39
      const envelope = Math.sin(Math.PI * t)
      const normalWave =
        Math.sin(t * Math.PI * (3.4 + strand * 0.09) + phase) *
        (0.08 + strand * 0.028) *
        envelope
      const depthWave =
        Math.cos(t * Math.PI * 4.2 + phase) * (0.05 + strand * 0.018)

      target.addScaledVector(normal, normalWave)
      target.addScaledVector(binormal, depthWave)
    }

    for (let strand = 0; strand < 9; strand += 1) {
      const segmentCount = 92
      const previous = new THREE.Vector3()
      const current = new THREE.Vector3()
      sampleRibbonPoint(0, strand, previous)

      for (let segment = 1; segment <= segmentCount; segment += 1) {
        const previousT = (segment - 1) / segmentCount
        const t = segment / segmentCount
        sampleRibbonPoint(t, strand, current)

        linePositions.push(
          previous.x,
          previous.y,
          previous.z,
          current.x,
          current.y,
          current.z,
        )
        pushLineColor(previousT, strand)
        pushLineColor(t, strand)
        previous.copy(current)
      }
    }

    for (let connector = 0; connector < 58; connector += 1) {
      const t = 0.03 + random() * 0.94
      curve.getPointAt(t, point)
      getFrame(t)

      const angle = random() * Math.PI * 2
      const radius = 0.18 + random() * 0.42
      const oppositeAngle = angle + Math.PI * (0.66 + random() * 0.65)
      const start = point
        .clone()
        .addScaledVector(normal, Math.cos(angle) * radius)
        .addScaledVector(binormal, Math.sin(angle) * radius * 0.65)
      const end = point
        .clone()
        .addScaledVector(normal, Math.cos(oppositeAngle) * radius)
        .addScaledVector(binormal, Math.sin(oppositeAngle) * radius * 0.65)

      linePositions.push(start.x, start.y, start.z, end.x, end.y, end.z)
      pushLineColor(t, connector)
      pushLineColor(t + 0.02, connector + 1)
    }

    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3),
    )
    lineGeometry.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(lineColors, 3),
    )
    lineGeometry.computeBoundingSphere()

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.23,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const signalLines = new THREE.LineSegments(lineGeometry, lineMaterial)
    signal.add(signalLines)

    // A tactile document-to-signal sculpture. The carbon armature follows the
    // same S curve as the particles while paper fins resolve into ordered data.
    const press = new THREE.Group()
    signal.add(press)

    const armatureGeometry = new THREE.TubeGeometry(
      curve,
      180,
      0.052,
      8,
      false,
    )
    const armatureMaterial = new THREE.MeshStandardMaterial({
      color: 0x0a0c0c,
      roughness: 0.82,
      metalness: 0.16,
      flatShading: true,
    })
    const armature = new THREE.Mesh(armatureGeometry, armatureMaterial)
    armature.position.z = 0.035
    press.add(armature)

    const seamCurve = new THREE.CatmullRomCurve3(
      pathPoints.map((pathPoint) =>
        pathPoint.clone().add(new THREE.Vector3(0, 0, 0.11)),
      ),
      false,
      'catmullrom',
      0.44,
    )
    const seamGeometry = new THREE.TubeGeometry(
      seamCurve,
      180,
      0.012,
      5,
      false,
    )
    const seamMaterial = new THREE.MeshStandardMaterial({
      color: 0x62f0dd,
      roughness: 0.78,
      metalness: 0.04,
    })
    const seam = new THREE.Mesh(seamGeometry, seamMaterial)
    press.add(seam)

    const PANEL_COUNT = 15
    const panelGeometry = new THREE.BoxGeometry(1, 1, 1)
    const panelMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0,
      flatShading: true,
    })
    const backingMaterial = new THREE.MeshStandardMaterial({
      color: 0x0a0c0c,
      roughness: 0.86,
      metalness: 0.1,
      flatShading: true,
    })
    const panels = new THREE.InstancedMesh(
      panelGeometry,
      panelMaterial,
      PANEL_COUNT,
    )
    const panelBackings = new THREE.InstancedMesh(
      panelGeometry,
      backingMaterial,
      PANEL_COUNT,
    )
    panels.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    panelBackings.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    panels.frustumCulled = false
    panelBackings.frustumCulled = false
    press.add(panelBackings, panels)

    const panelData = Array.from({ length: PANEL_COUNT }, (_, index) => {
      const t = (index + 0.7) / (PANEL_COUNT + 0.45)
      return {
        t,
        spread: (random() - 0.5) * (0.46 - t * 0.16),
        lift: (random() - 0.5) * 0.34,
        roll: (random() - 0.5) * 0.95,
        width: 0.62 - t * 0.2 + random() * 0.1,
        height: 0.42 - t * 0.13 + random() * 0.07,
        depth: 0.052 + random() * 0.018,
      }
    })

    panelData.forEach((panel, index) => {
      if (index === 10 || index === 13) {
        panels.setColorAt(index, new THREE.Color(0xff4d00))
      } else if (index === 12) {
        panels.setColorAt(index, new THREE.Color(0x62f0dd))
      } else {
        panels.setColorAt(index, new THREE.Color(0xe8e1d4))
      }
    })
    if (panels.instanceColor) panels.instanceColor.needsUpdate = true

    const hubGeometry = new THREE.OctahedronGeometry(0.48, 0)
    const hubMaterial = new THREE.MeshStandardMaterial({
      color: 0x101311,
      roughness: 0.72,
      metalness: 0.2,
      flatShading: true,
    })
    const hub = new THREE.Mesh(hubGeometry, hubMaterial)
    hub.position.set(0.12, -0.06, 0.28)
    press.add(hub)

    const hubEdgesGeometry = new THREE.EdgesGeometry(hubGeometry)
    const hubEdgesMaterial = new THREE.LineBasicMaterial({
      color: 0xe8e1d4,
      transparent: true,
      opacity: 0.56,
    })
    const hubEdges = new THREE.LineSegments(
      hubEdgesGeometry,
      hubEdgesMaterial,
    )
    hubEdges.position.copy(hub.position)
    press.add(hubEdges)

    const pressPlateGeometry = new THREE.BoxGeometry(0.42, 0.42, 0.065)
    const pressPlateMaterial = new THREE.MeshStandardMaterial({
      color: 0xff4d00,
      roughness: 0.76,
      metalness: 0.04,
      flatShading: true,
    })
    const pressPlate = new THREE.Mesh(
      pressPlateGeometry,
      pressPlateMaterial,
    )
    pressPlate.position.set(0.12, -0.06, 0.67)
    pressPlate.rotation.z = Math.PI * 0.25
    press.add(pressPlate)

    const pulseGeometry = new THREE.SphereGeometry(0.075, 12, 8)
    const pulseMaterial = new THREE.MeshStandardMaterial({
      color: 0xff4d00,
      roughness: 0.56,
      metalness: 0.06,
    })
    const signalPulse = new THREE.Mesh(pulseGeometry, pulseMaterial)
    press.add(signalPulse)

    const hemisphereLight = new THREE.HemisphereLight(
      0xfff2dc,
      0x5e615e,
      1.35,
    )
    const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.4)
    keyLight.position.set(-3.5, 5, 6)
    const rimLight = new THREE.DirectionalLight(0x62f0dd, 1.15)
    rimLight.position.set(4, -3, 4)
    scene.add(hemisphereLight, keyLight, rimLight)

    signal.rotation.set(-0.055, -0.045, 0)

    const pointerTarget = new THREE.Vector2()
    const pointerCurrent = new THREE.Vector2()
    const panelObject = new THREE.Object3D()
    const backingObject = new THREE.Object3D()
    const panelPosition = new THREE.Vector3()
    const backingPosition = new THREE.Vector3()
    const panelTangent = new THREE.Vector3()
    const panelXAxis = new THREE.Vector3(1, 0, 0)
    const rollQuaternion = new THREE.Quaternion()
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionQuery.matches
    let elapsed = 0
    let scrollTarget = 0
    let scrollCurrent = reducedMotion ? 1 : 0
    let lastTime = performance.now()
    let frameId = null
    let destroyed = false

    const initialBounds = mount.getBoundingClientRect()
    let isVisible =
      initialBounds.width > 0 &&
      initialBounds.height > 0 &&
      initialBounds.bottom >= 0 &&
      initialBounds.top <= window.innerHeight

    const updateSignalPress = (progress, time) => {
      const disorder = 1 - progress

      panelData.forEach((panel, index) => {
        curve.getPointAt(panel.t, panelPosition)
        curve.getTangentAt(panel.t, panelTangent).normalize()
        getFrame(panel.t)

        panelPosition
          .addScaledVector(normal, panel.spread * disorder)
          .addScaledVector(binormal, panel.lift * disorder)

        panelObject.position.copy(panelPosition)
        panelObject.quaternion.setFromUnitVectors(panelXAxis, panelTangent)
        rollQuaternion.setFromAxisAngle(
          panelTangent,
          panel.roll * disorder + Math.sin(time * 0.35 + index) * 0.018,
        )
        panelObject.quaternion.premultiply(rollQuaternion)
        panelObject.scale.set(
          panel.width * (1 + disorder * 0.08),
          panel.height,
          panel.depth,
        )
        panelObject.updateMatrix()
        panels.setMatrixAt(index, panelObject.matrix)

        backingPosition
          .copy(panelPosition)
          .addScaledVector(binormal, -0.035)
        backingObject.position.copy(backingPosition)
        backingObject.quaternion.copy(panelObject.quaternion)
        backingObject.scale.set(
          panel.width + 0.055,
          panel.height + 0.055,
          panel.depth + 0.02,
        )
        backingObject.updateMatrix()
        panelBackings.setMatrixAt(index, backingObject.matrix)
      })

      panels.instanceMatrix.needsUpdate = true
      panelBackings.instanceMatrix.needsUpdate = true

      hub.rotation.set(
        time * 0.08 + progress * 0.3,
        time * 0.11 + progress * 0.45,
        Math.PI * 0.25 + progress * 0.18,
      )
      hubEdges.rotation.copy(hub.rotation)
      pressPlate.rotation.x = progress * 0.18
      pressPlate.rotation.y = time * 0.08

      const pulseT = THREE.MathUtils.euclideanModulo(
        time * 0.055 + progress * 0.28 + 0.16,
        1,
      )
      curve.getPointAt(pulseT, signalPulse.position)
      signalPulse.position.z += 0.18
    }

    const heroSection = mount.closest('.hero-section')
    const updateScrollTarget = () => {
      if (!heroSection || reducedMotion) {
        scrollTarget = reducedMotion ? 1 : 0
        return
      }

      const bounds = heroSection.getBoundingClientRect()
      scrollTarget = THREE.MathUtils.clamp(
        -bounds.top / Math.max(bounds.height * 0.82, 1),
        0,
        1,
      )
    }

    const renderOnce = () => {
      if (!destroyed && isVisible) renderer.render(scene, camera)
    }

    const setStaticPose = () => {
      pointerTarget.set(0, 0)
      pointerCurrent.set(0, 0)
      scrollTarget = 1
      scrollCurrent = 1
      signal.rotation.set(-0.055, -0.045, 0)
      camera.position.x = 0
      camera.position.y = 0.12
      camera.position.z = 8.6
      particleMaterial.uniforms.uTime.value = 0
      nodeMaterial.uniforms.uTime.value = 0
      lineMaterial.opacity = 0.23
      updateSignalPress(1, 0)
      renderOnce()
    }

    const animate = (time) => {
      if (destroyed || reducedMotion || !isVisible) {
        frameId = null
        return
      }

      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      elapsed += delta

      const ease = 1 - Math.exp(-delta * 4.5)
      pointerCurrent.lerp(pointerTarget, ease)
      scrollCurrent +=
        (scrollTarget - scrollCurrent) * (1 - Math.exp(-delta * 3.8))

      updateSignalPress(scrollCurrent, elapsed)

      signal.rotation.x = -0.055 - pointerCurrent.y * 0.07
      signal.rotation.y =
        -0.045 +
        pointerCurrent.x * 0.095 +
        Math.sin(elapsed * 0.2) * 0.018 +
        scrollCurrent * 0.08
      signal.rotation.z =
        Math.sin(elapsed * 0.24) * 0.01 + scrollCurrent * 0.035
      camera.position.x = pointerCurrent.x * 0.14
      camera.position.y = -pointerCurrent.y * 0.1 + scrollCurrent * 0.12
      camera.position.z = 9.5 - scrollCurrent * 0.9

      particleMaterial.uniforms.uTime.value = elapsed
      nodeMaterial.uniforms.uTime.value = elapsed
      lineMaterial.opacity = 0.215 + Math.sin(elapsed * 0.75) * 0.025

      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (frameId !== null || destroyed || reducedMotion || !isVisible) return
      lastTime = performance.now()
      frameId = requestAnimationFrame(animate)
    }

    const stopAnimation = () => {
      if (frameId === null) return
      cancelAnimationFrame(frameId)
      frameId = null
    }

    const resizeScene = () => {
      if (destroyed) return

      const width = Math.max(1, Math.round(mount.clientWidth))
      const height = Math.max(1, Math.round(mount.clientHeight))
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      const aspect = width / height

      renderer.setPixelRatio(pixelRatio)
      renderer.setSize(width, height, false)
      camera.aspect = aspect
      camera.updateProjectionMatrix()

      const responsiveScale = THREE.MathUtils.clamp(aspect / 0.84, 0.62, 1)
      signal.scale.setScalar(responsiveScale)
      particleMaterial.uniforms.uPixelRatio.value = pixelRatio
      nodeMaterial.uniforms.uPixelRatio.value = pixelRatio
      renderOnce()
    }

    const handlePointerMove = (event) => {
      if (reducedMotion || event.pointerType === 'touch') return

      const bounds = mount.getBoundingClientRect()
      if (bounds.width <= 0 || bounds.height <= 0) return

      const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
      pointerTarget.set(
        THREE.MathUtils.clamp(x, -1, 1),
        THREE.MathUtils.clamp(y, -1, 1),
      )
    }

    const handleMotionChange = (event) => {
      reducedMotion = event.matches

      if (reducedMotion) {
        stopAnimation()
        elapsed = 0
        setStaticPose()
      } else {
        updateScrollTarget()
        scrollCurrent = scrollTarget
        updateSignalPress(scrollCurrent, elapsed)
        startAnimation()
      }
    }

    const resizeObserver = new ResizeObserver(resizeScene)
    resizeObserver.observe(mount)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio > 0

        if (isVisible) {
          if (reducedMotion) renderOnce()
          else startAnimation()
        } else {
          stopAnimation()
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 },
    )
    intersectionObserver.observe(mount)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', updateScrollTarget, { passive: true })
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange)
    } else {
      motionQuery.addListener(handleMotionChange)
    }

    updateScrollTarget()
    updateSignalPress(reducedMotion ? 1 : scrollTarget, 0)
    resizeScene()
    if (reducedMotion) setStaticPose()
    else startAnimation()

    return () => {
      destroyed = true
      stopAnimation()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', updateScrollTarget)

      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleMotionChange)
      } else {
        motionQuery.removeListener(handleMotionChange)
      }

      particleGeometry.dispose()
      nodeGeometry.dispose()
      lineGeometry.dispose()
      armatureGeometry.dispose()
      seamGeometry.dispose()
      panelGeometry.dispose()
      hubGeometry.dispose()
      hubEdgesGeometry.dispose()
      pressPlateGeometry.dispose()
      pulseGeometry.dispose()
      particleMaterial.dispose()
      nodeMaterial.dispose()
      lineMaterial.dispose()
      armatureMaterial.dispose()
      seamMaterial.dispose()
      panelMaterial.dispose()
      backingMaterial.dispose()
      hubMaterial.dispose()
      hubEdgesMaterial.dispose()
      pressPlateMaterial.dispose()
      pulseMaterial.dispose()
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

export default SignalScene
