import { Persona } from "./persona.js";

export class Estudiante extends Persona {
    public curso: string;
    public matricula:string;
    
    constructor(nombres:string,apellidos:string,identificacion:string,
        estadoCivil:string, curso:string, matricula:string){
            super(nombres,apellidos,identificacion,estadoCivil);
            this.curso=curso;
            this.matricula=matricula;
        }

        public matricularNuevoCurso(nuevoCurso: string): void {
    this.curso = nuevoCurso;
    console.log(`${this.nombres} se ha matriculado en el curso: ${this.curso}`);
  }
    

}