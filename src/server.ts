import app from "./app.js";
import pool from "./config/database.js";

const PORT= Number(process.env.PORT)|| 3000;

async function startServer():Promise<void> {
    try{
        await pool.query("SELECT NOW()");

        console.log("Database connected successfully!");

        app.listen(PORT,()=>{
            console.log(`Server runnig on http://localhost:${PORT}`);
        });
    }catch(error){
        console.error("Failed to start server:",error);
        await pool.end();
        process.exit(1);
    }
}

startServer();