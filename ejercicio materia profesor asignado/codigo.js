
const obtnerInformacion = (materia)=>{
    materias = {
        fisica:["Perez","pedro","pepito","Gustavo","alejandro","maria"],
        programacion: ["Gustavo",  "pedro","juan","pepito"],
        logica: ["Hernandez","juan", "pedro", "pepito","alejandro","maria"],
        quimica: ["Rodriguez", "pedro","juan","pepito","alejandro","maria"]
    }
    if (materias[materia] !== undefined){
        return [materias[materia],materia,materias];
    } else {
        return materias;
    }
}

const mostrarInformacion = (materia)=>{
    let informacion = obtnerInformacion(materia);
    
    if (informacion !== false) {
    let profesor = informacion[0][0];
     alumnos = informacion[0];
     alumnos.shift();
    document.write(`El profesor de  <b>${informacion[1]}</b> es: <b style="color:red">${profesor}</b><br> Los alumnos son: <b style="color:blue">${alumnos}</b><br><br>`);


}
}

const cantidadDeClases = (alumno)=>{
    let informacion = obtnerInformacion() 
    let clasesPresentes =  [];
let cantidadTotal = 0;
    for (info in informacion) {
        if (informacion[info].includes(alumno)) {
            cantidadTotal++;
            clasesPresentes.push(" "+ info);
        }
    }
return `<b style='color:blue'>${alumno}</b> está en <b> ${cantidadTotal} clases</b><br> Está cursando las clases: <b style='color:green'>${clasesPresentes}</b><br><br>`;
}


mostrarInformacion("fisica");
mostrarInformacion("quimica");
mostrarInformacion("programacion");
mostrarInformacion("logica");

document.write(cantidadDeClases("Gustavo"))
document.write(cantidadDeClases("maria"))
document.write(cantidadDeClases("pedro"))