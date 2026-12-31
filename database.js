const {Pool}=require("pg");
require("dotenv").config();

const pool=new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
});

pool.on("connect",()=>{
    console.log("Server connected to database");
});

pool.on("error",(err)=>{
    console.log("Failed to connect Error: ",err);;
});

module.exports=pool;