const THREE = window.MINDAR.IMAGE.THREE;
import {loadGLTF, loadAudio} from "./libs/loader.js";

document.addEventListener('DOMContentLoaded', () => {
	const start = async() => {
		const mindarThree = new window.MINDAR.IMAGE.MindARThree({
			container: document.body,
			imageTargetSrc: './abc.mind',
			maxTrack: 3,
		});
		
		const {renderer, scene, camera} = mindarThree;
		
		const light = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
		scene.add(light);
		
		const Fish = await loadGLTF("./Fish/scene.gltf");
		Fish.scene.scale.set(0.5, 0.5, 0.5);
		
		const FishMixer = new THREE.AnimationMixer(Fish.scene);
		const FishAction = FishMixer.clipAction(Fish.animations[0]);
		FishAction.play();
		// calling FishClip and we are loading the audio from our hard disk
		const FishAclip = await loadAudio("./sound/Fish.mp3");
		// we instantiated the THREE listener component using airListener variable
		const airListener = new THREE.AudioListener();
		// instantiated a speaker positional audio as FishAudio
		const FishAudio = new THREE.PositionalAudio(airListener);	
		
		
		const Goat = await loadGLTF("./Goat/scene.gltf");
		Goat.scene.scale.set(0.2, 0.2, 0.2);
		
		const GoatMixer = new THREE.AnimationMixer(Goat.scene);
		const GoatAction = GoatMixer.clipAction(Goat.animations[0]);
		GoatAction.play();
		
		const GoatAclip = await loadAudio("./sound/Goat.mp3");
		const GoatListener = new THREE.AudioListener();
		const GoatAudio = new THREE.PositionalAudio(GoatListener);	
		
		const Hat = await loadGLTF("./Hat/scene.gltf");
		Hat.scene.scale.set(0.3, 0.3, 0.3);
		Hat.scene.position.set(0, -0.1, 0);
		
		const HatMixer = new THREE.AnimationMixer(Hat.scene);
		const HatAction = HatMixer.clipAction(Hat.animations[0]);
		HatAction.play();
		
		const HatAclip = await loadAudio("./sound/Hat.mp3");
		const HatListener = new THREE.AudioListener();
		const HatAudio = new THREE.PositionalAudio(HatListener);	
		
		const FishAnchor = mindarThree.addAnchor(0);
		FishAnchor.group.add(Fish.scene);
		// added listener to the camera
		camera.add(airListener);
		// we set the referal distance from which the audio should fade out
		FishAudio.setRefDistance(100);
		// set the buffer of audio to stream
		FishAudio.setBuffer(FishAclip);
		// we sset the audio to loop
		FishAudio.setLoop(true);
		// we added the audio to the anchor of Fish which will be activated on seeing  the Fish image
		FishAnchor.group.add(FishAudio)
		
		// make Fish audio play only when the target of Fish image is detected
		FishAnchor.onTargetFound = () => {
			FishAudio.play();
		}
		// make Fish audio pause then the target image is lost in the camera
		FishAnchor.onTargetLost = () => {
			FishAudio.pause();
		}
		
		
		const GoatAnchor = mindarThree.addAnchor(1);
		GoatAnchor.group.add(Goat.scene);
		
		camera.add(GoatListener);
		GoatAudio.setRefDistance(100);
		GoatAudio.setBuffer(GoatAclip);
		GoatAudio.setLoop(true);
		GoatAnchor.group.add(GoatAudio)
		GoatAnchor.onTargetFound = () => {
			GoatAudio.play();
		}
		GoatAnchor.onTargetLost = () => {
			GoatAudio.pause();
		}
		
		
		const HatAnchor = mindarThree.addAnchor(2);
		HatAnchor.group.add(Hat.scene);
		
		camera.add(HatListener);
		HatAudio.setRefDistance(100);
		HatAudio.setBuffer(HatAclip);
		HatAudio.setLoop(true);
		HatAnchor.group.add(HatAudio)
		HatAnchor.onTargetFound = () => {
			HatAudio.play();
		}
		HatAnchor.onTargetLost = () => {
			HatAudio.pause();
		}
		
		const clock = new THREE.Clock();
		
		
		await mindarThree.start();		
		
		renderer.setAnimationLoop(() => {
			const delta = clock.getDelta();
			FishMixer.update(delta);
			GoatMixer.update(delta);
			HatMixer.update(delta);
			Hat.scene.rotation.set(0, Hat.scene.rotation.y + delta, 0);
			renderer.render(scene, camera);
		});
	}
	start();
	
});
