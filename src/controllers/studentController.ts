
import type{Request,Response,NextFunction} from "express";
import type { IStudentService } from "../interfaces/IStudentService.js";
//import type { StudentService } from "../services/studentService.js";




export class StudentController{
    constructor(
        private readonly studentService:IStudentService
    ){}
 getAllStudents = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const students = await this.studentService.getAllStudents();

            console.log("Students:");
            console.log(students);

            res.status(200).json({
                success: true,
                data: students
            });
        } catch (error) {
            next(error);
        }
    };

    // Get student by ID
    getStudentById = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            const id = Number(req.params.id);

            const student = await this.studentService.getStudentById(id);

            console.log(` Get Student BY Id:${id}`);
            console.log(student);

            if (!student) {
                res.status(404).json({
                    success: false,
                    message: "Student not found"
                });
                return;
            }

            res.status(200).json({
                success: true,
                data: student
            });
        } catch (error) {
            next(error);
        }
    };

createStudent= async (
    req:Request,
    res:Response,
    next:NextFunction
): Promise<void>=>{
    try{
        const student= await this.studentService.createStudent(req.body);

        console.log(`Student created successfully:`);
        console.log(student);

        res.status(201).json({
            success:true,
            message:"Student created successfully",
            data:student
        });
    }catch(error){
        next(error);
    }
};

updateStudent= async(
    req:Request,
    res:Response,
    next:NextFunction
): Promise <void>=>{
    try{
        const id= Number(req.params.id);

        const student= await this.studentService.updateStudent(
            id,
            req.body
        );

        console.log(`Studnet Updated: Id ${id}`);
        console.log(student);

        if(!student){
            res.status(404).json({
                success:false,
                message:"Student not found"
            });
            return;
        }
        res.status(200).json({
            success:true,
            message:"Studnet updated successfully",
            data:student
        });
    }catch(error){
        next(error);
    }
};

deleteStudent= async(
    req:Request,
    res:Response,
    next:NextFunction
): Promise <void>=>{
    try{
        const id= Number(req.params.id);

        const deleted= await this.studentService.deleteStudent(id);
        console.log(`Student Deleted:Id ${id}`);
        console.log(`Deletion status: ${deleted}`);

        if(!deleted){
            res.status(404).json({
                succes:false,
                message:"Student not found"
            });
            return;
        }
        res.status(200).json({
            success:true,
            messaage:"Student deleted successfully"
        });
    }catch(error){
        next(error);
    }
}

}