import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const canvas = document.getElementById("canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// const ctx = canvas.getContext("2d");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.01,5000);
camera.position.set(0,50,100);
camera.lookAt(0,0,0);

let positions = [];
let colors = [];
const lineGeometry = new THREE.BufferGeometry().setFromPoints(positions);
const lineMaterial = new THREE.LineBasicMaterial({vertexColors:true});



// const MAX_POINTS=10000;
// const positions = new Float32Array(MAX_POINTS*3);
// let count = 0;
// dotGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3))
// dotGeometry.setDrawRange(0,0);

// const dot = new THREE.Points(dotGeometry,dotMaterial);
// scene.add(dot);

const line = new THREE.Line(lineGeometry,lineMaterial);
scene.add(line);

const controls = new OrbitControls(camera,canvas);

const renderer = new THREE.WebGLRenderer({canvas});
renderer.setSize(window.innerWidth, window.innerHeight);

let x = 1.0;
let y = 1.0;
let z = 1.0;

let sig = 10.0;
let rho = 28.0;
let beta = 8.0/3.0;

let dt = 0.01;

// ctx.translate(canvas.width/2,canvas.height/2);
let hue = 0;


function animate(){
    let dx = (sig*(y-x))*dt;
    let dy = (x*(rho-z) - y)*dt;
    let dz = (x*y - beta*z )*dt;

    x = x + dx;
    y = y + dy;
    z = z + dz;

    console.log(x,y,z);
    // dotGeometry.attributes.vertices.push(new THREE.Vector3(x,y,z));
    
    // ctx.fillRect(x,y,1,1);
    // if(count<MAX_POINTS){

    //     positions[count*3] = x;
    //     positions[count*3+1] = y;
    //     positions[count*3+2] = z;
        
    //     count++;
    //     dotGeometry.setDrawRange(0,count);
    //     dotGeometry.attributes.position.needsUpdate = true;
    // }

    let color = new THREE.Color();
    color.setHSL(hue,1,0.5);
    hue+=0.0001;
    colors.push(color.r,color.g,color.b);

    positions.push(new THREE.Vector3(x,y,z));
    let geometry = new THREE.BufferGeometry().setFromPoints(positions);
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    line.geometry.dispose();
    line.geometry = geometry;

    
    renderer.render(scene,camera);
    requestAnimationFrame(animate);
}

animate();