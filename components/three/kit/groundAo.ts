import * as THREE from "three";

/**
 * Weiche Kontaktschatten am Boden.
 * Einmal beim Start wird das Modell von unten betrachtet: Was dicht über dem Boden steht, verdunkelt ihn.
 * Das Ergebnis ist ein kleines Graubild, das die Bodenmaterialien beim Zeichnen mitlesen.
 */
export type GroundAoArea = { minX: number; minZ: number; width: number; depth: number };

export type GroundAo = {
  /** Gibt ein Bodenmaterial mit Kontaktschatten zurück. */
  apply: <T extends THREE.MeshStandardMaterial>(material: T, strength?: number) => T;
  /** Rechnet das Schattenbild. `objects` sind alle festen Teile, die auf dem Boden stehen. */
  render: (gl: THREE.WebGLRenderer, objects: THREE.Object3D[]) => void;
  dispose: () => void;
};

const QUAD_VERTEX = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

const BLUR_FRAGMENT = `
varying vec2 vUv;
uniform sampler2D map;
uniform vec2 direction;
void main() {
  float sum = 0.0;
  float total = 0.0;
  for (int i = -10; i <= 10; i++) {
    float x = float(i) / 10.0;
    float w = exp(-x * x * 4.0);
    sum += texture2D(map, vUv + direction * x).r * w;
    total += w;
  }
  gl_FragColor = vec4(vec3(sum / total), 1.0);
}`;

export function createGroundAo(area: GroundAoArea, reach = 2.4): GroundAo {
  const near = { value: null as THREE.Texture | null };
  const far = { value: null as THREE.Texture | null };
  const rect = { value: new THREE.Vector4(area.minX, area.minZ, area.width, area.depth) };
  const targets: THREE.WebGLRenderTarget[] = [];
  const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  blank.needsUpdate = true;
  near.value = blank;
  far.value = blank;

  return {
    apply(material, strength = 1) {
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uAoNear = near;
        shader.uniforms.uAoFar = far;
        shader.uniforms.uAoRect = rect;
        shader.uniforms.uAoStrength = { value: strength };
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vAoPos;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAoPos = position;");
        shader.fragmentShader = shader.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying vec3 vAoPos;\nuniform sampler2D uAoNear;\nuniform sampler2D uAoFar;\nuniform vec4 uAoRect;\nuniform float uAoStrength;",
          )
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
            {
              vec2 aoUv = (vAoPos.xz - uAoRect.xy) / uAoRect.zw;
              float ao = texture2D(uAoNear, aoUv).r * 0.3 + texture2D(uAoFar, aoUv).r * 0.34;
              diffuseColor.rgb *= 1.0 - ao * uAoStrength;
            }`,
          );
      };
      material.customProgramCacheKey = () => "ground-ao";
      material.needsUpdate = true;
      return material;
    },

    render(gl, objects) {
      const width = 768;
      const height = Math.round((768 * area.depth) / area.width);
      const make = () => {
        const t = new THREE.WebGLRenderTarget(width, height, { depthBuffer: true });
        targets.push(t);
        return t;
      };
      const raw = make();
      const tmp = make();
      const nearTarget = make();
      const farTarget = make();

      const heightMaterial = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { reach: { value: reach } },
        vertexShader: "varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: "varying float vY; uniform float reach; void main() { float a = clamp(1.0 - max(vY, 0.0) / reach, 0.0, 1.0); gl_FragColor = vec4(vec3(a * a), 1.0); }",
      });
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0, 0, 0);
      for (const object of objects) {
        object.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (!mesh.isMesh || !mesh.castShadow) return;
          scene.add(new THREE.Mesh(mesh.geometry, heightMaterial));
        });
      }
      const camera = new THREE.OrthographicCamera(-area.width / 2, area.width / 2, area.depth / 2, -area.depth / 2, 0, 30);
      camera.position.set(area.minX + area.width / 2, 0.16, area.minZ + area.depth / 2);
      camera.up.set(0, 0, 1);
      camera.lookAt(camera.position.x, 10, camera.position.z);

      const blurMaterial = new THREE.ShaderMaterial({
        depthTest: false,
        uniforms: { map: { value: null }, direction: { value: new THREE.Vector2() } },
        vertexShader: QUAD_VERTEX,
        fragmentShader: BLUR_FRAGMENT,
      });
      const quadScene = new THREE.Scene();
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blurMaterial);
      quad.frustumCulled = false;
      quadScene.add(quad);
      const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const before = { target: gl.getRenderTarget(), tone: gl.toneMapping, shadows: gl.shadowMap.enabled };
      gl.toneMapping = THREE.NoToneMapping;
      gl.shadowMap.enabled = false;
      const blur = (from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget, meters: number) => {
        blurMaterial.uniforms.map.value = from.texture;
        blurMaterial.uniforms.direction.value.set(meters / area.width, 0);
        gl.setRenderTarget(tmp);
        gl.render(quadScene, quadCamera);
        blurMaterial.uniforms.map.value = tmp.texture;
        blurMaterial.uniforms.direction.value.set(0, meters / area.depth);
        gl.setRenderTarget(to);
        gl.render(quadScene, quadCamera);
      };
      gl.setRenderTarget(raw);
      gl.render(scene, camera);
      blur(raw, nearTarget, 0.55);
      blur(raw, farTarget, 2.2);
      gl.setRenderTarget(before.target);
      gl.toneMapping = before.tone;
      gl.shadowMap.enabled = before.shadows;

      near.value = nearTarget.texture;
      far.value = farTarget.texture;
      heightMaterial.dispose();
      blurMaterial.dispose();
      quad.geometry.dispose();
    },

    dispose() {
      near.value = blank;
      far.value = blank;
      for (const t of targets) t.dispose();
      targets.length = 0;
      blank.dispose();
    },
  };
}
