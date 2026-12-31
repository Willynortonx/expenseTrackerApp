const path=require("path");
const db=require("../database");

exports.getDashboard=(req,res)=>{

    res.sendFile(path.join(__dirname,"..","views","dashboard.html"));
}

async function checkNegativeExpense(){

}

// add expense function
exports.addExpense=async(req,res,)=>{
    try{
        console.log(req.body);
        const {description,quantity,cost,date}=req.body;

        console.log("checkpoint1");
        if(description===""||quantity===""||cost===""||date===""){
            return res.json({
                success:false,
                message:"Invalid input"
            })

        }

        let check=await checkNegativeExpense();
        console.log("Check value",check);

        const sql=`INSERT INTO expenses (description,amount,quantity) VALUES($1,$2,$3)`;

        await db.query(sql,[description,cost,quantity]);

        console.log("4. Query executed successfully");

        return res.json({
            success: true,
            message: "Expense added"
        });
 
    }catch(err){
        console.log("Error:",err);
    }
}
//add income money
exports.addIncome=async(req,res)=>{
    try{
        console.log(req.body);
        const {description,income}=req.body;

        if(description===""||income===""){
            return res.json({
                success:false,
                message:"Invalid input"
            })

        }
        

        const sql=`INSERT INTO incomes(description,amount) VALUES($1,$2)`;

        await db.query(sql,[description,income]);



    }catch(err){
        console.log("Error:",err);
    }
}

//expense and income and balance 
exports.getExpenses=async(req,res)=>{
    const sql=`WITH totals AS(
        SELECT
                (SELECT COALESCE( SUM("amount"),0) FROM incomes) AS income,
                (SELECT COALESCE( SUM("totalCost"),0) FROM expenses)  AS expense
                )   
                SELECT 
                income,
                expense,
                income-expense AS balance FROM totals;
                `;

    const result=await db.query(sql);

    res.json({
        success:true,
        expense:result.rows[0].expense,
        income:result.rows[0].income,
        balance:result.rows[0].balance
    })

    console.log(result.rows[0].expense);

    console.log(result.rows[0].income);

    console.log(result.rows[0].balance);
}