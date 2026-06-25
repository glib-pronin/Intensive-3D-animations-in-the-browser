import * as THREE from "three";
import { sphereGeometry, solarSystem } from "./baseSphere";
import { textureLoader } from "./settings";

const sunTexture = textureLoader.load("src/textures/sunGlow.png");

const glowMaterial = new THREE.SpriteMaterial({
  map: sunTexture,
  blending: THREE.AdditiveBlending,
});
export const glow = new THREE.Sprite(glowMaterial);

const sunMaterial = new THREE.MeshBasicMaterial({ color: "rgb(253, 232, 0)" });
export const sun = new THREE.Mesh(sphereGeometry, sunMaterial);
sun.scale.set(5, 5, 5);
sun.add(glow);
glow.scale.set(5, 5, 5);
solarSystem.add(sun);

export const particleArray = [];
export function createParticles(){
    const geom = new THREE.BufferGeometry();

    const positions = [];
    for (let i = 0; i < 1000; i++){
        positions.push(
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 15,
        );
    };
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
		map: sunTexture,
		size: 0.2,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.7,
        depthWrite: false
    });
    const particles = new THREE.Points(geom, material);
    particleArray.push(particles)
    solarSystem.add(particles);
};






