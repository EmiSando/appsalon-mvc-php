
let paso =1;
const pasoInicial = 1;
const pasoFinal = 3;

const cita = {
    id:'',
    nombre:'',
    fecha:'',
    hora:'',
    servicios: []
}
 
document.addEventListener('DOMContentLoaded', function() {
    iniciarApp();
 
});
 
function iniciarApp() {
    mostrarSeccion();
    tabs(); //Cambia la seccion cuando se presionene los Tabs
    botonesPaginador(); //Agrega o quita los botones del paginador
    paginaSiguiente();
    paginaAnterior();

    consultarAPI();  //Consultar la API en el backend de PHP

    idCliente(); 

    nombreCliente(); // Añade nombre de cliente al objeto de cita

    seleccionarFecha(); //Añade la fecha al objeto

    seleccionarHora(); // Añade hora de la cita al objeto

    mostrarResumen();
    
}
 
function mostrarSeccion() {
 
    //Ocultar la sección que tenga la clase de mostrar

    const seccionAnterior = document.querySelector('.mostrar');
    if(seccionAnterior){
        seccionAnterior.classList.remove('mostrar');
    }
    
    //Seleccionar la seccion con el paso...
    
    const pasoSelector = `#paso-${paso}`;
    const seccion = document.querySelector(pasoSelector);
    seccion.classList.add('mostrar');

    //Quitar la clase actual al tab anterior

    const tabAnterior = document.querySelector('.actual');
    if(tabAnterior){
        tabAnterior.classList.remove('actual');
    }

    //Resaltar Tab actual

    const tab = document.querySelector(`[data-paso="${paso}"]`);
    tab.classList.add('actual');

 
}
 
function tabs() {
    const botones = document.querySelectorAll('.tabs button');
 
    botones.forEach( boton => {
        boton.addEventListener('click', function(e) {
            
            
            paso = parseInt(e.target.dataset.paso);
 
            mostrarSeccion();

            botonesPaginador();
            
        });
 
    })
}

