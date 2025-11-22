const Vehiculo=require("./Vehiculo")

class Moto extends Vehiculo{
        constructor(marca,modelo,capacidad,cilindraje){
          super(marca,modelo,capacidad);
          this.cilindraje=cilindraje;
        }
        registrar(){
            return `la moto de marca: ${this.marca}, y modelo ${this.modelo} y cilindraje ${this.cilindraje} a sido registrada `;
        }
         consultar(){
             return `la moto de marca: ${this.marca}, y modelo ${this.modelo} y capacidad${this.capacidad} a sido consultada`;
        }
         administrar(){
             return `la moto de marca: ${this.marca}, y modelo ${this.modelo} y capacidad${this.capacidad} esta administrada`;
        }
    }

module.exports=Moto;

