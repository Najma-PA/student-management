import {Router} from  "express";
import { studentRepository} from "../repositories/studentRepository.js";
import { StudentService } from "../services/studentService.js";
import { StudentController } from "../controllers/studentController.js";

const router =Router();

//dependency injection

const StudentRepository = new studentRepository();
const studentService= new StudentService(StudentRepository);
const studentController = new StudentController(studentService);

//student api routes

router.get("/", studentController.getAllStudents);
router.get("/:id",studentController.getStudentById);
router.post("/",studentController.createStudent);
router.put("/:id",studentController.updateStudent);
router.delete("/:id",studentController.deleteStudent);

export default router;
