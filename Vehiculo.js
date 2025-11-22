
class Vehiculo {
    #marca;
    #modelo;
    #capacidad;

    constructor(marca, modelo, capacidad) {
        this.#marca = marca;
        this.#modelo = modelo;
        this.#capacidad = capacidad;
    }
    registrar(){
        return `registrar: error de metodo, este metodo cumple con polimorfismo, por lo tanto lo implementan las clases hijas`
    }
    consultar(){
        return `consultar: error de metodo, este metodo cumple con polimorfismo, por lo tanto lo implementan las clases hijas`
    }
    administrar(){
        return `administrar: error de metodo, este metodo cumple con polimorfismo, por lo tanto lo implementan las clases hijas`
    }
    get marca(){
        return this.#marca
    }
    set marca(nuevamarca){
        this.#marca=nuevamarca;
    }
     get modelo(){
        return this.#modelo
    }
    set modelo(nuevomodelo){
        this.#marca=nuevomodelo;
    }
     get capacidad(){
        return this.#capacidad
    }
    set capacidad(nuevacapacidad){
        this.#capacidad=nuevacapacidad;
    }

}

module.exports = Vehiculo;
