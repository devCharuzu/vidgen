// Style 5: 3D clay on a little film set, moved twelve times a second like real stop motion. Made with three.js.
import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import '@fontsource/titan-one/400.css';
import * as THREE from 'three';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {Font} from 'three/examples/jsm/loaders/FontLoader.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {bounce, captionAt, cues, go, H, headline, hopOut, perform, rand, shots, useFonts, useTime, W} from './scene';

const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z), PX = 3.376 / 1080;
/** The surface shimmers a little from one picture to the next, as clay does when fingers have touched it. */
const boil = {value: 0};
const NOISE = `varying vec3 vClay; uniform float uBoil;
float hash3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float lump(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float clayTop(vec3 p){ float a = lump(p*7.+uBoil), b = lump(p*19.+uBoil*2.), print = sin((p.x*.6+p.y+a*.16)*150.)*smoothstep(.52,.74,lump(p*3.6+11.)); return a*.62+b*.24+print*.026; }`;
const clay = (color: string, o: {baked?: boolean; rough?: number; bump?: number; glow?: string} = {}) => {
	const m = new THREE.MeshStandardMaterial({color, roughness: o.rough ?? 0.74, vertexColors: !!o.baked, emissive: o.glow ?? '#000', emissiveIntensity: o.glow ? 0.55 : 0});
	m.onBeforeCompile = (s) => {
		s.uniforms.uBoil = boil;
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vClay;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvClay = position*length(modelMatrix[0].xyz);');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE}`)
			.replace('#include <color_fragment>', o.baked ? '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(.42,.27,.33),vec3(1.),vColor.a); diffuseColor.a = 1.;' : '#include <color_fragment>')
			.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
				{ float top = clayTop(vClay)*${(o.bump ?? 0.03).toFixed(4)}; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1)*faceDirection; normal = normalize(abs(det)*normal-sign(det)*(dFdx(top)*r1+dFdy(top)*r2)); }`);
	};
	m.customProgramCacheKey = () => `clay${!!o.baked}${o.bump ?? 0.03}`;
	return m;
};
const shade = (o: THREE.Object3D) => { o.traverse((m) => { if ((m as THREE.Mesh).isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };
const put = <T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
const ball = (m: THREE.Material, x: number, y: number, z: number, sx: number, sy = sx, sz = sx) => { const b = put(new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), m), x, y, z); b.scale.set(sx, sy, sz); return b; };
const slab = (m: THREE.Material, w: number, h: number, d: number, r: number) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, r), m);
const roll = (m: THREE.Material, points: THREE.Vector3[], r: number, n = 24) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), n, r, 12), m)); for (const p of [points[0], points[points.length - 1]]) g.add(ball(m, p.x, p.y, p.z, r)); return g; };
const arc = (m: THREE.Material, r: number, tube: number, from: number, to: number) => roll(m, Array.from({length: 9}, (_, i) => { const a = from + ((to - from) * i) / 8; return V(Math.cos(a) * r, Math.sin(a) * r); }), tube, 28);
const frame = (w: number, h: number, r: number) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };

const build = async (canvas: HTMLCanvasElement) => {
	const [doll, font] = await Promise.all([new GLTFLoader().loadAsync(staticFile('samples/doll.glb')), fetch(staticFile('samples/titan-one.json')).then((a) => a.json()).then((j) => new Font(j))]);
	const part = (name: string) => (doll.scene.getObjectByName(name) as THREE.Mesh).geometry;
	const r = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true}); r.setSize(W, H, false);
	r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
	const scene = new THREE.Scene(); scene.background = new THREE.Color('#8fd3c6'); scene.fog = new THREE.Fog('#a9dccb', 14, 24);
	const cam = new THREE.PerspectiveCamera(26, W / H, 0.1, 60);
	scene.add(new THREE.HemisphereLight('#fff4e4', '#d9a58a', 1.5));
	const sun = new THREE.DirectionalLight('#fff0d8', 3.1); sun.position.set(-3.6, 7.2, 6.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -3.6, right: 3.6, top: 5.4, bottom: -2.4, near: 1, far: 20}); sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; scene.add(sun);
	const spill = new THREE.PointLight('#dcff70', 0, 3.4, 1.6); spill.position.set(0.5, 1.2, 0.75); scene.add(spill);
	const rim = new THREE.DirectionalLight('#ffd0e6', 1.1); rim.position.set(5, 4, -4); scene.add(rim);

	// The set
	const wall = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 16, 48, 1, true, Math.PI * 0.65, Math.PI * 0.7), new THREE.MeshLambertMaterial({color: '#9fdccb', side: THREE.BackSide})); wall.position.set(0, 4, 3.4); scene.add(wall);
	const floor = new THREE.Mesh(new THREE.CircleGeometry(12, 48), clay('#f2cf95', {bump: 0.05})); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
	const set = new THREE.Group(); scene.add(set);
	for (const [x, z, w, h, c] of [[-2.1, -3.2, 2.5, 1.25, '#57b384'], [2.2, -3.4, 2.7, 1.5, '#3f9d77'], [0.3, -2.7, 2.2, 0.75, '#79c98f']] as const) set.add(ball(clay(c, {bump: 0.06}), x, -0.1, z, w, h, 0.9));
	const sunDisc = new THREE.Group(); sunDisc.add(ball(clay('#ffc93c', {bump: 0.05}), 0, 0, 0, 1.24, 1.24, 0.22)); const orange = clay('#f58a2c'); const mark = new THREE.Group(); mark.add(arc(orange, 0.56, 0.1, Math.PI * 0.72, Math.PI * 2.28), roll(orange, [V(0, 0.28), V(0, 0.5), V(0, 0.76)], 0.1)); mark.position.z = 0.24; sunDisc.add(mark); set.add(put(sunDisc, 0.1, 2.2, -2.5));
	const white = clay('#fffaf0'), string = new THREE.MeshBasicMaterial({color: '#f4ead2'}), clouds = [[-1.28, 2.55, -1.1, 0.72], [1.36, 2.75, -1.3, 0.66]].map(([x, y, z, s]) => { const g = new THREE.Group(); g.add(ball(white, -0.34, 0, 0, 0.27, 0.22, 0.22), ball(white, 0, 0.12, 0, 0.36, 0.32, 0.26), ball(white, 0.36, 0, 0, 0.29, 0.23, 0.22)); for (const dx of [-0.25, 0.28]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 6), string); g.add(put(l, dx, 3.1, 0)); } g.scale.setScalar(s); set.add(put(g, x, y, z)); return g; });
	const purple = clay('#7a4fc4'), gold = clay('#ffc93c'), plugs = [[-1.52, -0.7, 0.95, 0.1], [1.56, -0.9, 1.25, -0.1]].map(([x, z, tall, lean]) => { const g = new THREE.Group(); g.add(roll(clay('#4d3190'), [V(0, 0), V(-0.07, tall * 0.35), V(0.07, tall * 0.7), V(lean, tall)], 0.045)); const head = put(slab(purple, 0.36, 0.42, 0.26, 0.11), lean, tall + 0.14); g.add(head); for (const dx of [-0.08, 0.08]) g.add(put(slab(gold, 0.06, 0.24, 0.05, 0.02), lean + dx, tall + 0.45)); set.add(put(g, x, 0, z)); return g; });
	for (let i = 0; i < 26; i++) { const x = (rand(i) - 0.5) * 4.6, z = 0.7 + rand(i + 30) * 1.7 - (i % 2) * 2; set.add(ball(clay(['#e4573d', '#ffc93c', '#57b384', '#fffaf0'][i % 4]), x, 0.02, z, 0.035 + rand(i + 60) * 0.045, 0.035)); }
	shade(set);

	// The phone
	const shell = clay('#3b3372'), sky = clay('#7cc4f5', {rough: 0.5}), paper = clay('#fffdf6'), black = clay('#211a33', {rough: 0.35, bump: 0.01}), red = clay('#e4432f'), phone = new THREE.Group(), body = new THREE.Group(); phone.add(body); scene.add(phone); body.position.y = 1.17;
	const outer = frame(1.04, 1.94, 0.19), hole = frame(0.86, 1.76, 0.12); outer.holes.push(hole);
	body.add(put(new THREE.Mesh(new THREE.ExtrudeGeometry(outer, {depth: 0.24, bevelSize: 0.02, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10}), shell), 0, 0, -0.14), put(slab(shell, 1.0, 1.9, 0.08, 0.04), 0, 0, -0.16));
	const lamp = clay('#e9ff7a', {glow: '#c6ff3d'}); body.add(put(slab(lamp, 0.88, 1.78, 0.05, 0.02), 0, 0, -0.1)); const shelf = clay('#2fa96b'); for (const y of [-0.06, -0.84]) body.add(put(slab(shelf, 0.88, 0.07, 0.26, 0.025), 0, y, 0.02));
	const green = clay('#4fd27f'), pink = clay('#ff8f86'), battery = () => { const g = new THREE.Group(); g.add(put(slab(green, 0.29, 0.4, 0.23, 0.1), 0, 0.2, 0), put(slab(paper, 0.12, 0.09, 0.12, 0.035), 0, 0.42, 0)); for (const s of [-1, 1]) g.add(ball(black, s * 0.055, 0.225, 0.112, 0.021, 0.029, 0.014), ball(pink, s * 0.098, 0.172, 0.104, 0.026, 0.017, 0.01)); g.add(put(arc(black, 0.034, 0.009, Math.PI * 1.12, Math.PI * 1.88), 0, 0.185, 0.118)); shade(g); return g; };
	const kept = [[-0.2, -0.02], [0.2, -0.02], [-0.2, -0.8], [0.2, -0.8]].map(([x, y]) => { const b = put(battery(), x, y, 0.04); body.add(b); return b; }), free = [0, 1, 2, 3].map(() => { const b = battery(); scene.add(b); return b; });
	const door = put(new THREE.Group(), 0.52, 0, 0.17), front = put(new THREE.Group(), -0.52, 0, 0); door.add(front); body.add(door); front.add(slab(shell, 1.06, 1.96, 0.13, 0.06), put(slab(sky, 0.9, 1.78, 0.06, 0.028), 0, 0, 0.055), put(slab(shelf, 0.9, 1.78, 0.04, 0.018), 0, 0, -0.06));
	front.add(put(slab(black, 0.24, 0.05, 0.03, 0.014), 0, 0.8, 0.09), put(slab(paper, 0.62, 0.29, 0.07, 0.032), -0.02, 0.56, 0.09), put(slab(paper, 0.08, 0.13, 0.06, 0.02), 0.32, 0.56, 0.09), put(slab(red, 0.07, 0.2, 0.05, 0.02), -0.25, 0.56, 0.12));
	const write = (word: string, size: number, depth: number, m: THREE.Material | ((i: number) => THREE.Material), gap = 0.02) => { const g = new THREE.Group(); let x = 0; const letters = [...word].map((c, i) => { if (c === ' ') { x += size * 0.42; return null; } const geo = new TextGeometry(c, {font, size, depth, curveSegments: 7, bevelEnabled: true, bevelThickness: depth * 0.24, bevelSize: size * 0.045, bevelSegments: 4}); geo.computeBoundingBox(); const b = geo.boundingBox!, w = b.max.x - b.min.x; geo.translate(-b.min.x - w / 2, 0, -depth / 2); const l = put(new THREE.Mesh(geo, typeof m === 'function' ? m(i) : m), x + w / 2, 0, 0); x += w + size * gap + size * 0.06; g.add(l); return l; }).filter((l) => l !== null); letters.forEach((l) => { l.position.x -= x / 2; l.userData.x = l.position.x; }); shade(g); return {group: g, letters, width: x}; };
	const number = write('1%', 0.31, 0.06, paper); put(number.group, 0, 0.1, 0.1); front.add(number.group);
	const phoneEyes = [-1, 1].map((s) => { const g = put(new THREE.Group(), s * 0.19, -0.2, 0.09), brow = put(roll(black, [V(-0.12, 0), V(0, 0.012), V(0.12, 0)], 0.026), 0, 0.17, 0.05), pupil = ball(black, 0, 0, 0.06, 0.055, 0.055, 0.03); g.add(ball(paper, 0, 0, 0, 0.125, 0.14, 0.06), pupil, brow); front.add(g); return {pupil, brow, s}; });
	const worry = put(roll(black, [V(-0.14, 0), V(-0.07, 0.05), V(0, 0), V(0.07, -0.05), V(0.14, 0)], 0.022), 0, -0.68, 0.095), gasp = ball(black, 0, -0.68, 0.08, 0.075, 0.09, 0.03); front.add(worry, gasp);
	const nose = put(new THREE.Group(), 0, -0.41, 0.1), stick = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 1, 18), clay('#ffb26b')), tip = ball(red, 0, 0, 0, 0.1); stick.rotation.z = Math.PI / 2; nose.add(stick, tip); nose.rotation.y = 0.5; front.add(nose);
	for (const s of [-1, 1]) phone.add(roll(shell, [V(s * 0.2, 0.3), V(s * 0.2, 0.12), V(s * 0.21, 0.05, 0.02)], 0.05), ball(shell, s * 0.25, 0.045, 0.06, 0.12, 0.05, 0.09)); shade(phone);

	// The host
	const baked = clay('#fff', {baked: true}), skin = clay('#dd9f74'), hairClay = clay('#2d2224'), blue = clay('#2566ea'), jeans = clay('#363c55'), metal = clay('#4b5162', {rough: 0.4, bump: 0.008}), lip = clay('#a8544a'), dark = clay('#4a1618', {rough: 0.5}), host = new THREE.Group(), chest = put(new THREE.Group(), 0, 1.45, 0), neck = put(new THREE.Group(), 0, 1.17, 0), skull = put(new THREE.Group(), 0, 0.54, 0); scene.add(host); host.add(chest); chest.add(neck); neck.add(skull); host.scale.setScalar(0.72);
	const piece = (name: string, parent: THREE.Object3D, x = 0, y = 0, z = 0) => { const m = put(new THREE.Mesh(part(name), baked), x, y, z); parent.add(m); return m; };
	piece('tee', chest, 0, 1.17); for (const n of ['head', 'cap', 'buckle', 'tab', 'hair', 'fringe']) piece(n, skull); const strap = piece('strap', skull, -0.172, 0.327, 0.492); neck.add(put(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.3, 18), skin), 0, 0.02, 0));
	const beads = Array.from({length: 23}, (_, i) => { const a = Math.PI * (0.06 + (0.88 * i) / 22); return ball(gold, Math.cos(a) * 0.2, 1.17 - Math.sin(a) * 0.33, 0.13 + Math.sin(a) * 0.17, 0.02); }); chest.add(...beads);
	const eyes = [-1, 1].map((s) => { const g = put(new THREE.Group(), s * 0.152, 0.015, 0.372), pupil = ball(black, 0, 0, 0.044, 0.042, 0.046, 0.02), glint = ball(new THREE.MeshBasicMaterial({color: '#fff'}), -0.013, 0.017, 0.062, 0.011); const inside = new THREE.Group(); inside.add(pupil, glint); g.add(ball(paper, 0, 0, 0, 0.09, 0.094, 0.052), inside); const brow = put(roll(hairClay, [V(-0.1, -0.012 * s), V(0, 0.022), V(0.1, 0.012 * s)], 0.026), s * 0.155, 0.185, 0.405); skull.add(g, brow); return {g, inside, brow, s}; });
	const lens = (s: number) => new THREE.CatmullRomCurve3(Array.from({length: 40}, (_, i) => { const a = (i / 40) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a), q = 1 / (Math.abs(c) ** 4.6 + Math.abs(n) ** 4.6) ** (1 / 4.6), y = n * q * 0.125; return V(s * 0.17 + c * q * (0.145 + y * 0.1), y - 0.005, 0.475 - Math.abs(s * 0.17 + c * q * 0.145) * 0.12); }), true);
	for (const s of [-1, 1]) { skull.add(new THREE.Mesh(new THREE.TubeGeometry(lens(s), 90, 0.0115, 8, true), metal), roll(metal, [V(s * 0.31, 0.05, 0.435), V(s * 0.4, 0.05, 0.3), V(s * 0.415, 0.02, 0.0)], 0.011), roll(clay('#8a5a45'), [V(s * 0.025, -0.232, 0.425), V(s * 0.065, -0.226, 0.415), V(s * 0.105, -0.245, 0.395)], 0.011)); } skull.add(roll(metal, [V(-0.03, 0.03, 0.472), V(0, 0.045, 0.478), V(0.03, 0.03, 0.472)], 0.011));
	const smile = put(arc(lip, 0.115, 0.019, Math.PI * 1.22, Math.PI * 1.78), 0, -0.22, 0.4), mouth = put(new THREE.Group(), 0, -0.325, 0.385), teeth = ball(paper, 0, 0.3, 0.45, 0.72, 0.34, 0.6); mouth.add(ball(lip, 0, 0, -0.1, 1.2, 1.2, 0.7), ball(dark, 0, 0, 0.2, 1, 1, 0.55), teeth, ball(pink, 0, -0.42, 0.42, 0.55, 0.34, 0.4)); skull.add(smile, mouth);
	for (const s of [-1, 1]) { piece('shoe', host, s * 0.21, 0, 0.02).rotation.y = s * 0.28; piece('sole', host, s * 0.21, 0, 0.02).rotation.y = s * 0.28; } host.add(ball(jeans, 0, 1.36, 0, 0.36, 0.2, 0.25));
	const hands = ['open', 'point', 'fist'], arms = [-1, 1].map((s) => { const g = new THREE.Group(), bone = new THREE.Mesh(new THREE.BufferGeometry(), skin), sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.135, 1, 18), blue), cap = ball(blue, 0, 0, 0, 0.145), palm = Object.fromEntries(hands.map((n) => { const m = new THREE.Mesh(part(n), baked); m.scale.set(s, 1, 1).multiplyScalar(1.12); g.add(m); return [n, m]; })); g.add(bone, sleeve, cap); chest.add(g); return {s, bone, sleeve, cap, palm}; });
	const legs = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), jeans); host.add(m); return {s, m}; }); shade(host);

	// The words
	const crayons = ['#e4432f', '#f7a325', '#2566ea', '#35a673', '#8a55cf'].map((c) => clay(c)), words = headline.map(([word, at], i) => { const big = i > 1, w = write(word, big ? 0.5 : 0.37, 0.17, word === 'LYING' ? red : (k) => crayons[(k * 2 + i) % 5]); scene.add(w.group); return {...w, at, big}; });
	for (const [a, b, y] of [[0, 1, 3.72], [2, 3, 3.1]] as const) { const gap = 0.2, all = words[a].width + words[b].width + gap, s = Math.min(1, 3.0 / all); words[a].group.position.set((-all / 2 + words[a].width / 2) * s, y, 0); words[b].group.position.set((all / 2 - words[b].width / 2) * s, y, 0); words[a].group.scale.setScalar(s); words[b].group.scale.setScalar(s); }
	const busted = write('BUSTED!', 0.62, 0.22, (k) => crayons[(k * 2) % 5]); busted.group.scale.setScalar(Math.min(1, 3.05 / busted.width)); busted.group.position.set(0, 3.36, 0.2); scene.add(busted.group);
	const crumbs = Array.from({length: 26}, (_, i) => { const b = ball(crayons[i % 5], 0, 0, 0, 0.045 + rand(i) * 0.035); shade(b); scene.add(b); return b; });

	return (t: number) => {
		const a = perform(t), p = a.pose, step = Math.floor(t * 12), jig = (n: number, s = 0.006) => (rand(step + n * 17) - 0.5) * s; boil.value = (step % 3) * 0.045;
		const shake = a.hit * 0.07 + a.slam * 0.03, near = a.close, d = 13 - near * 4.1;
		cam.position.set(0.1 * near + jig(1, shake * 2), 1.95 - near * 0.25 + jig(2, shake * 2), d); cam.lookAt(0.1 * near, 1.53 - near * 0.05, 0); cam.fov = (2 * Math.atan(3 / 13) * 180) / Math.PI; cam.updateProjectionMatrix();
		clouds.forEach((c, i) => { c.rotation.z = Math.sin(t * 1.6 + i * 2) * 0.05; c.position.x = [-1.28, 1.32][i] + Math.sin(t * 0.9 + i) * 0.05; }); plugs.forEach((g, i) => { g.rotation.z = Math.sin(t * 2 + i * 2) * 0.05; }); sunDisc.rotation.z = Math.sin(t * 1.2) * 0.05;
		// the phone
		const pop = Math.max(0.001, a.phone); phone.position.set(216 * PX, 0, 0); phone.scale.set(pop * (1 + a.pulse * 0.07), pop * (1 - a.pulse * 0.06), pop); phone.rotation.set(0, -0.16 + jig(3, 0.02), -a.hit * 0.09 + jig(4, 0.02));
		door.rotation.y = (Math.max(0, a.door) * 118 * Math.PI) / 180; const caught = a.door > 0.05; phoneEyes.forEach(({pupil, brow, s}) => { pupil.position.x = caught ? -0.02 : -0.05 - a.nose * 0.015; pupil.position.y = caught ? 0 : 0.01 - a.nose * 0.03; pupil.scale.setScalar(caught ? 0.036 : 0.055); pupil.scale.z = 0.03; brow.position.y = 0.17 + a.nose * 0.02 + (caught ? 0.07 : 0); brow.rotation.z = caught ? -s * 0.25 : s * 0.3 * a.nose; }); worry.visible = !caught; gasp.visible = caught;
		const long = 0.06 + a.nose * 0.78; stick.scale.y = long; stick.position.x = -long / 2; tip.position.x = -long; tip.scale.setScalar(0.1 + a.nose * 0.02); number.group.scale.setScalar(1 + a.pulse * 0.25); lamp.emissiveIntensity = 0.3 + 0.75 * a.truth; spill.intensity = 5.5 * a.truth * (0.92 + rand(step) * 0.16);
		kept.forEach((b, i) => { b.position.y = [-0.02, -0.02, -0.8, -0.8][i] + Math.abs(Math.sin(t * 9 + i * 1.3)) * 0.05 * a.truth; });
		free.forEach((b, i) => { const h = hopOut(t, i); b.visible = !!h; if (!h) return; b.position.set((216 + h.x) * PX, Math.max(0, -h.y * PX + (i > 1 ? 0.24 : 0.12)) + 0.0, 0.62 + i * 0.12); b.rotation.set(0, Math.sin(t * 3 + i) * 0.2, (-h.turn * Math.PI) / 180); const s = h.size * 1.02; b.scale.set(s * (1 + h.squash), s * (1 - h.squash), s); });
		crumbs.forEach((b, i) => { const u = (t - cues.reveal) / 1.3; b.visible = u > 0 && u < 1; const k = rand(i) * 6.28, f = 0.4 + u * (0.7 + rand(i + 5) * 1.7); b.position.set(0.675 + Math.cos(k) * f, Math.max(0.05, 1.3 + Math.sin(k) * f - u * u * 1.5), 0.4 + rand(i + 8) * 0.8); });
		// the host
		const k = 3.83 / 900; host.position.set(-0.75 + a.doubt * 0.05, (a.hop * PX) + 0, 0); host.scale.set(0.72 * (1 + (p.squash ?? 0) * 1.4), 0.72 * (1 - (p.squash ?? 0) * 1.4), 0.72); const down = -(p.bob ?? 0) * k; chest.position.y = 1.45 + down; chest.rotation.set(0, (p.turn ?? 0) * 0.16, (-(p.lean ?? 0) * Math.PI) / 180);
		neck.rotation.set((p.thinking ? 0.06 : 0) - 0.02, (p.turn ?? 0) * 0.5 + jig(5, 0.02), (-(p.tilt ?? 0) * Math.PI) / 180); strap.rotation.set(0, -0.31 + (p.swing ?? 0) * 0.12, (-(p.swing ?? 0) * 16 * Math.PI) / 180);
		eyes.forEach(({g, inside, brow, s}) => { g.scale.y = Math.max(0.1, 1 - (p.blink ?? 0)); inside.position.x = (p.turn ?? 0) * 0.026; inside.visible = (p.blink ?? 0) < 0.8; brow.position.y = 0.185 + (p.brow ?? 0) * 0.05 + (s > 0 ? (p.brow ?? 0) * 0.018 : 0); brow.rotation.z = s * -0.12 * Math.min(0, p.brow ?? 0) * -2; });
		const talk = p.mouth ?? 0, m = talk > 0.1; smile.visible = !m; smile.scale.set(0.85 + (p.smile ?? 0) * 0.35, 0.4 + (p.smile ?? 0) * 0.8, 1); mouth.visible = m; mouth.scale.set(0.1 - (p.round ?? 0) * 0.035 + (p.smile ?? 0) * 0.02, 0.022 + talk * 0.075, 0.045); teeth.visible = talk > 0.25;
		arms.forEach(({s, bone, sleeve, cap, palm}) => {
			const to2 = s > 0 ? p.right : p.left, kind = (s > 0 ? p.rightHand : p.leftHand) ?? 'open', from = V(s * 0.375, 0.98, 0), front = p.thinking && s > 0 ? 0.62 : 0.3, to = V(to2[0] * k, -to2[1] * k - 1.45, front); if (p.thinking && s > 0) to.set(0.13, 1.26, 0.52);
			const one = 0.44, two = 0.42, line = to.clone().sub(from); if (line.length() > one + two - 0.01) line.setLength(one + two - 0.01); to.copy(from).add(line); const len = line.length(), along = (one * one - two * two + len * len) / (2 * len), up = Math.sqrt(Math.max(0, one * one - along * along)), dir = line.clone().normalize(), pole = V(s * (to.y > from.y + 0.1 ? 1 : 0.55), -0.8, -0.1).addScaledVector(dir, -V(s * (to.y > from.y + 0.1 ? 1 : 0.55), -0.8, -0.1).dot(dir)).normalize(), elbow = from.clone().addScaledVector(dir, along).addScaledVector(pole, up);
			bone.geometry.dispose(); bone.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([from, from.clone().lerp(elbow, 0.72), elbow.clone().lerp(from.clone().lerp(to, 0.5), 0.1), elbow.clone().lerp(to, 0.32), to]), 22, 0.082, 12);
			const end = from.clone().lerp(elbow, 0.68), axis = from.clone().sub(end), size = axis.length(); sleeve.position.copy(from).lerp(end, 0.5); sleeve.quaternion.setFromUnitVectors(V(0, -1, 0), axis.clone().normalize()); sleeve.scale.set(1, size, 1); cap.position.copy(from);
			const y = elbow.clone().sub(to).normalize(), z = V(0, 0, 1).addScaledVector(y, -y.z).normalize(), x = y.clone().cross(z); for (const n of hands) { palm[n].visible = n === kind; palm[n].position.copy(to); palm[n].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
		});
		legs.forEach(({s, m: leg}) => { leg.geometry.dispose(); leg.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s * 0.17, 1.42 + down, 0), V(s * (0.21 + Math.max(0, -down) * 0.8), 0.82 + down * 0.5, 0.03 + Math.max(0, -down) * 0.9), V(s * 0.215, 0.2, -0.02)]), 18, 0.152, 14); });
		// the words
		words.forEach(({group, letters, at}) => { group.visible = t < shots.close + 0.3; const leave = go(t, shots.close - 0.04, 0.26, 0, 1, (x) => x * x); letters.forEach((l, i) => { const since = at - 0.14 + i * 0.045, u = bounce(t, since, 260, 13); l.visible = t >= since; l.position.y = (1 - u) * 1.2 + leave * 2.6; const sq = t > since + 0.12 ? Math.exp(-(t - since - 0.12) * 12) * 0.25 : 0; l.scale.set(1 + sq, 1 - sq, 1); l.rotation.set(0, jig(i + 40, 0.06), (rand(i + at * 9) - 0.5) * 0.16 + jig(i + 60, 0.03)); }); });
		busted.letters.forEach((l, i) => { const since = cues.reveal - 0.08 + i * 0.035, u = bounce(t, since, 230, 11); l.visible = t >= since; l.position.y = (1 - u) * -1.1 + Math.sin(t * 7 + i * 0.9) * 0.035; l.scale.setScalar(Math.max(0.001, 0.3 + u * 0.7)); l.rotation.set(-0.1, jig(i + 80, 0.07), (rand(i + 3) - 0.5) * 0.2 + jig(i + 90, 0.03)); });
		r.render(scene, cam);
	};
};

export const Clay: React.FC = () => {
	useFonts('400 60px "Titan One"');
	const t = useTime(12), ref = useRef<HTMLCanvasElement>(null), [stage, setStage] = useState<((t: number) => void) | null>(null), [hold] = useState(() => delayRender('clay set', {timeoutInMilliseconds: 90000}));
	useEffect(() => { build(ref.current!).then((s) => setStage(() => s)); }, []);
	useEffect(() => { if (!stage) return; const h = delayRender('clay picture', {timeoutInMilliseconds: 90000}); stage(t); continueRender(h); continueRender(hold); }, [stage, t]);
	const words = captionAt(t);
	return (
		<AbsoluteFill style={{background: '#8fd3c6'}}>
			<canvas ref={ref} width={W} height={H} style={{width: W, height: H}} />
			<AbsoluteFill style={{background: 'radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(60,20,40,.28))'}} />
			{words ? <div style={{position: 'absolute', top: 1566, left: 70, right: 130, textAlign: 'center'}}><span style={{display: 'inline-block', padding: '16px 36px 18px', borderRadius: 46, background: '#FFFBF0', fontFamily: '"Titan One"', fontSize: 52, lineHeight: 1.15, whiteSpace: 'nowrap', color: '#3A2B4E', boxShadow: 'inset 0 -10px 0 #E9DCC3, 0 14px 22px rgba(70,35,20,.35)'}}>{words.map((w, i) => <span key={i} style={{opacity: w.on ? 1 : 0.25, color: w.now ? '#E4432F' : undefined}}>{w.text}{i < words.length - 1 ? ' ' : ''}</span>)}</span></div> : null}
		</AbsoluteFill>
	);
};
