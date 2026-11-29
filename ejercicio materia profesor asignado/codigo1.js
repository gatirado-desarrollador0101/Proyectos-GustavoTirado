let materias = {
        fisica:["Perez","pedro","pepito","Gustavo","alejandro","maria"],
        programacion: ["Gustavo",  "pedro","juan","pepito"],
        logica: ["Hernandez","juan", "pedro", "pepito","alejandro","maria"],
        quimica: ["Rodriguez", "pedro","juan","pepito","alejandro","maria"]
    }


    const inscribir = (alumno,materia)=>{
        personas = materias[materia];
        if (personas.length >= 21) {
            document.write(`lo siento <b>${alumno}</b>, las clases de <b>${materia}</b> ya estan llenas. <br><br>`);
      } else {
        personas.push(alumno);
        if (materia == "fisica") {
        materias = {
        fisica: personas,
        programacion: materias['programacion'],
        logica: materias['logica'],
        quimica: materias['quimica']
    }
    } else if (materia == "programación") {
        materias = {
        fisica: materias['fisica'],
        programacion: personas,
        logica: materias['logica'],
        quimica: materias['quimica']
        }
      } else if (materia == "logica") {
        materias = {
        fisica: materias['fisica'],
        programacion: materia['programacion'],
        logica: personas,
        quimica: materias['quimica']
        }
    } else if (materia == "quimica") {
        materias = {
        fisica: materias['fisica'],
        programacion: materia['programacion'],
        logica: materias['logica'],
        quimica: personas
        }
      }

      document.write(`¡Felicidades ${alumno}! te has inscrito a ${materia} correctamente. <br><br>`);
    }
}

document.write(materias['fisica'] + "<br>")

    inscribir("tavito","fisica");
    inscribir("jorge","fisica");
    inscribir("ramses","fisica");
    inscribir("gustavito","fisica");
    inscribir("tavito","fisica");
    inscribir("jorge","fisica");
    inscribir("ramses","fisica");
    inscribir("gustavito","fisica");
    inscribir("tavito","fisica");
    inscribir("jorge","fisica");
    inscribir("ramses","fisica");
    inscribir("gustavito","fisica");
    inscribir("tavito","fisica");
    inscribir("jorge","fisica");
    inscribir("ramses","fisica");
    inscribir("gustavito","fisica");


    document.write("<br" + materias['fisica'])