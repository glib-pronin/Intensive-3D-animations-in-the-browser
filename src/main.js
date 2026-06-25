import {renderer, scene, camera} from './settings'
import {planets, createOrbit, planetInfo} from './planets'
import {createStar, starsArray} from './stars'
import {sun, createParticles, glow, particleArray} from './sun'
import { solarSystem } from './baseSphere'
import $ from 'jquery'
import * as THREE from 'three'
$(()=>{
		function addInfo(planet){
		const info = planetInfo[planet]
		$("#planetName").text(planet)
		$("#planetDescription").text(info.description)
		$("#planetType").text(info.type)
		$("#planetDiameter").text(info.diameter)
		$("#planetWeight").text(info.weight)
		$("#planetDistance").text(info.distance)
		$("#orbitalPeriod").text(info.orbitalPeriod)
		$("#planetTemperature").text(info.temperature)
		$("#panel").fadeIn(500)
	}

	const buttonsDiv = $("<div>").addClass("buttons");
	$("body").append(buttonsDiv);
	let chosenPlanet = null
	planets.forEach((planet) => {
		solarSystem.add(createOrbit(planet.distance))
		const button = $("<button>")
			.text(planet.name)
			.addClass("button")
			.on("click", () => {
				chosenPlanet = planet.planet;
				addInfo(planet.name)
			});
		buttonsDiv.append(button);
	});
	const sunButton = $("<button>")
		.text("Sun")
		.addClass("button")
		.on("click", () => {
			chosenPlanet = null;
			$("#panel").fadeOut(500)
		});
	buttonsDiv.append(sunButton);

	createStar()
	createParticles()
	let time = 0.01
	let initialPositionZ = 70;
	let cameraZ = 50;

	$(window).on("wheel", (event) => {
		const y = event.originalEvent.deltaY;
		console.log(`y=${y}`);
		
		initialPositionZ += y * 0.1;
		initialPositionZ = Math.max(10, Math.min(200, initialPositionZ));
	});
	function animate() {
		time += 0.01
		if (chosenPlanet) {
			const vector = new THREE.Vector3();
			chosenPlanet.getWorldPosition(vector);
			

			camera.position.x = vector.x + Math.cos(time) * 20;
			camera.position.y = vector.y + 10;
			camera.position.z = vector.z + Math.sin(time) * 20;
			camera.lookAt(vector);
		} else {
			cameraZ += (initialPositionZ - cameraZ) * 0.05;
			camera.position.x = cameraZ;
			camera.position.z = cameraZ;
			camera.lookAt(0, 0, 0);
		}


		const sin = 1+Math.sin(time*2)*0.05
		sun.scale.set(5*sin, 5*sin, 5*sin)
		glow.scale.set(5*sin, 5*sin, 5*sin)
		glow.material.opacity = sin

		planets.forEach((planet) => {
			planet.planetGroup.rotation.y += planet.speed;
			planet.planet.rotation.y += planet.speed;
		});
		starsArray.forEach((star)=>{		
			const coords = star.geometry.attributes.position.array
			for (let i = 2; i<coords.length; i+=3) {
				coords[i] += 0.5
				if (coords[i]>500){
					coords[i] = -500
				}
			}
			star.geometry.attributes.position.needsUpdate = true
		})
		particleArray.forEach((part) => {
		const positions = part.geometry.attributes.position.array;
		for (let counter = 0; counter < positions.length; counter += 3) {
			positions[counter] += positions[counter] * 0.01;
			positions[counter + 1] += positions[counter + 1] * 0.01;
			positions[counter + 2] += positions[counter + 2] * 0.01;

			if (positions[counter] > 20 || positions[counter + 1] > 20 || positions[counter + 2] > 20
			) {
				positions[counter] = (Math.random() - 0.5) * 15;
				positions[counter + 1] = (Math.random() - 0.5) * 15;
				positions[counter + 2] = (Math.random() - 0.5) * 15;
			}
		}
		part.geometry.attributes.position.needsUpdate = true;
		});


		renderer.render(scene, camera);
	}


	renderer.setAnimationLoop(animate);
})