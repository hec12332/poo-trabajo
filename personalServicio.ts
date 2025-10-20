import { profesor } from "./profesor";
export class personalServicio extends profesor{
    public seccion:string;


    constructor(nombre:string, apellidos:string, identificacion:string ,
        estadoCivil:string, anioIncorporacion:number, numeroDespacho:number,
    departamento:string,seccion:string){

    super(nombre,apellidos,identificacion,estadoCivil,anioIncorporacion,
        numeroDespacho,departamento
    )
    this.seccion=seccion;
    }

    public trasladarSeccion(nuevaSeccion: string): void {
    this.seccion = nuevaSeccion;
    console.log(`${this.nombres} ha sido trasladado a la sección: ${this.seccion}`);
  }
  

 


}