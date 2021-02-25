import React from 'react';
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import {RectAreaLightHelper} from 'three/examples/jsm/helpers/RectAreaLightHelper'
import { DragControls } from "three/examples/jsm/controls/DragControls";
import logo from './logo.svg';
import * as THREE from "three";
import './App.css';
import busteGLB from './3Dmodel/buste.glb'
class App extends React.Component {


  componentDidMount() {
    var objects = [];
    
    function rotationAnim() {
      if (rotationAnimCheck == true) {
        sphere1.rotation.x += 0.01;
        sphere2.rotation.x -= 0.014;
        sphere1.rotation.y += 0.01;
        sphere2.rotation.y -= 0.015;
        sphere3.rotation.x -= 0.01;
        sphere3.rotation.y += 0.01;
        sphere4.rotation.x -= 0.013;
        sphere4.rotation.y -= 0.01;
        sphere5.rotation.x += 0.012;
        sphere5.rotation.y += 0.01;
        groupSphere.rotation.y += 0.0035
      }

    }
    function rd(min, max)
    {
     return Math.floor(Math.random() * (max - min + 1)) + min;
    }
  
    // === THREE.JS CODE START ===
    var scene = new THREE.Scene();


 


    scene.background = new THREE.Color(0x0);

    var camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 10000);
    camera.position.z = 12;
    camera.position.y = 1;
    scene.add(camera)
 
    var renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setSize( window.innerWidth, window.innerHeight );
    document.getElementById('container').appendChild(renderer.domElement);



    //sphere
    var material = new THREE.MeshStandardMaterial( { color: 0xffffff } );
    var geometry = new THREE.DodecahedronBufferGeometry(0.5,0);

    const sphere1 = new THREE.Mesh(geometry, material);
    const sphere2 = new THREE.Mesh(geometry, material);
    const sphere3 = new THREE.Mesh(geometry, material);
    const sphere4 = new THREE.Mesh(geometry, material);
    const sphere5 = new THREE.Mesh(geometry, material);
    sphere1.position.set(2,3,0)
    sphere2.position.set(0.5,3,2.06)
    sphere3.position.set(0.5,3,-2.06)
    sphere4.position.set(-1.5,3,-1.2)
    sphere5.position.set(-1.5,3,1.2)
    
    objects.push(sphere1, sphere2, sphere3, sphere4, sphere5)
    const groupSphere = new THREE.Group();
    groupSphere.add(sphere1);
    groupSphere.add(sphere2);
    groupSphere.add(sphere3);
    groupSphere.add(sphere4);
    groupSphere.add(sphere5);
    scene.add(groupSphere)
    const busteMaterial = new THREE.MeshStandardMaterial( {roughness:0.1, metalness:0.5} );

     const axesHelper = new THREE.AxesHelper( 10); scene.add( axesHelper );
    scene.add(axesHelper)

//-------------------------- début chargement des lumières--------------------------------------// début point light 1



// fin point light 1// début point light 2

 var followLight = new THREE.SpotLight(0xffffff,2.3,20,7,1);
 followLight.position.set(camera.position);

scene.add(followLight)
var spotLightHelper = new THREE.SpotLightHelper(followLight)
scene.add(spotLightHelper)
const AmbientLight = new THREE.AmbientLight( 0xffffff,0.2);
scene.add( AmbientLight );


var color = 0x00ff00
var width = 0.05;
var height = 1000;
var intensity = 70
//milieu
const rectLight1 = new THREE.RectAreaLight( color, intensity,  width, height );
rectLight1.position.set( 0, 15, 0 );
rectLight1.lookAt( 0, 0, 0 );
scene.add( rectLight1 )
const rectLightHelper1 = new RectAreaLightHelper( rectLight1 );
rectLight1.add( rectLightHelper1 );
const rectLight2 = new THREE.RectAreaLight( color, intensity,  width, height );
rectLight2.position.set( 0, -8, 0 );
rectLight2.lookAt( 0, 0, 0 );
scene.add( rectLight2 )
const rectLightHelper2 = new RectAreaLightHelper( rectLight2 );
rectLight2.add( rectLightHelper2 );
// droit
const rectLight3 = new THREE.RectAreaLight( color, intensity,  width, height );
rectLight3.position.set( 10, 15, 0 );
rectLight3.lookAt( 10, 0, 0 );
scene.add( rectLight3 )
const rectLightHelper3 = new RectAreaLightHelper( rectLight3 );
rectLight3.add( rectLightHelper3 );
const rectLight4 = new THREE.RectAreaLight( color, intensity,  width, height );
rectLight4.position.set( 10, -8, 0 );
rectLight4.lookAt( 10, 0, 0 );
scene.add( rectLight4 )
const rectLightHelper4 = new RectAreaLightHelper( rectLight4);
rectLight4.add( rectLightHelper4 );
//gauche
const rectLight5 = new THREE.RectAreaLight( color, intensity,  width, height );
rectLight5.position.set( -10, 15, 0 );
rectLight5.lookAt( -10, 0, 0 );
scene.add( rectLight5 )
const rectLightHelper5 = new RectAreaLightHelper( rectLight5 );
rectLight5.add( rectLightHelper5 );
const rectLight6 = new THREE.RectAreaLight( color, intensity,  width, height );
rectLight6.position.set( -10, -8, 0 );
rectLight6.lookAt( -10, 0, 0 );
scene.add( rectLight6 )
const rectLightHelper6 = new RectAreaLightHelper( rectLight6);
rectLight6.add( rectLightHelper6 );
//--------------------fin chargement des lumières--------------




    var theModel;
    const MODEL_PATH = busteGLB
    var loader = new GLTFLoader();
    loader.load(MODEL_PATH, function (gltf) {
    
      theModel = gltf.scene;
    
      // Dimensions du modèle 3D   
      theModel.scale.set(.01, .01, .01);
            
      // Positionnement du modèle sur l'axe y  
      theModel.position.set(-0.2,0,-0.5)
      theModel.traverse( child => {
        if ( child.material ) child.material = busteMaterial;
        //child.material.metalness = 0 //pour mettre texture original
    
    } );
      // Ajoute le modèle à la scène
      scene.add(theModel);
              
      }, undefined, function (error) {
              console.error(error)
          });



    var orbitControls = new OrbitControls(camera, renderer.domElement);
    orbitControls.enableDamping = true;
    orbitControls.dampingFactor = 0.1;
    var counter = 0
    var rdx = 0
    const dragControls = new DragControls( objects, camera, renderer.domElement );
		dragControls.addEventListener( 'dragstart', function () { orbitControls.enabled = false; } );
    dragControls.addEventListener( 'drag' , function (event) { 
    event.object.rotation.x =0
    event.object.rotation.y = 0
    groupSphere.rotation.y -= 0.0035
  });
		dragControls.addEventListener( 'dragend', function () { orbitControls.enabled = true; rotationAnimCheck =true } );
    var rotationAnimCheck = true
    function animate(){
      orbitControls.update();
      followLight.position.copy(camera.position ); 
      requestAnimationFrame( animate );
      // rdx = rd(0.09,0.15)
      rotationAnim()
      renderer.render( scene, camera );
            }
    animate();
    // === THREE.JS EXAMPLE CODE END ===
  }
  render() {
  return (
    <div>
      <div id="container"></div>
    </div>
    );
  }
}

export default App;
