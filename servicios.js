(function(){

"use strict";

const instagram =
"https://www.instagram.com/";

const servicios = [

 {
  nombre:"Manicure y uñas",
  icono:"💅",
  enlace:"stories/highlights/18038232719831229/"
 },

 {
  nombre:"Diseño y laminado de cejas",
  icono:"✨",
  enlace:"stories/highlights/18169713142483174/"
 },

 {
  nombre:"Lifting de pestañas",
  icono:"♡",
  enlace:"stories/highlights/18071318510773596/"
 },

 {
  nombre:"Maquillaje",
  icono:"💄",
  enlace:"stories/highlights/18149662750527639/"
 },

 {
  nombre:"Limpieza facial",
  icono:"🌸",
  enlace:"stories/highlights/18140190235608977/"
 },

 {
  nombre:"Masajes",
  icono:"💆",
  enlace:"nachita_estetica_atf/"
 }

];

let seccion =
document.getElementById("servicios");

if(!seccion){

 seccion = document.createElement("section");

 seccion.id = "servicios";

 const promociones =
 document.getElementById("promociones");

 if(promociones){
  promociones.before(seccion);
 }else{
  document.querySelector(".portada")
  .after(seccion);
 }

}

seccion.innerHTML = `

<h2>✧ Nuestros servicios ✧</h2>

<div class="rejilla"
 id="tarjetasServicios">
</div>

`;

const lista =
document.getElementById("tarjetasServicios");

servicios.forEach(servicio => {

 const boton = document.createElement("a");

 boton.className = "tarjeta";

 boton.href = instagram + servicio.enlace;

 boton.target = "_blank";

 boton.rel = "noopener noreferrer";

 boton.style.textDecoration = "none";

 boton.innerHTML = `

 <span class="icono">
 ${servicio.icono}
 </span>

 <strong>${servicio.nombre}</strong>

 <small>♡ Ver trabajos en Instagram</small>

 `;

 lista.appendChild(boton);

});

})();
