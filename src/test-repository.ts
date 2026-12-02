import { studentRepository } from "./repositories/studentRepository.js";
const repository= new studentRepository();
async function testRepository(){
    try{
        console.log("Creating student:");

        const newStudent= await repository.create({
            first_name:"sam",
            last_name:"John",
            email:"sam@gmail.com",
            age:23,
            course:"computer Science"
        });

        console.log(newStudent);

        //
        console.log("Fetching All Students:");

        const students= await repository.findAll();
        console.log(students);

        console.log("Fetch student By Id:");

        const student= await repository.findByID(newStudent.id);

        console.log(student);

        console.log("Student Updation:");

        const updateStudent= await repository.update(
            newStudent.id,
            {course:"Software Engineering"}
        );
        console.log(updateStudent);

       // console.log("Student Deletion:");

        //const deleted= await repository.delete(newStudent.id);
        //console.log("Deleted",deleted);

    }catch(error){
        console.error("Repository test failed",error);
    }finally{
        process.exit(0);
    }
}
testRepository();