function botonesPaginador(){

    const paginaAnterior = document.querySelector('#anterior'); 
    const paginaSiguiente = document.querySelector('#siguiente');
    
    if(paso===1){
        paginaAnterior.classList.add('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    } else if (paso===3) {
        paginaAnterior.classList.remove('ocultar');
        paginaSiguiente.classList.add('ocultar');

        mostrarResumen();

    } else {
        paginaAnterior.classList.remove('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    }

    mostrarSeccion();

}

function paginaSiguiente() {

    const paginaSiguiente = document.querySelector('#siguiente');
    paginaSiguiente.addEventListener('click' , function() {

        if(paso>=pasoFinal) return;
        paso++;

        botonesPaginador();

    })

}

function paginaAnterior() {
    const paginaAnterior = document.querySelector('#anterior');
    paginaAnterior.addEventListener('click' , function() {

        if(paso<=pasoInicial) return;
        paso--;

        botonesPaginador();

    })


}

async function consultarAPI(){

    try {
        const url = '/api/servicios';
        const resultado = await fetch(url);
        const servicios = await resultado.json();

        mostrarServicios(servicios);

    } catch (error) {
        console.log(error);
    }

}

function mostrarServicios(servicios){

    servicios.forEach(servicio=>{

        const {id , nombre , precio} = servicio;

        const nombreServicio = document.createElement('P');
        nombreServicio.classList.add('nombre-servicio');
        nombreServicio.textContent= nombre;

        const precioServicio = document.createElement('P');
        precioServicio.classList.add('precio-servicio');
        precioServicio.textContent= `$${precio}`;

        const servicioDiv = document.createElement('DIV');
        servicioDiv.classList.add('servicio');
        servicioDiv.dataset.idServicio= id;
        servicioDiv.onclick = function(){
            seleccionarServicio(servicio);
        } 

        
        servicioDiv.appendChild(nombreServicio);
        servicioDiv.appendChild(precioServicio);

        document.querySelector('#servicios').appendChild(servicioDiv);

    })

}

function seleccionarServicio(servicio){
    const { id } = servicio; //Extraer id de servicio
    const {servicios} = cita; //Extrae arreglo de servicios

    //Identificar elemento al que se le da click
    const divServicio = document.querySelector(`[data-id-servicio="${id}"]`);

    //Comprobar si ya fue agregado el servicio
    if(servicios.some( agregado=> agregado.id===id)){
        //Eliminarlo

        cita.servicios = servicios.filter(agregado=>agregado.id !== id );

        divServicio.classList.remove('seleccionado');

    } else {
        //agregarlo
        cita.servicios = [...servicios, servicio]; //toma copia de servicios y agrega nuevo servicio

        divServicio.classList.add('seleccionado');

    }

}

function idCliente(){

    cita.id = document.querySelector('#id').value;

}

function nombreCliente() {
    const nombre = document.querySelector('#nombre').value;

    cita.nombre = nombre;
}

function seleccionarFecha(){
    const inputFecha = document.querySelector('#fecha');
    inputFecha.addEventListener('input' , function(e){

        const dia = new Date(e.target.value).getUTCDay();

        if ( [6,0].includes (dia) ) {
            e.target.value='';
            mostrarAlerta( 'Cerrado el fin de semana' , 'error', '.formulario');
        } else {
            cita.fecha = e.target.value;
           
        }

    });
}

function seleccionarHora() {
    const inputHora = document.querySelector('#hora');

    inputHora.addEventListener('input' , function(e) {
        const horaCita = e.target.value;
        const hora = horaCita.split(":")[0];

        if(hora<10 || hora>18){
            e.target.value = '';
            mostrarAlerta('hora no válidas', 'error' , '.formulario');
        } else {
            cita.hora = e.target.value;

            //console.log(cita)

        }
    })
}

function mostrarAlerta( mensaje , tipo , elemento , desaparece = true){

    //Previene más de un alerta
    const alertaPrevia = document.querySelector('.alerta');
    if(alertaPrevia) {
        alertaPrevia.remove();
    }

    //Crear alerta
    const alerta = document.createElement('DIV');
    alerta.textContent = mensaje;
    alerta.classList.add('alerta');
    alerta.classList.add(tipo);

    const referencia =document.querySelector(elemento);
    referencia.appendChild(alerta);

    if(desaparece){
        //Eliminar alerta despues de 3 seg
        setTimeout(()=>{
            alerta .remove();
        } , 3000);
    }

    

}

function mostrarResumen(){

    const resumen = document.querySelector('.contenido-resumen');

    //Limpiar el contenido de resumen

    while(resumen.firstChild) {
        resumen.removeChild(resumen.firstChild)
    }


    if(Object.values(cita).includes("") || cita.servicios.length === 0){
        mostrarAlerta('Falta completar datos o seleccionar servicios' , 'error' , '.contenido-resumen' , false )

        return;

    }
    //Info de cita

    const {  nombre , fecha , hora , servicios } = cita;

    //Heading de resumen de servicios

    const headingServicios = document.createElement('H3');
    headingServicios.textContent = 'Resumen de Servicios';
    resumen.appendChild(headingServicios);


    //iterando y mostrando los servicios

    servicios.forEach (servicio=>{

        const { id , precio , nombre } = servicio;

        const contenedorServicio = document.createElement('DIV');
        contenedorServicio.classList.add('contenedor-servicio');

        const textoServicio = document.createElement('P');
        textoServicio.textContent = nombre;

        const precioServicio = document.createElement('P');
        precioServicio.innerHTML = `<span>Precio:</span> $${precio}`;

        contenedorServicio.appendChild(textoServicio);
        contenedorServicio.appendChild(precioServicio);

        resumen.appendChild(contenedorServicio);

    });


    //Heading de Cita

    const headingCita = document.createElement('H3');
    headingCita.textContent = 'Datos de la Cita';
    resumen.appendChild(headingCita);


    const nombreCliente = document.createElement('P');
    nombreCliente.innerHTML = `<span>Nombre: </span>${nombre}`;


    // Formatear la fecha en español

    const fechaObj = new Date(fecha);
    const mes = fechaObj.getMonth();
    const dia = fechaObj.getDate()+2;
    const year = fechaObj.getFullYear();

    const fechaUTC = new Date (Date.UTC(year , mes , dia)) ;

    const opciones = {weekday : 'long' , year: 'numeric' , month: 'long' , day: 'numeric'};
    
    const fechaFormateada = fechaUTC.toLocaleDateString('es-AR' , opciones);
    //console.log(fechaFormateada);


    const fechaCita = document.createElement('P');
    fechaCita.innerHTML = `<span>Fecha: </span>${fechaFormateada}`;

    const horaCita = document.createElement('P');
    horaCita.innerHTML = `<span>Hora: </span>${hora} hs`;

    // Botón para crear cita

    const botonReservar = document.createElement('BUTTON');
    botonReservar.classList.add('boton');
    botonReservar.textContent = 'Reservar Cita';
    botonReservar.onclick = reservarCita; // Ejecuta la función al hacer clic


    
    //Agregar datos de la cita al resumen 

    resumen.appendChild(nombreCliente);
    resumen.appendChild(fechaCita);
    resumen.appendChild(horaCita);

    resumen.appendChild(botonReservar);

}

async function reservarCita(){

    const { nombre , fecha , hora , servicios , id } = cita

    const idServicios = servicios.map( servicio => servicio.id );
    

    const datos = new FormData();
    
    datos.append ('fecha' , fecha);
    datos.append ('hora' , hora);
    datos.append ('usuarioId' , id);
    datos.append ('servicios' , idServicios);

    // console.log ([...datos]); //Chequea si están correctamente enviados los datos

    try {

        // Petición a la API

        const url = '/api/citas';

        const respuesta =await fetch(url , {

            method:'POST',
            body: datos

        });

        const resultado = await respuesta.json();

        console.log(resultado.resultado);

        if(resultado.resultado){
            Swal.fire({
                icon: "success",
                title: "Cita creada",
                text: "Tu cita fue creada correctamente!",
                button: "OK"
            }).then( () => {
                window.location.reload();
            });
        }

        // console.log([...datos]); //Copia del FormData() formateado dentro del arreglo
        
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "NO se guardó la cita",
            text: "Hay un error!",
            
        });
    }
    
    
    
}
