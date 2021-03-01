import React from 'react';
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
<<<<<<< HEAD
import {RectAreaLightHelper} from 'three/examples/jsm/helpers/RectAreaLightHelper'
import { DragControls } from "three/examples/jsm/controls/DragControls";
import logo from './logo.svg';
=======
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper'
import { DragControls } from "three/examples/jsm/controls/DragControls";
import SpriteText from 'three-spritetext';
>>>>>>> a744ae7... add focus project and delete group
import * as THREE from "three";
import './App.css';
import busteGLB from './3Dmodel/buste.glb'
class App extends React.Component {


  componentDidMount() {
<<<<<<< HEAD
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
=======
    var tagetList = []

    var titleTab = [
      "Thot",
      "Spectra",
      "Ko-notes",
      "SuperMirror"
    ]
    var descTab = [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    ]
    //scene
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0);
    //container
    const container = document.getElementById('container')
    //camera
    var camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 10000);
    camera.position.z = 12;
    camera.position.y = 1;
    //renderer
    var renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    document.addEventListener('mousedown', onDocumentMouseDown, false);

    //init text

    // var text = new SpriteText('THOT', 0.5);

    //init spheres
    var objects = [];
    var material = new THREE.MeshStandardMaterial({ color: 0xffffff });
    var geometry = new THREE.DodecahedronBufferGeometry(0.5, 0);

    const count = 5;
    var t_val = []
    for (let i = 0; i < count; i++) {

      const mesh = new THREE.Mesh(geometry, material);

      const t = i / count * 2 * Math.PI;
      t_val.push(t)
      mesh.position.x = Math.cos(t) * 3;
      mesh.position.y = 3
      mesh.position.z = Math.sin(t) * 3;
      scene.add(mesh);
      objects.push(mesh);
    }

    // var sphere1 = new THREE.Mesh(geometry, material);
    // var sphere2 = new THREE.Mesh(geometry, material);
    // var sphere3 = new THREE.Mesh(geometry, material);
    // var sphere4 = new THREE.Mesh(geometry, material);
    // var sphere5 = new THREE.Mesh(geometry, material);
    // sphere1.position.set(2,3,0)
    // sphere2.position.set(0.5,3,2.06)
    // sphere3.position.set(0.5,3,-2.06)
    // sphere4.position.set(-1.5,3,-1.2)
    // sphere5.position.set(-1.5,3,1.2)

    // objects.push(sphere1, sphere2, sphere3, sphere4, sphere5)
    // const groupSphere = new THREE.Group();
    // groupSphere.add(text)
    // scene.add(sphere1);
    // scene.add(sphere2);
    // scene.add(sphere3);
    // scene.add(sphere4);
    // scene.add(sphere5);
    // tagetList.push(sphere1)
    // scene.add(groupSphere)
    //init buste
    const busteMaterial = new THREE.MeshStandardMaterial({ roughness: 0.1, metalness: 0.5 });
    var theModel;
    const MODEL_PATH = busteGLB
    var loader = new GLTFLoader();

    loader.load(MODEL_PATH, function (gltf) {//loader

      theModel = gltf.scene;

      // Dimensions du modèle 3D   
      theModel.scale.set(.01, .01, .01);

      // Positionnement du modèle sur l'axe y  
      theModel.position.set(-0.2, 0, -0.5)
      theModel.traverse(child => {
        if (child.material) child.material = busteMaterial;
        //child.material.metalness = 0 //pour mettre texture original

      });
      // Ajoute le modèle à la scène
      scene.add(theModel);

    }, undefined, function (error) {
      console.error(error)
    });



    //init lights 

    var followLight = new THREE.SpotLight(0xffffff, 2.3, 20, 7, 1);
    followLight.position.set(0, 2, 17);

    scene.add(followLight)
    const AmbientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(AmbientLight);


    var color = 0x00ff00
    var width = 0.05;
    var height = 1000;
    var intensity = 70
    //milieu
    const rectLight1 = new THREE.RectAreaLight(color, intensity, width, height);
    rectLight1.position.set(0, 15, 0);
    rectLight1.lookAt(0, 0, 0);
    scene.add(rectLight1)
    const rectLightHelper1 = new RectAreaLightHelper(rectLight1);
    rectLight1.add(rectLightHelper1);
    const rectLight2 = new THREE.RectAreaLight(color, intensity, width, height);
    rectLight2.position.set(0, -8, 0);
    rectLight2.lookAt(0, 0, 0);
    scene.add(rectLight2)
    const rectLightHelper2 = new RectAreaLightHelper(rectLight2);
    rectLight2.add(rectLightHelper2);
    // droit
    const rectLight3 = new THREE.RectAreaLight(color, intensity, width, height);
    rectLight3.position.set(10, 15, 0);
    rectLight3.lookAt(10, 0, 0);
    scene.add(rectLight3)
    const rectLightHelper3 = new RectAreaLightHelper(rectLight3);
    rectLight3.add(rectLightHelper3);
    const rectLight4 = new THREE.RectAreaLight(color, intensity, width, height);
    rectLight4.position.set(10, -8, 0);
    rectLight4.lookAt(10, 0, 0);
    scene.add(rectLight4)
    const rectLightHelper4 = new RectAreaLightHelper(rectLight4);
    rectLight4.add(rectLightHelper4);
    //gauche
    const rectLight5 = new THREE.RectAreaLight(color, intensity, width, height);
    rectLight5.position.set(-10, 15, 0);
    rectLight5.lookAt(-10, 0, 0);
    scene.add(rectLight5)
    const rectLightHelper5 = new RectAreaLightHelper(rectLight5);
    rectLight5.add(rectLightHelper5);
    const rectLight6 = new THREE.RectAreaLight(color, intensity, width, height);
    rectLight6.position.set(-10, -8, 0);
    rectLight6.lookAt(-10, 0, 0);
    scene.add(rectLight6)
    const rectLightHelper6 = new RectAreaLightHelper(rectLight6);
    rectLight6.add(rectLightHelper6);


    function createDESC(title, desc) {
      if (document.getElementById("divText") != null) {
        document.getElementById("divText").removeChild(document.getElementById("pTitle"))
        document.getElementById("divText").removeChild(document.getElementById("pDesc"))
        document.getElementById("divText").remove()
      }
      var divText = document.createElement("div")
      divText.setAttribute("id", "divText")
      var pTitle = document.createElement("p")
      pTitle.setAttribute("id", "pTitle")
      pTitle.innerHTML = title
      var pDesc = document.createElement('p')
      pDesc.setAttribute("id", "pDesc")
      pDesc.innerHTML = desc
      container.appendChild(divText)
      divText.appendChild(pTitle)
      divText.appendChild(pDesc)

    }

    function zoomOnObject(object){

          camera.position.set(object.position.x, object.position.y, object.position.z + 2)

      camera.lookAt(object.position)
    }
    // var orbitControls = new OrbitControls(camera, renderer.domElement);
    // orbitControls.enableDamping = true;
    // orbitControls.dampingFactor = 0.1;
    // var counter = 0
    // var rdx = 0
    // const dragControls = new DragControls( objects, camera, renderer.domElement );
    // dragControls.addEventListener( 'dragstart', function () { orbitControls.enabled = false; } );
    // dragControls.addEventListener( 'drag' , function (event) { 
    //   event.object.rotation.x =0
    //   event.object.rotation.y = 0
    //   groupSphere.rotation.y -= 0.0035
    // });
    // dragControls.addEventListener( 'dragend', function () { orbitControls.enabled = true; rotationAnimCheck =true } );
    var positionAnimCheck = true

    //mouse click

    var mouse = new THREE.Vector2();
    var raycaster = new THREE.Raycaster();
    renderer.domElement.addEventListener('click', onClick, false);
    function onClick(event) {
      event.preventDefault();

      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      var intersects = raycaster.intersectObject(scene, true);

      if (intersects.length > 0 ) {
      
        var object = intersects[0].object;
        console.log(object);
        if (object.id> 10 && object.id < 16) {
          
          positionAnimCheck = false
          zoomOnObject(object)
          createDESC(titleTab[object.id - 11], descTab[object.id - 11])
        }
      }

      renderer.render(scene, camera);
    }

    function animate() {
      // orbitControls.update();
      // followLight.position.copy(camera.position ); 
      // text.position.set(sphere1.position.x+1.4, sphere1.position.y, sphere1.position.z)

      requestAnimationFrame(animate);
      // rdx = rd(0.09,0.15)
      rotationAnim()
      renderer.render(scene, camera);
    }
    var u = 0

    function rotationAnim() {

      var rotate_val = [0.01, 0.014, 0.01, 0.015, 0.01, 0.01, 0.013, 0.01, 0.012, 0.01]

      var i = 0
      for (let object of objects) {

        object.rotation.z += rotate_val[i];
        object.rotation.x += rotate_val[i + 1];
        if (positionAnimCheck == true) {
          object.position.x = Math.cos(t_val[i] + u) * 3;
          object.position.z = Math.sin(t_val[i] + u) * 3;
        }
        i += 1
      }
      u += 0.01


    }

    function onDocumentMouseDown(event) {

      event.preventDefault();
      console.log(event);
    }
    animate();
  }
  render() {
    return (
      <div>
        <div id="container">

        </div>

      </div>
>>>>>>> a744ae7... add focus project and delete group
    );
  }
}

export default App;
