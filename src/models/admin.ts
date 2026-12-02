import {User} from "./user.js";
export class Admin extends User{
    constructor(
        id:number,
        name:string,
        email:string,
        private readonly permissions:string[]
    ){
        super(id,name,email);
    }

    override getRole(): string {
        return "Admin";
    }

    canManageStudents(): boolean{
        return this.permissions.includes("MANAGE_STUDENTS");
    }
}