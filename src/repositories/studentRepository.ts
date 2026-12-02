import pool from "../config/database.js";
import type {IStudentRepository} from "../interfaces/IStudentRepository.js";
import type {IStudent} from "../interfaces/IStudent.js";
import type {
    CreateStudentDTO,
    UpdateStudentDTO
} from "../dtos/StudentDTO.js";



export class 

studentRepository implements IStudentRepository{
    async findAll(): Promise<IStudent[]>{
        const result =await pool.query(
            "SELECT * FROM students ORDER BY id ASC"
        );

        return result.rows as IStudent[];
    }

    async findByID(id: number):Promise<IStudent | null>{
        const result= await pool.query(
            "SELECT *FROM students WHERE id= $1",
            [id]
        );
        return result.rows[0] ?? null;
    }

    async create (data: CreateStudentDTO): Promise<IStudent>{
        const result= await pool.query(
            `INSERT INTO students
            (first_name,last_name,email,age,course)
            VALUES($1,$2,$3,$4,$5)
            RETURNING *`,
            [
                data.first_name,
                data.last_name,
                data.email,
                data.age,
                data.course
            ]
        );
        return result.rows[0] as IStudent;
    }

    async update(
        id:number,
        data:UpdateStudentDTO
    ):Promise<IStudent | null>{
        const fields= Object.keys(data) as (keyof UpdateStudentDTO)[];

        if(fields.length===0){
            return this.findByID(id);
        }

        const values= fields.map((field)=>data[field]);

        const setClause =fields
            .map((field,index)=>`${field}=$${index+1}`)
            .join(", ");

        const result =await pool.query(
            `UPDATE students
            SET ${setClause}, updated_at =CURRENT_TIMESTAMP
            WHERE id= $${fields.length+1}
            RETURNING *`,
            [...values,id]
        );
        return result.rows[0] ?? null;    
    }

    async delete(id:number):Promise<boolean>{
        const result= await pool.query(
            "DELETE FROM students WHERE id= $1",
            [id]
        );
        return (result.rowCount ?? 0)> 0;
    }

}

