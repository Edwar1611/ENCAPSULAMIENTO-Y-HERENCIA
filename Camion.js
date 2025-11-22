// models/Camion.js
const Vehiculo = require('./Vehiculo');

class Camion extends Vehiculo {
    constructor(marca, modelo, capacidad, ejes) {
        super(marca, modelo, capacidad);
        this.ejes = ejes;
    }

    descripcion() {
        return `Camión ${this.getMarca()} ${this.getModelo()}, capacidad: ${this.getCapacidad()}, ejes: ${this.ejes}`;
    }
     registrar(){
            return `el camion de marca: ${this.marca}, y modelo ${this.modelo} y capacidad ${this.capacidad} a sido registrada `;
        }
         consultar(){
             return `el camion de marca: ${this.marca}, y modelo ${this.modelo} y capacidad${this.capacidad} a sido consultada`;
        }
         administrar(){
             return `el camion de marca: ${this.marca}, y modelo ${this.modelo} y capacidad${this.capacidad} esta administrada`;
        }
}

module.exports = Camion;
