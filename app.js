const express = require('express');
const app=express();
const Vehiculo = require('./Vehiculo');
const Automovil = require('./Automovil');
const Moto = require('./Moto')
const Camion = require('./Camion');
const Puerto=3000

app.get(`/Vehiculo`,(req,res)=>{
    const Vehiculo1=new Vehiculo("kia",2022,"20ton", );
    res.send(Vehiculo1.registrar());
    console.log(Vehiculo1.marca);
});
app.get(`/Moto`,(req,res)=>{
    const Moto1=new Moto("zuzuki",2024,"200kilos","150centimetroscubicos" );
    res.send(Moto1.registrar());
});
app.get(`/Automovil`,(req,res)=>{
    const Automovil1=new Automovil("kia",2022,"500kilos", "4puertas" );
    res.send(Automovil1.registrar());
});
app.get(`/Camion`,(req,res)=>{
    const Camion1=new Camion("ford",2025,"20toneladas","8ejes" );
    res.send(Camion1.registrar());
});


app.listen(Puerto, () => console.log(`Server is running at http://localhost:${Puerto}`));
