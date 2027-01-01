'use client';
// Real-time interactive 3D galaxy: procedural planet + atmosphere shader,
// orbital rings, nebula sprites, starfield and 8 hoverable/clickable worlds.
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { worlds } from '@/lib/data';

export default function Galaxy3D({ onHover }) {
  const mountRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const router = useRouter();
  const hoverRef = useRef(onHover);
  hoverRef.current = onHover;

  useEffect(() => {
    let renderer, raf, cleanup = () => {};
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('three').then((THREE) => {
      try {
        const isMobile = window.innerWidth < 760;
        const quality = isMobile ? 0.45 : Math.min(1, (navigator.hardwareConcurrency || 4) / 8 + 0.4);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.6 : 2));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0xf4f1ea, 0.011);
        const camera = new THREE.PerspectiveCamera(52, mount.clientWidth / mount.clientHeight, 0.1, 220);
        camera.position.set(0, 3.4, 30); // cinematic intro start, dollies in

        scene.add(new THREE.AmbientLight(0x334, 1.4));
        const key = new THREE.PointLight(0xa855f7, 900, 90); key.position.set(14, 10, 12); scene.add(key);
        const rim = new THREE.PointLight(0x22d3ee, 500, 80); rim.position.set(-16, -6, 8); scene.add(rim);
        const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(8, 6, 10); scene.add(sun);

        // --- Central planet with procedural shader surface ---
        const planetMat = new THREE.ShaderMaterial({
          uniforms: { uTime: { value: 0 } },
          vertexShader: `varying vec3 vN; varying vec3 vP;
            void main(){ vN = normalize(normalMatrix * normal); vP = position;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
          fragmentShader: `varying vec3 vN; varying vec3 vP; uniform float uTime;
            float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
            float noise(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
              return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                         mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
            void main(){
              float n = noise(vP*1.6 + uTime*0.012) * 0.6 + noise(vP*4.2) * 0.3 + noise(vP*10.0) * 0.18;
              vec3 deep = vec3(0.36,0.22,0.72); vec3 mid = vec3(0.66,0.55,0.98);
              vec3 hi = vec3(0.55,0.95,1.0); vec3 land = vec3(0.98,0.72,0.92);
              vec3 col = mix(deep, mid, smoothstep(0.25,0.62,n));
              col = mix(col, land, smoothstep(0.60,0.78,n));
              col += hi * smoothstep(0.80,0.95,n) * 0.8;
              float bands = sin(vP.y*2.6 + n*5.0) * 0.05; col += bands;
              vec3 lightDir = normalize(vec3(0.7,0.45,0.8));
              float diff = max(dot(normalize(vN), lightDir), 0.0);
              col *= 0.62 + diff * 0.75; col += vec3(0.22,0.20,0.24);
              float fres = pow(1.0 - abs(normalize(vN).z), 2.6);
              col += vec3(0.45,0.25,0.95) * fres * 1.1;
              gl_FragColor = vec4(col, 1.0);
            }`,
        });
        const planet = new THREE.Mesh(new THREE.SphereGeometry(4.15, 96, 96), planetMat);
        planet.position.set(5.6, 0.35, -2.4);
        scene.add(planet);

        // Atmosphere glow shell
        const atmo = new THREE.Mesh(
          new THREE.SphereGeometry(4.65, 64, 64),
          new THREE.ShaderMaterial({
            transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false,
            vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal);
              gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
            fragmentShader: `varying vec3 vN; void main(){
              float i = pow(0.72 - dot(vN, vec3(0,0,1.0)), 3.2);
              gl_FragColor = vec4(vec3(0.45,0.3,1.0)*i*1.5, i); }`,
          })
        );
        atmo.position.copy(planet.position); scene.add(atmo);

        // Orbital rings
        const rings = new THREE.Group(); rings.position.copy(planet.position);
        [[6.4, 0x8b5cf6, 0.5], [7.3, 0x22d3ee, 0.32], [8.3, 0x3b82f6, 0.22]].forEach(([r, c, o], i) => {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(r, r + 0.045 + i * 0.02, 180),
            new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: THREE.DoubleSide })
          );
          ring.rotation.x = Math.PI / 2.25; ring.rotation.y = 0.28;
          rings.add(ring);
        });
        // ring particles
        const ringPts = Math.floor(900 * quality);
        const rp = new Float32Array(ringPts * 3);
        for (let i = 0; i < ringPts; i++) {
          const a = Math.random() * Math.PI * 2, r = 6.2 + Math.random() * 2.3;
          rp.set([Math.cos(a) * r, (Math.random() - 0.5) * 0.24, Math.sin(a) * r], i * 3);
        }
        const rpGeo = new THREE.BufferGeometry();
        rpGeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
        const ringCloud = new THREE.Points(rpGeo, new THREE.PointsMaterial({ color: 0xc4b5fd, size: 0.045, transparent: true, opacity: 0.85 }));
        ringCloud.rotation.x = Math.PI / 2.25; ringCloud.rotation.y = 0.28;
        rings.add(ringCloud);
        scene.add(rings);

        // Starfield (2 layers)
        const mkStars = (count, size, spread, color) => {
          const pos = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) {
            const v = new THREE.Vector3().randomDirection().multiplyScalar(spread + Math.random() * 45);
            pos.set([v.x, v.y, Math.min(v.z, 6)], i * 3);
          }
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          return new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.9, sizeAttenuation: true }));
        };
        const stars1 = mkStars(Math.floor(2400 * quality), 0.09, 42, 0x7c6bb5);
        const stars2 = mkStars(Math.floor(900 * quality), 0.16, 34, 0xa5b4fc);
        scene.add(stars1, stars2);

        // Nebula sprites (canvas radial gradients)
        const nebulaTex = (inner) => {
          const c = document.createElement('canvas'); c.width = c.height = 256;
          const ctx = c.getContext('2d');
          const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
          g.addColorStop(0, inner); g.addColorStop(0.55, inner.replace(/[\d.]+\)$/, '0.16)')); g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
          return new THREE.CanvasTexture(c);
        };
        [['rgba(139,92,246,0.5)', -18, 9, -30, 46], ['rgba(34,211,238,0.38)', 20, -10, -34, 40],
         ['rgba(59,130,246,0.42)', 6, 16, -40, 52], ['rgba(168,85,247,0.34)', -24, -14, -28, 36]].forEach(([col, x, y, z, s]) => {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nebulaTex(col), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
          sp.position.set(x, y, z); sp.scale.set(s, s * 0.72, 1); scene.add(sp);
        });

        // --- 8 floating worlds ---
        const worldGroups = [];
        const pickables = [];
        worlds.forEach((w, i) => {
          const angle = (i / worlds.length) * Math.PI * 2 + 0.5;
          const radius = 11.5 + (i % 2) * 2.6;
          const base = new THREE.Vector3(
            planet.position.x + Math.cos(angle) * radius * 0.92,
            Math.sin(i * 2.3) * 3.4 + 0.4,
            -3 + Math.sin(angle) * radius * 0.42
          );
          if (isMobile) base.x *= 0.72;
          const group = new THREE.Group(); group.position.copy(base);
          const color = new THREE.Color(w.color);
          // rocky island (inverted cone) + crystal core + halo ring
          const rock = new THREE.Mesh(
            new THREE.ConeGeometry(0.95, 1.7, 7),
            new THREE.MeshStandardMaterial({ color: 0x8f83c4, roughness: 0.85, metalness: 0.25, flatShading: true })
          );
          rock.rotation.x = Math.PI; rock.position.y = -0.55;
          const crystal = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.52, 0),
            new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.85, roughness: 0.2, metalness: 0.1, flatShading: true })
          );
          crystal.position.y = 0.55;
          const halo = new THREE.Mesh(
            new THREE.TorusGeometry(0.95, 0.022, 10, 64),
            new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.65 })
          );
          halo.rotation.x = Math.PI / 2.3;
          const glow = new THREE.PointLight(color, 26, 9); glow.position.y = 0.6;
          const hit = new THREE.Mesh(new THREE.SphereGeometry(1.45, 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
          hit.userData = { world: w, index: i };
          const platform = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.78, 0.22, 8), new THREE.MeshStandardMaterial({ color: 0x232a52, roughness: 0.55, metalness: 0.45, flatShading: true, emissive: color, emissiveIntensity: 0.12 }));
          platform.position.y = 0.08;
          const shard1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), crystal.material); shard1.position.set(0.72, 0.42, 0.2);
          const shard2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), crystal.material); shard2.position.set(-0.66, 0.78, -0.15);
          const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.5, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })); beacon.position.y = 1.25;
          group.add(rock, platform, crystal, shard1, shard2, beacon, halo, glow, hit);
          scene.add(group);
          pickables.push(hit);
          worldGroups.push({ group, crystal, halo, glow, base, phase: i * 0.9, world: w, lift: 0 });
        });

        // Distant structures: wireframe torus knot + small moons
        const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.6, 0.32, 90, 12),
          new THREE.MeshStandardMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.28 }));
        knot.position.set(-19, 10, -20); scene.add(knot);
        [[-12, -6, -12, 0.7, 0x22d3ee], [15, 8, -14, 0.5, 0xa855f7]].forEach(([x, y, z, r, c]) => {
          const moon = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 28),
            new THREE.MeshStandardMaterial({ color: 0xd9d2f2, emissive: c, emissiveIntensity: 0.24, roughness: 0.7 }));
          moon.position.set(x, y, z); scene.add(moon);
        });

        // Interaction
        const ray = new THREE.Raycaster();
        const pointer = new THREE.Vector2(-10, -10);
        let hovered = -1, px = 0, py = 0, tx = 0, ty = 0, downAt = 0;
        const toNDC = (e) => {
          const r = renderer.domElement.getBoundingClientRect();
          pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
          pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
          tx = pointer.x; ty = pointer.y;
        };
        const onMove = (e) => toNDC(e);
        const onDown = () => { downAt = Date.now(); };
        const onUp = (e) => {
          if (Date.now() - downAt > 350) return;
          toNDC(e); ray.setFromCamera(pointer, camera);
          const hit = ray.intersectObjects(pickables)[0];
          if (hit) router.push(`/universe#${hit.object.userData.world.slug}`);
        };
        const el = renderer.domElement;
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerdown', onDown);
        el.addEventListener('pointerup', onUp);

        const onResize = () => {
          if (!mount.clientWidth) return;
          camera.aspect = mount.clientWidth / mount.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', onResize);
        let visible = true;
        const onVis = () => { visible = !document.hidden; };
        document.addEventListener('visibilitychange', onVis);

        const clock = new THREE.Clock();
        let intro = 0;
        const animate = () => {
          raf = requestAnimationFrame(animate);
          if (!visible) return;
          const t = clock.getElapsedTime();
          const dt = Math.min(clock.getDelta(), 0.05);
          intro = Math.min(1, intro + (reduced ? 1 : 0.006));
          const ease = 1 - Math.pow(1 - intro, 3);
          px += (tx - px) * 0.045; py += (ty - py) * 0.045;
          camera.position.set(px * 2.4, 2.1 - py * 1.5 + (1 - ease) * 2.2, 30 - ease * 11.5);
          camera.lookAt(1.2, 0.2, -2);

          planet.rotation.y = t * (reduced ? 0.004 : 0.02);
          planetMat.uniforms.uTime.value = t;
          rings.rotation.y = t * 0.016;
          stars1.rotation.y = t * 0.004; stars2.rotation.y = -t * 0.0025;
          knot.rotation.x = t * 0.07; knot.rotation.y = t * 0.05;

          ray.setFromCamera(pointer, camera);
          const hit = ray.intersectObjects(pickables)[0];
          const idx = hit ? hit.object.userData.index : -1;
          if (idx !== hovered) {
            hovered = idx;
            el.style.cursor = idx >= 0 ? 'pointer' : 'default';
            hoverRef.current?.(idx >= 0 ? worlds[idx] : null);
          }
          worldGroups.forEach((wg, i) => {
            const target = i === hovered ? 1 : 0;
            wg.lift += (target - wg.lift) * 0.09;
            const bob = reduced ? 0 : Math.sin(t * 0.75 + wg.phase) * 0.34;
            wg.group.position.y = wg.base.y + bob + wg.lift * 0.85;
            const s = 1 + wg.lift * 0.3;
            wg.group.scale.setScalar(s);
            wg.crystal.rotation.y = t * (0.5 + wg.lift * 1.6);
            wg.crystal.position.y = 0.55 + (reduced ? 0 : Math.sin(t * 1.3 + wg.phase) * 0.09);
            wg.crystal.material.emissiveIntensity = 0.85 + wg.lift * 1.7;
            wg.halo.rotation.z = t * 0.4;
            wg.halo.material.opacity = 0.5 + wg.lift * 0.5;
            wg.glow.intensity = 26 + wg.lift * 70;
          });
          renderer.render(scene, camera);
        };
        animate();

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVis);
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerdown', onDown);
          el.removeEventListener('pointerup', onUp);
          scene.traverse((o) => {
            o.geometry?.dispose?.();
            if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.map?.dispose?.(); m.dispose?.(); });
          });
          renderer.dispose();
          if (el.parentNode === mount) mount.removeChild(el);
        };
      } catch (e) {
        console.error('Galaxy3D failed', e);
        setFailed(true);
      }
    }).catch(() => setFailed(true));
    return () => cleanup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (failed) return <div className="hero-fallback" aria-hidden="true" />;
  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
