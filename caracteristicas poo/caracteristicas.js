

class Animal {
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


class Perro extends Animal {
    constructor(especie,edad,color,raza){
        super(especie,edad,color);
        this.raza = raza;
    }
    ladrar(){
        alert("¡WAW!");
    }
}


const perro = new Perro("perro",5,"marrón","doberman");
const gato = new Animal("gato",2,"negro");
const pajaro = new Animal("pajaro",1,"verde");

perro.ladrar();
gato.verinfo();
pajaro.verinfo();
