export class Persona{

    public nombres:string;
    public apellidos:string;
    public identificacion:string;
    public estadoCivil:string;



    constructor(nombres:string,apellidos:string,
        identificacion:string, estadoCivil:string
    ){
        this.nombres=nombres;
        this.apellidos=apellidos;
        this.identificacion= identificacion;
        this.estadoCivil= estadoCivil;
    }

    public cambiarEstadoCivil(nuevoEstado: string): void {
    this.estadoCivil = nuevoEstado;
    console.log(`${this.nombres} ahora tiene estado civil: ${this.estadoCivil}`);
  }

  

}