import { Component } from '@angular/core';
import { IPregunta } from '../../models/modeloPregunta';

@Component({
  selector: 'app-contenedor',
  imports: [],
  templateUrl: './contenedor.html',
  styleUrl: './contenedor.scss',
})
export class Contenedor {
  contador:number=0;
  public pregunta1:IPregunta={
    id:5,
    text:"Cual es el animal mas grande del mundo?",
    indiceRespuestaCorrecta:2,
    opcionesRespuesta:["hormiga","perro","ballena","rinoceronte"]
  }
  public opcionElegida=false;
  public opcionCorrecta=false;

  preguntas:IPregunta[]=[
    {
      id:1,
    text:"Cual es el animal mas grande del mundo?",
    indiceRespuestaCorrecta:2,
    opcionesRespuesta:["hormiga","perro","ballena","rinoceronte"]
  },
  {
    id:2,
    text:"Cual es el animal mas pequeño del mundo?",
    indiceRespuestaCorrecta:2,
    opcionesRespuesta:["hormiga","perro","ballena","rinoceronte"]
  }
  ]
validarRespuesta(idPregunta:number,index:number){
  const question= this.preguntas.find(item=> item.id===idPregunta)
  if(!question){
    console.log("No existe la pregunta")
    return
  }
  if(question.indiceRespuestaCorrecta===index){
    console.log("Respuesta correcta")
    this.contador+=1;
  }else{
    console.error("Respuesta incorrecta")
  }
}
}
