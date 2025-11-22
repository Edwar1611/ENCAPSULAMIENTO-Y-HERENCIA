// models/Automovil.js
const Vehiculo = require('./Vehiculo');

class Automovil extends Vehiculo {
    constructor(marca, modelo, capacidad, puertas) {
        super(marca, modelo, capacidad);
        this.puertas = puertas;
    }

    registrar(){
            return `el automovil de marca: ${this.marca}, y modelo ${this.modelo} y capacidad ${this.capacidad} a sido registrada `;
        }
    consultar(){
             return `el automovil de marca: ${this.marca}, y modelo ${this.modelo} y capacidad${this.capacidad} a sido consultada`;
        }
    administrar(){
             return `el automovil marca: ${this.marca}, y modelo ${this.modelo} y capacidad${this.capacidad} esta administrada`;
        }
}

module.exports = Automovil;
