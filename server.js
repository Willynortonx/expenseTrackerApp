const net = require("net");

net.setDefaultAutoSelectFamily(false);

require("dotenv").config();

const pool=require("./database");
const  express=require("express");
const cors=require("cors");
const router=require("./routes/userRoutes");

const PORT = process.env.PORT || 8080;
//test functi0n

async function testDB() {
    try {
        const result = await pool.query('SELECT NOW()');

        console.log('Database time:', result.rows[0]);

    } catch (error) {
        console.error(error);
    }
    
};



const app=express();

app.use(cors());

app.use(express.json());

app.use("/",router);

app.listen(PORT,()=>{
    console.log(`Server Running at ${PORT}`);
});

testDB();