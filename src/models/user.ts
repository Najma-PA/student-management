export abstract class User{
    constructor(
        public readonly id: number,
        public name: string,
        public email: string
    ){}

    abstract getRole(): string;

    displayDetails():void{
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Role: ${this.getRole()}`);
    }
}

