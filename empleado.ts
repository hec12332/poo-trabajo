import { Persona } from "./persona";
export class Empleado extends Persona {
    anioIncorporacion:number;
    numeroDespacho:number;

    constructor(nombre:string, apellidos:string, identificacion:string ,
        estadoCivil:string, anioIncorporacion:number, numeroDespacho:number){
        super(nombre,apellidos,identificacion,estadoCivil)
        this.anioIncorporacion= anioIncorporacion;
        this.numeroDespacho=numeroDespacho;
    }

    public reasignarDespacho(nuevoDespacho: number): void {
    this.numeroDespacho = nuevoDespacho;
    console.log(`${this.nombres} fue reasignado al despacho #${this.numeroDespacho}`);
  }
  

}