import {User} from "./user.js";
export class Student extends User{
    constructor(
        id :number,
        name: string,
        email:string,
        public course:string
    ){
        super(id,name,email);
    }

    override getRole(): string {
        return "Student";
    }
}

