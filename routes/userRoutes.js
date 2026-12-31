const express=require("express");
const auth=require("../auth/signIn");
const logic=require("../expenseLogic/logic");


const router=express.Router();

router.get('/',auth.showSignin);

router.post('/signIn',auth.signIn);

router.get('/dashboard',logic.getDashboard);

router.post('/dashboard/expense',logic.addExpense);

router.post('/dashboard/income',logic.addIncome);

router.get('/data',logic.getExpenses);

module.exports=router;