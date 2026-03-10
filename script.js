import { barcelona, roma, paris, londres } from './ciudades.js'

//ahora obtener los elementos de nuestro html/ obtener elementos del dom

let enlaces = document.querySelectorAll('a')
let tituloElemento = document.getElementById('titulo')
let subTituloElemento = document.getElementById('subtitulo')
let parrafoElemento = document.getElementById('parrafo')

// Agregar evento click a c/enlace 
//Recorrer el iterable con forEach
enlaces.forEach(function(enlace){
    enlace.addEventListener('click', function(){
        //REMOVER ACTIVO
        enlaces.forEach(function(enlace){
            enlace.classList.remove('active');
        });

    //AGREGAR LA CLASE ACTIVE AL ENLACE ACTUAL
    this.classList.add('active')

    //TRAER INFORMACION DEL OBJETO SELECCIONADO
    let contenido = obtenerContenido(this.textContent)
    //MOSTRAR EL CONTENIDO EN EL DOM
    tituloElemento.innerHTML = contenido.titulo
    subTituloElemento.innerHTML = contenido.subtitulo
    parrafoElemento.innerHTML = contenido.parrafo

    });
});

//FUNCION PARA TRAER LA INFOR CORRECTA DE CIUDADES. SE HARA UN METODO 
function obtenerContenido(enlace){
    let contenido = {
        'Barcelona': barcelona,
        'Roma': roma,
        'París': paris,
        'Londres': londres,
    };
    return contenido[enlace];
}