
class animal {
    constructor(especie,edad,color){
        this.especie = especie;
        this.edad = edad;
        this.color = color;
        this.info = `soy ${this.especie}, tengo ${this.edad} años y soy de color ${this.color}`;
    }
    verinfo(){
        document.write(this.info + "<br>");
    } 
}


const perro = new animal("perro",5,"marrón");
const gato = new animal("gato",2,"negro");
const pajaro = new animal("pajaro",1,"verde");

//document.write(perro.info + "<br>");
//document.write(gato.info + "<br>");
//document.write(pajaro.info + "<br>");

perro.verinfo();
gato.verinfo();
pajaro.verinfo();
