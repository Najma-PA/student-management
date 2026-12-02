import {Student} from "./models/student.js";
import {Admin} from "./models/admin.js";
import {User} from "./models/user.js";


const student =new Student(
    1,
    "Rahul",
    "rahul@gmail.com",
    "Computer Science"
);

const admin =new Admin(
    2,
    "John",
    "john@gmail.com",
    ["MANAGE_STUDENTS"]
);

student.displayDetails();
admin.displayDetails();

const users:User[]= [student,admin];
console.log("\n--- User Roles ---");

users.forEach((user)=>{
    console.log(`${user.name}: ${user.getRole()}`);
})

console.log("\n--- Admin Permission ---");
console.log(admin.canManageStudents());