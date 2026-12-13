import{A as oa,D as na,E as ly,F as ta,I as uo,L as wd,N as ra,O as nl,P as ry,R as xc,S as ey,_ as _d,a as Bm,b as dg,c as Gi,d as Nc,f as Rd,g as _c,i as B,j as oy,k as ny,m as Sd,n as Ad,o as Cd,p as Sc,r as Ay,s as Fy,t as ir,u as H$1,w as hy,x as dy,y as bd}from"./main-GJLCTIHM.js";import{t as l}from"./chunk-BUk3ReaW.js";var H=(i,r)=>r.id;function X(i,r){if(i&1&&(na(0,`p`,8),Ay(1,`Te quedan `),na(2,`strong`),Ay(3),ra(),Ay(4,` tareas pendientes.`),ra()),i&2){let a=dy();dg(3),Rd(a.pendientes())}}function Q(i,r){i&1&&(na(0,`p`,8),Ay(1,`¡Todo hecho! 🎉`),ra())}function Y(i,r){if(i&1){let a=ly();na(0,`li`)(1,`label`)(2,`input`,14),Sd(`change`,function(){let c=Sc(a).$implicit,g=dy();return xc(g.alternar(c.id))}),ra(),Ay(3),ra(),na(4,`button`,15),Sd(`click`,function(){let c=Sc(a).$implicit,g=dy();return xc(g.eliminar(c.id))}),bd(5,`i`,16),ra()()}if(i&2){let a=r.$implicit;Ad(`hecha`,a.hecha),dg(2),_d(`checked`,a.hecha),dg(),oa(` `,a.titulo,` `),dg(),wd(`aria-label`,`Eliminar `+a.titulo)}}function K(i,r){i&1&&(na(0,`li`,11),Ay(1,`No hay tareas. ¡Añade la primera!`),ra())}var G=`angular-framework-manual-demo`;var C=[{id:1,titulo:`Instalar Node.js y Angular CLI`,hecha:!0},{id:2,titulo:`Crear el proyecto con ng new`,hecha:!1},{id:3,titulo:`Publicar en GitHub Pages`,hecha:!1}];var v=class i{tareas=Gi(W());pendientes=Fy(()=>this.tareas().filter(r=>!r.hecha).length);constructor(){nl(()=>{try{localStorage.setItem(G,JSON.stringify(this.tareas()))}catch{}})}anadir(r,a){r.preventDefault();let l=a.value.trim();l&&(this.tareas.update(c=>[...c,{id:Date.now(),titulo:l,hecha:!1}]),a.value=``,a.focus())}alternar(r){this.tareas.update(a=>a.map(l=>l.id===r?B(H$1({},l),{hecha:!l.hecha}):l))}eliminar(r){this.tareas.update(a=>a.filter(l=>l.id!==r))}restaurar(){this.tareas.set(C)}static ɵfac=function(a){return new(a||i)};static ɵcmp=Bm({type:i,selectors:[[`app-gestor-demo`]],decls:21,vars:3,consts:[[`campo`,``],[1,`barra`],[`aria-hidden`,`true`,1,`bi`,`bi-check2-square`],[`title`,`Tareas pendientes`,1,`insignia`],[1,`nueva`,3,`submit`],[`placeholder`,`¿Qué tienes que hacer?`,`aria-label`,`Nueva tarea`],[`type`,`submit`],[`aria-hidden`,`true`,1,`bi`,`bi-plus-lg`],[1,`resumen`],[1,`lista`],[3,`hecha`],[1,`vacia`],[`type`,`button`,1,`restaurar`,3,`click`],[`aria-hidden`,`true`,1,`bi`,`bi-arrow-counterclockwise`],[`type`,`checkbox`,3,`change`,`checked`],[`type`,`button`,1,`borrar`,3,`click`],[`aria-hidden`,`true`,1,`bi`,`bi-x-lg`]],template:function(a,l){if(a&1){let c=ly();na(0,`div`,1)(1,`span`),bd(2,`i`,2),Ay(3,` Gestor de tareas`),ra(),na(4,`span`,3),Ay(5),ra()(),na(6,`form`,4),Sd(`submit`,function(R){Sc(c);let $=hy(8);return xc(l.anadir(R,$))}),bd(7,`input`,5,0),na(9,`button`,6),bd(10,`i`,7),Ay(11,` Añadir`),ra()(),ey(12,X,5,1,`p`,8)(13,Q,2,0,`p`,8),na(14,`ul`,9),ry(15,Y,6,5,`li`,10,H,!1,K,2,0,`li`,11),ra(),na(18,`button`,12),Sd(`click`,function(){return l.restaurar()}),bd(19,`i`,13),Ay(20,` Restaurar ejemplo
`),ra()}a&2&&(dg(5),Rd(l.pendientes()),dg(7),ny(l.pendientes()>0?12:13),dg(3),oy(l.tareas()))},styles:[`[_nghost-%COMP%]{display:block}.barra[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;background:#0284c7;color:#fff;font-weight:700;padding:10px 16px;border-radius:8px;margin-bottom:14px}.insignia[_ngcontent-%COMP%]{min-width:26px;text-align:center;padding:1px 8px;border-radius:999px;background:#fff;color:#0284c7;font-size:.85rem}.nueva[_ngcontent-%COMP%]{display:flex;gap:8px}.nueva[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1;min-width:0;padding:8px 12px;font:inherit;font-size:.95rem;border:1px solid var(--%NS%borde-input);border-radius:6px;background:var(--%NS%fondo);color:var(--%NS%texto)}.nueva[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus{outline:none;border-color:#0284c7;box-shadow:0 0 0 3px #0284c726}.nueva[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .restaurar[_ngcontent-%COMP%]{padding:8px 16px;border:0;border-radius:6px;cursor:pointer;font:inherit;font-size:.9rem;font-weight:600;transition:background .2s}.nueva[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{background:#0284c7;color:#fff}.nueva[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background:#0f4ad4}.resumen[_ngcontent-%COMP%]{margin:12px 0 8px;font-size:.95rem;color:var(--%NS%texto-suave)}.lista[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}.lista[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px;border:1px solid var(--%NS%borde);border-radius:8px;background:var(--%NS%fondo);transition:border-color .2s,transform .15s}.lista[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{border-color:#0284c7;transform:translate(3px)}.lista[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;cursor:pointer;flex:1}.lista[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:18px;height:18px;accent-color:#0284c7}.hecha[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{text-decoration:line-through;color:var(--%NS%texto-suave)}.borrar[_ngcontent-%COMP%]{border:0;background:none;color:#dc2626;cursor:pointer;font-size:1rem;padding:2px 6px;border-radius:6px}.borrar[_ngcontent-%COMP%]:hover{background:#dc26261a}.vacia[_ngcontent-%COMP%]{justify-content:center;color:var(--%NS%texto-suave)}.restaurar[_ngcontent-%COMP%]{margin-top:14px;background:transparent;color:#0284c7;border:1px solid #0284c7}.restaurar[_ngcontent-%COMP%]:hover{background:#0284c7;color:#fff}`]})};function W(){try{let i=localStorage.getItem(G);return i?JSON.parse(i):C}catch{return C}}var U=class i{static ɵfac=function(a){return new(a||i)};static ɵcmp=Bm({type:i,selectors:[[`app-utilizacion`]],decls:837,vars:0,consts:[[1,`lead`],[`src`,`img/app-tareas.svg`,`alt`,`Ilustración de la aplicación Gestor de tareas: barra superior con enlaces Inicio, Tareas y Acerca de; formulario para añadir una tarea; lista de tareas con casillas y botón de eliminar; contador de tareas pendientes.`,`width`,`760`,`height`,`420`],[`data-lang`,`bash`,`data-file`,`Terminal`],[`data-lang`,`text`,`data-file`,`src/app/`],[1,`nota`],[`aria-hidden`,`true`,1,`bi`,`bi-info-circle-fill`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea.ts`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea-store.ts`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea-item/tarea-item.ts`],[`data-lang`,`html`,`data-file`,`src/app/tareas/tarea-item/tarea-item.html`],[`data-lang`,`css`,`data-file`,`src/app/tareas/tarea-item/tarea-item.css`],[`data-lang`,`ts`,`data-file`,`src/app/tareas/tarea-lista/tarea-lista.ts`],[`data-lang`,`html`,`data-file`,`src/app/tareas/tarea-lista/tarea-lista.html`],[1,`error-tipico`],[`aria-hidden`,`true`,1,`bi`,`bi-bug-fill`],[`data-lang`,`html`,`data-file`,`src/app/paginas/inicio/inicio.html`],[`data-lang`,`ts`,`data-file`,`src/app/paginas/inicio/inicio.ts`],[`data-lang`,`ts`,`data-file`,`src/app/app.routes.ts`],[`data-lang`,`ts`,`data-file`,`src/app/app.ts`],[`data-lang`,`html`,`data-file`,`src/app/app.html`],[`href`,`https://github.com/TU-USUARIO/angular-framework-manual/tree/main/ejemplo`],[1,`demo-angular`],[1,`demo-cabecera`],[`aria-hidden`,`true`,1,`bi`,`bi-lightning-charge-fill`],[1,`chip`],[`routerLink`,`/funcionamiento`],[`data-lang`,`ts`,`data-file`,`src/app/demo/gestor-demo/gestor-demo.ts`],[`data-lang`,`html`,`data-file`,`src/app/demo/gestor-demo/gestor-demo.html`],[`href`,`https://angular.dev/errors`],[`src`,`img/build-deploy.svg`,`alt`,`Esquema de despliegue: ng build genera la carpeta dist con index.html, JS y CSS; esos ficheros se suben a la rama gh-pages de GitHub; GitHub Pages los publica en usuario.github.io/repositorio.`,`width`,`820`,`height`,`250`],[`data-lang`,`bash`,`data-file`,`Opción A: a mano`],[`data-lang`,`bash`,`data-file`,`Opción B: con angular-cli-ghpages (recomendada)`],[1,`ejercicio`],[`aria-hidden`,`true`,1,`bi`,`bi-pencil-square`]],template:function(a,l){a&1&&(uo(0,`h1`),Ay(1,`4. Utilización: una aplicación base`),ta(),uo(2,`p`,0),Ay(3,`Ya sabemos crear un proyecto y mostrar datos. Ahora construiremos una aplicación pequeña pero completa —un `),uo(4,`strong`),Ay(5,`gestor de tareas`),ta(),Ay(6,`— con varias pantallas, componentes reutilizables, un servicio que guarda los datos y navegación entre páginas. Por el camino veremos cómo visualizar y comprobar los resultados.`),ta(),uo(7,`figure`),Cd(8,`img`,1),uo(9,`figcaption`),Ay(10,`Figura 6. La aplicación que vamos a construir (ilustración).`),ta()(),uo(11,`h2`),Ay(12,`¿Cómo empezar a crear una aplicación base?`),ta(),uo(13,`h3`),Ay(14,`1. Diseñar antes de programar`),ta(),uo(15,`p`),Ay(16,`En Angular la interfaz se divide en `),uo(17,`strong`),Ay(18,`componentes`),ta(),Ay(19,`: piezas con su propia lógica, plantilla y estilos que se pueden anidar y reutilizar. Antes de escribir código conviene dibujar la pantalla y decidir qué piezas habrá:`),ta(),uo(20,`table`)(21,`thead`)(22,`tr`)(23,`th`),Ay(24,`Pieza`),ta(),uo(25,`th`),Ay(26,`Tipo`),ta(),uo(27,`th`),Ay(28,`Responsabilidad`),ta()()(),uo(29,`tbody`)(30,`tr`)(31,`td`)(32,`code`),Ay(33,`App`),ta()(),uo(34,`td`),Ay(35,`Componente raíz`),ta(),uo(36,`td`),Ay(37,`Barra de navegación y hueco donde se pintan las páginas.`),ta()(),uo(38,`tr`)(39,`td`)(40,`code`),Ay(41,`Inicio`),ta(),Ay(42,`, `),uo(43,`code`),Ay(44,`Acerca`),ta(),Ay(45,`, `),uo(46,`code`),Ay(47,`NoEncontrada`),ta()(),uo(48,`td`),Ay(49,`Componentes «página»`),ta(),uo(50,`td`),Ay(51,`Contenido de cada URL.`),ta()(),uo(52,`tr`)(53,`td`)(54,`code`),Ay(55,`TareaLista`),ta()(),uo(56,`td`),Ay(57,`Componente «página»`),ta(),uo(58,`td`),Ay(59,`Formulario para añadir y lista de tareas.`),ta()(),uo(60,`tr`)(61,`td`)(62,`code`),Ay(63,`TareaItem`),ta()(),uo(64,`td`),Ay(65,`Componente reutilizable`),ta(),uo(66,`td`),Ay(67,`Muestra `),uo(68,`em`),Ay(69,`una`),ta(),Ay(70,` tarea; avisa al padre si se marca o se elimina.`),ta()(),uo(71,`tr`)(72,`td`)(73,`code`),Ay(74,`TareaStore`),ta()(),uo(75,`td`),Ay(76,`Servicio`),ta(),uo(77,`td`),Ay(78,`Guarda las tareas (estado) y las persiste en `),uo(79,`code`),Ay(80,`localStorage`),ta(),Ay(81,`.`),ta()(),uo(82,`tr`)(83,`td`)(84,`code`),Ay(85,`Tarea`),ta()(),uo(86,`td`),Ay(87,`Interfaz TypeScript`),ta(),uo(88,`td`),Ay(89,`Define la forma de los datos de una tarea.`),ta()()()(),uo(90,`h3`),Ay(91,`2. Crear el proyecto y generar las piezas con la CLI`),ta(),uo(92,`p`),Ay(93,`En lugar de crear los ficheros a mano, usamos `),uo(94,`code`),Ay(95,`ng generate`),ta(),Ay(96,` (abreviado `),uo(97,`code`),Ay(98,`ng g`),ta(),Ay(99,`). La CLI crea los ficheros con la estructura y los nombres correctos:`),ta(),uo(100,`pre`,2)(101,`code`),Ay(102,`$ ng new gestor-tareas --style=css --ssr=false
$ cd gestor-tareas

# Modelo de datos y servicio
$ ng generate interface tareas/tarea
$ ng generate service tareas/tarea-store

# Componentes
$ ng generate component tareas/tarea-item
$ ng generate component tareas/tarea-lista
$ ng generate component paginas/inicio
$ ng generate component paginas/acerca
$ ng generate component paginas/no-encontrada`),ta()(),uo(103,`p`),Ay(104,`Cada `),uo(105,`code`),Ay(106,`ng generate component`),ta(),Ay(107,` crea una carpeta con cuatro ficheros (por ejemplo `),uo(108,`code`),Ay(109,`tarea-item.ts`),ta(),Ay(110,`, `),uo(111,`code`),Ay(112,`tarea-item.html`),ta(),Ay(113,`, `),uo(114,`code`),Ay(115,`tarea-item.css`),ta(),Ay(116,` y `),uo(117,`code`),Ay(118,`tarea-item.spec.ts`),ta(),Ay(119,`). Al terminar, `),uo(120,`code`),Ay(121,`src/app`),ta(),Ay(122,` queda así:`),ta(),uo(123,`pre`,3)(124,`code`),Ay(125,`app.config.ts   app.routes.ts   app.ts   app.html   app.css
paginas/
  inicio/          inicio.ts, inicio.html, inicio.css
  acerca/          acerca.ts, acerca.html, acerca.css
  no-encontrada/   no-encontrada.ts, ...
tareas/
  tarea.ts         (interfaz)
  tarea-store.ts   (servicio)
  tarea-item/      tarea-item.ts, tarea-item.html, tarea-item.css
  tarea-lista/     tarea-lista.ts, tarea-lista.html, tarea-lista.css`),ta()(),uo(126,`div`,4)(127,`strong`),Cd(128,`i`,5),Ay(129,` Truco: simular antes de crear`),ta(),uo(130,`p`),Ay(131,`Añade `),uo(132,`code`),Ay(133,`--dry-run`),ta(),Ay(134,` a cualquier `),uo(135,`code`),Ay(136,`ng generate`),ta(),Ay(137,` para ver qué ficheros crearía sin crearlos realmente.`),ta()(),uo(138,`h3`),Ay(139,`3. El modelo de datos`),ta(),uo(140,`pre`,6)(141,`code`),Ay(142,`export interface Tarea {
  id: number;
  titulo: string;
  hecha: boolean;
}`),ta()(),uo(143,`p`),Ay(144,`Una `),uo(145,`strong`),Ay(146,`interfaz`),ta(),Ay(147,` no genera código JavaScript: solo sirve para que TypeScript compruebe que todas las tareas tienen esas tres propiedades con esos tipos. Si escribes `),uo(148,`code`),Ay(149,`tarea.titlo`),ta(),Ay(150,`, el editor lo marcará en rojo antes de ejecutar nada.`),ta(),uo(151,`h3`),Ay(152,`4. El servicio: un único lugar para los datos`),ta(),uo(153,`p`),Ay(154,`Si cada componente guardara su propia copia de las tareas, sería muy difícil mantenerlas sincronizadas. Por eso el estado se centraliza en un `),uo(155,`strong`),Ay(156,`servicio`),ta(),Ay(157,`. Con `),uo(158,`code`),Ay(159,`providedIn: 'root'`),ta(),Ay(160,`, Angular crea `),uo(161,`strong`),Ay(162,`una sola instancia`),ta(),Ay(163,` para toda la aplicación y se la entrega a quien la pida.`),ta(),uo(164,`pre`,7)(165,`code`),Ay(166,`import { Injectable, computed, effect, signal } from '@angular/core';
import { Tarea } from './tarea';

const CLAVE = 'gestor-tareas';

@Injectable({ providedIn: 'root' })
export class TareaStore {
  // Estado privado: solo el servicio puede modificarlo
  private readonly _tareas = signal<Tarea[]>(this.cargar());

  // Estado p\xFAblico de solo lectura y valores derivados
  readonly tareas = this._tareas.asReadonly();
  readonly pendientes = computed(() => this._tareas().filter(t => !t.hecha).length);

  constructor() {
    // Cada vez que cambian las tareas, se guardan en el navegador
    effect(() => localStorage.setItem(CLAVE, JSON.stringify(this._tareas())));
  }

  agregar(titulo: string): void {
    const texto = titulo.trim();
    if (!texto) return;
    this._tareas.update(lista => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
  }

  alternar(id: number): void {
    this._tareas.update(lista =>
      lista.map(t => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }

  eliminar(id: number): void {
    this._tareas.update(lista => lista.filter(t => t.id !== id));
  }

  private cargar(): Tarea[] {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    } catch {
      return [];
    }
  }
}`),ta()(),uo(167,`ul`)(168,`li`)(169,`code`),Ay(170,`computed()`),ta(),Ay(171,` crea una señal `),uo(172,`strong`),Ay(173,`derivada`),ta(),Ay(174,`: `),uo(175,`code`),Ay(176,`pendientes`),ta(),Ay(177,` se recalcula sola cuando cambia `),uo(178,`code`),Ay(179,`_tareas`),ta(),Ay(180,`.`),ta(),uo(181,`li`)(182,`code`),Ay(183,`effect()`),ta(),Ay(184,` ejecuta un efecto secundario (guardar en `),uo(185,`code`),Ay(186,`localStorage`),ta(),Ay(187,`) cada vez que cambian las señales que lee.`),ta(),uo(188,`li`),Ay(189,`Las actualizaciones crean `),uo(190,`strong`),Ay(191,`arrays nuevos`),ta(),Ay(192,` (`),uo(193,`code`),Ay(194,`[...lista, nueva]`),ta(),Ay(195,`, `),uo(196,`code`),Ay(197,`map`),ta(),Ay(198,`, `),uo(199,`code`),Ay(200,`filter`),ta(),Ay(201,`) en lugar de modificar el existente. Así Angular detecta el cambio de forma fiable.`),ta()(),uo(202,`h3`),Ay(203,`5. Un componente reutilizable: `),uo(204,`code`),Ay(205,`TareaItem`),ta()(),uo(206,`p`),Ay(207,`Este componente no sabe nada del servicio: recibe una tarea desde su componente padre (`),uo(208,`strong`),Ay(209,`entrada`),ta(),Ay(210,`) y le avisa cuando el usuario hace algo (`),uo(211,`strong`),Ay(212,`salidas`),ta(),Ay(213,`). Gracias a eso se podría reutilizar en otra pantalla.`),ta(),uo(214,`pre`,8)(215,`code`),Ay(216,`import { Component, input, output } from '@angular/core';
import { Tarea } from '../tarea';

@Component({
  selector: 'app-tarea-item',
  templateUrl: './tarea-item.html',
  styleUrl: './tarea-item.css'
})
export class TareaItem {
  readonly tarea = input.required<Tarea>();   // dato que llega del padre
  readonly alternar = output<number>();       // eventos que salen hacia el padre
  readonly eliminar = output<number>();
}`),ta()(),uo(217,`pre`,9)(218,`code`),Nc(),Ay(219,`<label [class.hecha]="tarea().hecha">
  <input type="checkbox"
         [checked]="tarea().hecha"
         (change)="alternar.emit(tarea().id)">
  {{ tarea().titulo }}
</label>
<button type="button"
        [attr.aria-label]="'Eliminar ' + tarea().titulo"
        (click)="eliminar.emit(tarea().id)">\u2715</button>`),_c(),ta()(),uo(220,`pre`,10)(221,`code`),Ay(222,`:host {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: .5rem .75rem;
  border-bottom: 1px solid #e2e8f0;
}
.hecha {
  text-decoration: line-through;
  color: #888;
}`),ta()(),uo(223,`p`),Ay(224,`El selector especial `),uo(225,`code`),Ay(226,`:host`),ta(),Ay(227,` se refiere a la propia etiqueta `),uo(228,`code`),Ay(229,`<app-tarea-item>`),ta(),Ay(230,`. Estos estilos `),uo(231,`strong`),Ay(232,`solo afectan a este componente`),ta(),Ay(233,`: aunque en otro sitio exista una clase `),uo(234,`code`),Ay(235,`.hecha`),ta(),Ay(236,`, no se mezclan.`),ta(),uo(237,`h3`),Ay(238,`6. La página de tareas: `),uo(239,`code`),Ay(240,`TareaLista`),ta()(),uo(241,`pre`,11)(242,`code`),Ay(243,`import { Component, inject } from '@angular/core';
import { TareaStore } from '../tarea-store';
import { TareaItem } from '../tarea-item/tarea-item';

@Component({
  selector: 'app-tarea-lista',
  imports: [TareaItem],
  templateUrl: './tarea-lista.html',
  styleUrl: './tarea-lista.css'
})
export class TareaLista {
  protected readonly store = inject(TareaStore);

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();          // evita que el formulario recargue la p\xE1gina
    this.store.agregar(campo.value);
    campo.value = '';
    campo.focus();
  }
}`),ta()(),uo(244,`pre`,12)(245,`code`),Nc(),Ay(246,`<h2>Mis tareas</h2>

<form class="nueva" (submit)="anadir($event, campo)">
  <input #campo placeholder="\xBFQu\xE9 tienes que hacer?" aria-label="Nueva tarea" required>
  <button type="submit">A\xF1adir</button>
</form>

@if (store.pendientes() > 0) {
  <p>Te quedan <strong>{{ store.pendientes() }}</strong> tareas pendientes.</p>
} @else {
  <p>\xA1Todo hecho! \u{1F389}</p>
}

<ul class="lista">
  @for (tarea of store.tareas(); track tarea.id) {
    <li>
      <app-tarea-item
        [tarea]="tarea"
        (alternar)="store.alternar($event)"
        (eliminar)="store.eliminar($event)" />
    </li>
  } @empty {
    <li class="vacia">No hay tareas. \xA1A\xF1ade la primera!</li>
  }
</ul>`),_c(),ta()(),uo(247,`ul`)(248,`li`)(249,`code`),Ay(250,`inject(TareaStore)`),ta(),Ay(251,` pide a Angular la instancia del servicio (`),uo(252,`strong`),Ay(253,`inyección de dependencias`),ta(),Ay(254,`).`),ta(),uo(255,`li`),Ay(256,`Para usar `),uo(257,`code`),Ay(258,`<app-tarea-item>`),ta(),Ay(259,` en la plantilla hay que añadir `),uo(260,`code`),Ay(261,`TareaItem`),ta(),Ay(262,` al array `),uo(263,`code`),Ay(264,`imports`),ta(),Ay(265,` del componente.`),ta(),uo(266,`li`)(267,`code`),Ay(268,`@if`),ta(),Ay(269,` / `),uo(270,`code`),Ay(271,`@else`),ta(),Ay(272,` muestran un bloque u otro según una condición; `),uo(273,`code`),Ay(274,`@for`),ta(),Ay(275,` repite un bloque por cada elemento y `),uo(276,`code`),Ay(277,`@empty`),ta(),Ay(278,` se muestra si la lista está vacía. `),uo(279,`code`),Ay(280,`track tarea.id`),ta(),Ay(281,` le dice a Angular cómo identificar cada elemento para no repintar la lista entera.`),ta(),uo(282,`li`)(283,`code`),Ay(284,`[tarea]="tarea"`),ta(),Ay(285,` pasa el dato al hijo; `),uo(286,`code`),Ay(287,`(alternar)="…"`),ta(),Ay(288,` escucha su salida, y `),uo(289,`code`),Ay(290,`$event`),ta(),Ay(291,` contiene el valor emitido (el `),uo(292,`code`),Ay(293,`id`),ta(),Ay(294,`).`),ta()(),uo(295,`div`,13)(296,`strong`),Cd(297,`i`,14),Ay(298,` Error frecuente: «'app-tarea-item' is not a known element»`),ta(),uo(299,`p`),Ay(300,`Has usado la etiqueta en la plantilla pero no has añadido el componente al array `),uo(301,`code`),Ay(302,`imports`),ta(),Ay(303,`. Añade `),uo(304,`code`),Ay(305,`TareaItem`),ta(),Ay(306,` a `),uo(307,`code`),Ay(308,`imports: [TareaItem]`),ta(),Ay(309,` e impórtalo arriba del fichero.`),ta()(),uo(310,`h3`),Ay(311,`7. Las páginas sencillas`),ta(),uo(312,`pre`,15)(313,`code`),Ay(314,`<h2>Bienvenido al gestor de tareas</h2>
<p>Una aplicaci\xF3n de ejemplo para aprender Angular.</p>
<a routerLink="/tareas" class="boton">Ver mis tareas \u2192</a>`),ta()(),uo(315,`pre`,16)(316,`code`),Ay(317,`import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {}`),ta()(),uo(318,`p`)(319,`code`),Ay(320,`Acerca`),ta(),Ay(321,` y `),uo(322,`code`),Ay(323,`NoEncontrada`),ta(),Ay(324,` se dejan como las genera la CLI, cambiando solo el texto de su plantilla.`),ta(),uo(325,`h3`),Ay(326,`8. Las rutas: qué componente se ve en cada URL`),ta(),uo(327,`pre`,17)(328,`code`),Ay(329,`import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio \xB7 Gestor de tareas' },
  {
    path: 'tareas',
    title: 'Mis tareas',
    loadComponent: () => import('./tareas/tarea-lista/tarea-lista').then(m => m.TareaLista)
  },
  {
    path: 'acerca',
    title: 'Acerca de',
    loadComponent: () => import('./paginas/acerca/acerca').then(m => m.Acerca)
  },
  { path: '**', component: NoEncontrada, title: 'P\xE1gina no encontrada' }
];`),ta()(),uo(330,`p`)(331,`code`),Ay(332,`loadComponent`),ta(),Ay(333,` hace una `),uo(334,`strong`),Ay(335,`carga diferida`),ta(),Ay(336,` (`),uo(337,`em`),Ay(338,`lazy loading`),ta(),Ay(339,`): el código de esa página se descarga solo cuando el usuario navega a ella, y la carga inicial es más ligera. La ruta `),uo(340,`code`),Ay(341,`'**'`),ta(),Ay(342,` captura cualquier URL desconocida y debe ir siempre la última. Las rutas ya están registradas en `),uo(343,`code`),Ay(344,`app.config.ts`),ta(),Ay(345,` mediante `),uo(346,`code`),Ay(347,`provideRouter(routes)`),ta(),Ay(348,`, que generó la CLI.`),ta(),uo(349,`h3`),Ay(350,`9. El componente raíz: menú y hueco para las páginas`),ta(),uo(351,`pre`,18)(352,`code`),Ay(353,`import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TareaStore } from './tareas/tarea-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly store = inject(TareaStore);
}`),ta()(),uo(354,`pre`,19)(355,`code`),Nc(),Ay(356,`<header class="barra">
  <span class="logo">\u2714 Gestor de tareas</span>
  <nav>
    <a routerLink="/" routerLinkActive="activo" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
    <a routerLink="/tareas" routerLinkActive="activo">
      Tareas <span class="insignia">{{ store.pendientes() }}</span>
    </a>
    <a routerLink="/acerca" routerLinkActive="activo">Acerca de</a>
  </nav>
</header>

<main class="contenedor">
  <router-outlet />
</main>`),_c(),ta()(),uo(357,`p`)(358,`code`),Ay(359,`<router-outlet />`),ta(),Ay(360,` es el hueco donde el enrutador pinta el componente de la URL actual. `),uo(361,`code`),Ay(362,`routerLink`),ta(),Ay(363,` sustituye a `),uo(364,`code`),Ay(365,`href`),ta(),Ay(366,`: navega `),uo(367,`strong`),Ay(368,`sin recargar la página`),ta(),Ay(369,`. Como el contador de la barra y la lista usan el `),uo(370,`strong`),Ay(371,`mismo servicio`),ta(),Ay(372,`, al marcar una tarea el número de la barra cambia al instante.`),ta(),uo(373,`div`,13)(374,`strong`),Cd(375,`i`,14),Ay(376,` Error frecuente: usar `),uo(377,`code`),Ay(378,`href`),ta(),Ay(379,` en lugar de `),uo(380,`code`),Ay(381,`routerLink`),ta()(),uo(382,`p`),Ay(383,`Con `),uo(384,`code`),Ay(385,`<a href="/tareas">`),ta(),Ay(386,` el enlace funciona, pero el navegador recarga toda la aplicación y se pierde el estado en memoria. Dentro de la aplicación usa siempre `),uo(387,`code`),Ay(388,`routerLink`),ta(),Ay(389,`.`),ta()(),uo(390,`p`),Ay(391,`El código completo de la carpeta `),uo(392,`code`),Ay(393,`src/`),ta(),Ay(394,` (incluidos los CSS) está en la carpeta `),uo(395,`code`),Ay(396,`ejemplo/`),ta(),Ay(397,` del `),uo(398,`a`,20),Ay(399,`repositorio del tutorial`),ta(),Ay(400,`. Para probarlo, crea un proyecto con `),uo(401,`code`),Ay(402,`ng new`),ta(),Ay(403,` y sustituye su carpeta `),uo(404,`code`),Ay(405,`src/`),ta(),Ay(406,` por la del ejemplo.`),ta(),uo(407,`h2`),Ay(408,`Pruébala aquí: el gestor de tareas en vivo`),ta(),uo(409,`p`),Ay(410,`El recuadro siguiente no es una captura: es el componente `),uo(411,`code`),Ay(412,`GestorDemo`),ta(),Ay(413,` de esta misma aplicación Angular, colocado en la página con la etiqueta `),uo(414,`code`),Ay(415,`<app-gestor-demo />`),ta(),Ay(416,`. Añade tareas, márcalas como hechas o bórralas; si recargas la página, siguen ahí porque se guardan en `),uo(417,`code`),Ay(418,`localStorage`),ta(),Ay(419,`.`),ta(),uo(420,`div`,21)(421,`div`,22),Cd(422,`i`,23),Ay(423,` Componente de Angular `),uo(424,`span`,24),Ay(425,`signals · @if · @for`),ta()(),Cd(426,`app-gestor-demo`),ta(),uo(427,`p`),Ay(428,`Es una versión reducida de la aplicación de este apartado, con todo en un solo componente. Aun así, usa las mismas piezas:`),ta(),uo(429,`ul`)(430,`li`)(431,`strong`),Ay(432,`Señales`),ta(),Ay(433,`: `),uo(434,`code`),Ay(435,`tareas = signal(...)`),ta(),Ay(436,` guarda el estado y `),uo(437,`code`),Ay(438,`pendientes = computed(...)`),ta(),Ay(439,` se recalcula sola cuando cambia la lista.`),ta(),uo(440,`li`)(441,`strong`),Ay(442,`Efecto`),ta(),Ay(443,`: `),uo(444,`code`),Ay(445,`effect(...)`),ta(),Ay(446,` guarda la lista en el navegador cada vez que cambia.`),ta(),uo(447,`li`)(448,`strong`),Ay(449,`Plantilla`),ta(),Ay(450,`: control de flujo con `),uo(451,`code`),Ay(452,`@if`),ta(),Ay(453,`, `),uo(454,`code`),Ay(455,`@for`),ta(),Ay(456,` y `),uo(457,`code`),Ay(458,`@empty`),ta(),Ay(459,`, interpolación `),uo(460,`code`),Nc(),Ay(461,`{{ }}`),_c(),ta(),Ay(462,`, enlaces de propiedad (`),uo(463,`code`),Ay(464,`[checked]`),ta(),Ay(465,`, `),uo(466,`code`),Ay(467,`[class.hecha]`),ta(),Ay(468,`) y de evento (`),uo(469,`code`),Ay(470,`(submit)`),ta(),Ay(471,`, `),uo(472,`code`),Ay(473,`(click)`),ta(),Ay(474,`).`),ta(),uo(475,`li`)(476,`strong`),Ay(477,`Variable de plantilla`),ta(),Ay(478,`: `),uo(479,`code`),Ay(480,`#campo`),ta(),Ay(481,` da acceso al `),uo(482,`code`),Ay(483,`<input>`),ta(),Ay(484,` desde el método `),uo(485,`code`),Ay(486,`anadir()`),ta(),Ay(487,`.`),ta()(),uo(488,`div`,4)(489,`strong`),Cd(490,`i`,5),Ay(491,` Un componente dentro de otro`),ta(),uo(492,`p`),Ay(493,`Para mostrarlo, el componente de esta página añade `),uo(494,`code`),Ay(495,`GestorDemo`),ta(),Ay(496,` a su lista `),uo(497,`code`),Ay(498,`imports`),ta(),Ay(499,` y escribe su selector en la plantilla, igual que `),uo(500,`code`),Ay(501,`TareaLista`),ta(),Ay(502,` usa `),uo(503,`code`),Ay(504,`<app-tarea-item>`),ta(),Ay(505,`. Como toda la web se compila con `),uo(506,`code`),Ay(507,`ng build`),ta(),Ay(508,`, la plantilla se traduce a JavaScript antes de publicarla (compilación AOT, `),uo(509,`a`,25),Ay(510,`apartado 5`),ta(),Ay(511,`).`),ta()(),uo(512,`pre`,26)(513,`code`),Ay(514,`import { Component, computed, effect, signal } from '@angular/core';

interface Tarea {
  id: number;
  titulo: string;
  hecha: boolean;
}

const CLAVE = 'angular-framework-manual-demo';
const EJEMPLO: Tarea[] = [
  { id: 1, titulo: 'Instalar Node.js y Angular CLI', hecha: true },
  { id: 2, titulo: 'Crear el proyecto con ng new', hecha: false },
  { id: 3, titulo: 'Publicar en GitHub Pages', hecha: false }
];

/** Versi\xF3n reducida del \xABGestor de tareas\xBB del apartado 4 */
@Component({
  selector: 'app-gestor-demo',
  templateUrl: './gestor-demo.html',
  styleUrl: './gestor-demo.css'
})
export class GestorDemo {
  // Estado: una se\xF1al con la lista de tareas
  protected readonly tareas = signal<Tarea[]>(cargar());

  // Valor derivado: se recalcula solo cuando cambian las tareas
  protected readonly pendientes = computed(() => this.tareas().filter((t) => !t.hecha).length);

  constructor() {
    // Efecto: cada vez que cambian las tareas, se guardan en el navegador
    effect(() => {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(this.tareas()));
      } catch {
        // Navegaci\xF3n privada: la demo funciona, pero no se guarda
      }
    });
  }

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;
    this.tareas.update((lista) => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
    campo.value = '';
    campo.focus();
  }

  protected alternar(id: number): void {
    this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  protected eliminar(id: number): void {
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  protected restaurar(): void {
    this.tareas.set(EJEMPLO);
  }
}

function cargar(): Tarea[] {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? (JSON.parse(guardado) as Tarea[]) : EJEMPLO;
  } catch {
    return EJEMPLO;
  }
}`),ta()(),uo(515,`pre`,27)(516,`code`),Nc(),Ay(517,`<div class="barra">
  <span><i class="bi bi-check2-square" aria-hidden="true"></i> Gestor de tareas</span>
  <span class="insignia" title="Tareas pendientes">{{ pendientes() }}</span>
</div>

<form class="nueva" (submit)="anadir($event, campo)">
  <input #campo placeholder="\xBFQu\xE9 tienes que hacer?" aria-label="Nueva tarea">
  <button type="submit"><i class="bi bi-plus-lg" aria-hidden="true"></i> A\xF1adir</button>
</form>

@if (pendientes() > 0) {
  <p class="resumen">Te quedan <strong>{{ pendientes() }}</strong> tareas pendientes.</p>
} @else {
  <p class="resumen">\xA1Todo hecho! \u{1F389}</p>
}

<ul class="lista">
  @for (tarea of tareas(); track tarea.id) {
    <li [class.hecha]="tarea.hecha">
      <label>
        <input type="checkbox" [checked]="tarea.hecha" (change)="alternar(tarea.id)">
        {{ tarea.titulo }}
      </label>
      <button type="button" class="borrar" [attr.aria-label]="'Eliminar ' + tarea.titulo"
              (click)="eliminar(tarea.id)">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
    </li>
  } @empty {
    <li class="vacia">No hay tareas. \xA1A\xF1ade la primera!</li>
  }
</ul>

<button type="button" class="restaurar" (click)="restaurar()">
  <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Restaurar ejemplo
</button>`),_c(),ta()(),uo(518,`h2`),Ay(519,`¿Cómo visualizar los resultados de la ejecución?`),ta(),uo(520,`h3`),Ay(521,`En desarrollo: `),uo(522,`code`),Ay(523,`ng serve`),ta()(),uo(524,`pre`,2)(525,`code`),Ay(526,`$ ng serve -o`),ta()(),uo(527,`p`),Ay(528,`Abre `),uo(529,`code`),Ay(530,`http://localhost:4200/`),ta(),Ay(531,`, añade tareas, márcalas y recarga la página: siguen ahí porque se guardan en `),uo(532,`code`),Ay(533,`localStorage`),ta(),Ay(534,`. Prueba también una URL inventada, como `),uo(535,`code`),Ay(536,`/no-existe`),ta(),Ay(537,`, para ver la página de error.`),ta(),uo(538,`h3`),Ay(539,`Dónde mirar cuando algo falla`),ta(),uo(540,`table`)(541,`thead`)(542,`tr`)(543,`th`),Ay(544,`Herramienta`),ta(),uo(545,`th`),Ay(546,`Qué muestra`),ta()()(),uo(547,`tbody`)(548,`tr`)(549,`td`)(550,`strong`),Ay(551,`Terminal de `),uo(552,`code`),Ay(553,`ng serve`),ta()()(),uo(554,`td`),Ay(555,`Errores de compilación de TypeScript y de plantillas, con fichero y línea (por ejemplo `),uo(556,`code`),Ay(557,`NG8001`),ta(),Ay(558,` o `),uo(559,`code`),Ay(560,`TS2339`),ta(),Ay(561,`).`),ta()(),uo(562,`tr`)(563,`td`)(564,`strong`),Ay(565,`Superposición en el navegador`),ta()(),uo(566,`td`),Ay(567,`Si la compilación falla, el servidor muestra el mismo error encima de la página.`),ta()(),uo(568,`tr`)(569,`td`)(570,`strong`),Ay(571,`Consola de DevTools`),ta(),Ay(572,` (`),uo(573,`kbd`),Ay(574,`F12`),ta(),Ay(575,`)`),ta(),uo(576,`td`),Ay(577,`Errores en tiempo de ejecución y los `),uo(578,`code`),Ay(579,`console.log()`),ta(),Ay(580,` que pongas en tu código.`),ta()(),uo(581,`tr`)(582,`td`)(583,`strong`),Ay(584,`Pestaña Application`),ta(),Ay(585,` de DevTools`),ta(),uo(586,`td`),Ay(587,`Contenido de `),uo(588,`code`),Ay(589,`localStorage`),ta(),Ay(590,` (clave `),uo(591,`code`),Ay(592,`gestor-tareas`),ta(),Ay(593,`).`),ta()(),uo(594,`tr`)(595,`td`)(596,`strong`),Ay(597,`Angular DevTools`),ta()(),uo(598,`td`),Ay(599,`Árbol de componentes, valores de sus entradas y señales, y un perfilador de rendimiento.`),ta()()()(),uo(600,`div`,4)(601,`strong`),Cd(602,`i`,5),Ay(603,` Los códigos de error ayudan`),ta(),uo(604,`p`),Ay(605,`Los errores de Angular tienen un código como `),uo(606,`code`),Ay(607,`NG0100`),ta(),Ay(608,` o `),uo(609,`code`),Ay(610,`NG8001`),ta(),Ay(611,`. Busca ese código en `),uo(612,`a`,28),Ay(613,`angular.dev/errors`),ta(),Ay(614,` para leer la explicación oficial y la solución.`),ta()(),uo(615,`h3`),Ay(616,`Pruebas automáticas: `),uo(617,`code`),Ay(618,`ng test`),ta()(),uo(619,`p`),Ay(620,`Cada componente generado trae un fichero `),uo(621,`code`),Ay(622,`.spec.ts`),ta(),Ay(623,` con una prueba mínima. `),uo(624,`code`),Ay(625,`ng test`),ta(),Ay(626,` las ejecuta todas (en los proyectos nuevos, con el ejecutor Vitest) y muestra el resultado en la terminal. Es buena costumbre ejecutarlo antes de cada entrega.`),ta(),uo(627,`h3`),Ay(628,`Versión de producción: `),uo(629,`code`),Ay(630,`ng build`),ta()(),uo(631,`pre`,2)(632,`code`),Ay(633,`$ ng build`),ta()(),uo(634,`p`),Ay(635,`Compila en modo producción (código minimizado, sin herramientas de depuración) y deja el resultado en `),uo(636,`code`),Ay(637,`dist/gestor-tareas/browser/`),ta(),Ay(638,`: un `),uo(639,`code`),Ay(640,`index.html`),ta(),Ay(641,`, varios ficheros `),uo(642,`code`),Ay(643,`.js`),ta(),Ay(644,` y un `),uo(645,`code`),Ay(646,`.css`),ta(),Ay(647,` con un código (`),uo(648,`em`),Ay(649,`hash`),ta(),Ay(650,`) en el nombre. Para probarlo hace falta un servidor web:`),ta(),uo(651,`pre`,2)(652,`code`),Ay(653,`$ npx http-server dist/gestor-tareas/browser -p 8080`),ta()(),uo(654,`div`,13)(655,`strong`),Cd(656,`i`,14),Ay(657,` Error frecuente: abrir `),uo(658,`code`),Ay(659,`dist/…/index.html`),ta(),Ay(660,` con doble clic`),ta(),uo(661,`p`),Ay(662,`La página sale en blanco y la consola muestra errores de CORS o «Failed to load module script». Las aplicaciones Angular usan módulos JavaScript y no funcionan con `),uo(663,`code`),Ay(664,`file://`),ta(),Ay(665,`: hay que servirlas siempre con un servidor web.`),ta()(),uo(666,`h3`),Ay(667,`Publicar en GitHub Pages`),ta(),uo(668,`figure`),Cd(669,`img`,29),uo(670,`figcaption`),Ay(671,`Figura 7. Del código fuente a una URL pública.`),ta()(),uo(672,`p`),Ay(673,`GitHub Pages publica un repositorio en `),uo(674,`code`),Ay(675,`https://USUARIO.github.io/REPOSITORIO/`),ta(),Ay(676,`. Fíjate en que la aplicación `),uo(677,`strong`),Ay(678,`no está en la raíz del dominio`),ta(),Ay(679,`, sino en la subcarpeta `),uo(680,`code`),Ay(681,`/REPOSITORIO/`),ta(),Ay(682,`. Por eso hay que compilar indicando esa ruta base:`),ta(),uo(683,`pre`,30)(684,`code`),Ay(685,`$ ng build --base-href /gestor-tareas/
# Copiar index.html como 404.html para que funcionen las rutas al recargar
$ cp dist/gestor-tareas/browser/index.html dist/gestor-tareas/browser/404.html
# Subir el contenido de dist/gestor-tareas/browser a la rama gh-pages`),ta()(),uo(686,`pre`,31)(687,`code`),Ay(688,`$ ng add angular-cli-ghpages
$ ng deploy --base-href=/gestor-tareas/`),ta()(),uo(689,`p`),Ay(690,`Con la opción B, `),uo(691,`code`),Ay(692,`ng deploy`),ta(),Ay(693,` compila, sube el resultado a la rama `),uo(694,`code`),Ay(695,`gh-pages`),ta(),Ay(696,` y añade los ficheros auxiliares. Después, en GitHub, ve a `),uo(697,`em`),Ay(698,`Settings → Pages`),ta(),Ay(699,` y elige la rama `),uo(700,`code`),Ay(701,`gh-pages`),ta(),Ay(702,` como origen.`),ta(),uo(703,`div`,13)(704,`strong`),Cd(705,`i`,14),Ay(706,` Error frecuente: página en blanco en GitHub Pages con errores 404 en la consola`),ta(),uo(707,`p`),Ay(708,`Casi siempre es el `),uo(709,`code`),Ay(710,`--base-href`),ta(),Ay(711,`: sin él, el navegador busca los ficheros en `),uo(712,`code`),Ay(713,`USUARIO.github.io/main-XXXX.js`),ta(),Ay(714,` en lugar de `),uo(715,`code`),Ay(716,`USUARIO.github.io/gestor-tareas/main-XXXX.js`),ta(),Ay(717,`. Recuerda las dos barras: `),uo(718,`code`),Ay(719,`/gestor-tareas/`),ta(),Ay(720,`.`),ta()(),uo(721,`h2`),Ay(722,`Resumen de comandos de la CLI`),ta(),uo(723,`table`)(724,`thead`)(725,`tr`)(726,`th`),Ay(727,`Comando`),ta(),uo(728,`th`),Ay(729,`Abreviatura`),ta(),uo(730,`th`),Ay(731,`Uso`),ta()()(),uo(732,`tbody`)(733,`tr`)(734,`td`)(735,`code`),Ay(736,`ng new <nombre>`),ta()(),uo(737,`td`),Ay(738,`—`),ta(),uo(739,`td`),Ay(740,`Crear un proyecto.`),ta()(),uo(741,`tr`)(742,`td`)(743,`code`),Ay(744,`ng serve`),ta()(),uo(745,`td`)(746,`code`),Ay(747,`ng s`),ta()(),uo(748,`td`),Ay(749,`Servidor de desarrollo con recarga automática.`),ta()(),uo(750,`tr`)(751,`td`)(752,`code`),Ay(753,`ng generate component <ruta>`),ta()(),uo(754,`td`)(755,`code`),Ay(756,`ng g c`),ta()(),uo(757,`td`),Ay(758,`Crear un componente.`),ta()(),uo(759,`tr`)(760,`td`)(761,`code`),Ay(762,`ng generate service <ruta>`),ta()(),uo(763,`td`)(764,`code`),Ay(765,`ng g s`),ta()(),uo(766,`td`),Ay(767,`Crear un servicio.`),ta()(),uo(768,`tr`)(769,`td`)(770,`code`),Ay(771,`ng generate interface <ruta>`),ta()(),uo(772,`td`)(773,`code`),Ay(774,`ng g i`),ta()(),uo(775,`td`),Ay(776,`Crear una interfaz.`),ta()(),uo(777,`tr`)(778,`td`)(779,`code`),Ay(780,`ng build`),ta()(),uo(781,`td`)(782,`code`),Ay(783,`ng b`),ta()(),uo(784,`td`),Ay(785,`Compilar para producción en `),uo(786,`code`),Ay(787,`dist/`),ta(),Ay(788,`.`),ta()(),uo(789,`tr`)(790,`td`)(791,`code`),Ay(792,`ng test`),ta()(),uo(793,`td`)(794,`code`),Ay(795,`ng t`),ta()(),uo(796,`td`),Ay(797,`Ejecutar las pruebas unitarias.`),ta()(),uo(798,`tr`)(799,`td`)(800,`code`),Ay(801,`ng add <paquete>`),ta()(),uo(802,`td`),Ay(803,`—`),ta(),uo(804,`td`),Ay(805,`Instalar y configurar una librería.`),ta()(),uo(806,`tr`)(807,`td`)(808,`code`),Ay(809,`ng update`),ta()(),uo(810,`td`),Ay(811,`—`),ta(),uo(812,`td`),Ay(813,`Actualizar Angular y migrar el código.`),ta()(),uo(814,`tr`)(815,`td`)(816,`code`),Ay(817,`ng deploy`),ta()(),uo(818,`td`),Ay(819,`—`),ta(),uo(820,`td`),Ay(821,`Publicar (requiere un paquete de despliegue).`),ta()()()(),uo(822,`div`,32)(823,`strong`),Cd(824,`i`,33),Ay(825,` Prueba tú`),ta(),uo(826,`p`),Ay(827,`Añade al servicio un método `),uo(828,`code`),Ay(829,`limpiarHechas()`),ta(),Ay(830,` que elimine todas las tareas completadas, y un botón en `),uo(831,`code`),Ay(832,`TareaLista`),ta(),Ay(833,` que lo llame. Muestra el botón solo si hay alguna tarea hecha (pista: otra señal `),uo(834,`code`),Ay(835,`computed`),ta(),Ay(836,`).`),ta()())},dependencies:[ir,l,v],encapsulation:2})};export{U as Utilizacion};