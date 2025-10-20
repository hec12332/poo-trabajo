import { Empleado } from "./empleado";  
export class profesor extends Empleado{
    public departamento:string;

    constructor(nombre:string, apellidos:string, identificacion:string ,
        estadoCivil:string, anioIncorporacion:number, numeroDespacho:number,
    departamento:string){
        super(nombre,apellidos,identificacion,estadoCivil,anioIncorporacion,
            numeroDespacho
        )
        this.departamento=departamento;

    }
    public cambiarDepartamento(nuevoDepartamento: string): void {
    this.departamento = nuevoDepartamento;
    console.log(`${this.nombres} ahora pertenece al departamento de ${this.departamento}`);
  }

}