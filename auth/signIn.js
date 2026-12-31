const express=require("express");
const path=require("path");
const mail=require("../services/mailling")
const bcrypt=require("bcrypt");

//signIn
exports.showSignin=(req,res)=>{
    res.sendFile(path.join(__dirname,"..","views","signIn.html"));

}


exports.signIn=async(req,res)=>{
    console.log(req.body);

    const {name,email,password}=req.body;
    //cleaning
    const Name=name.trim().replace(/\s/g,"");
    const Email=email.trim().replace(/\s/g,"");
    const Password=password.trim();

    const hashedPass=await bcrypt.hash(Password,12);
    

    
    console.log(Name,Email,hashedPass);

    mail.sendMail();
    return res.json({
        success:true,
        message:"You will recieve an Email"
    })

 

    
}

//login
// exports.login=async(req,res)=>{
//     console.log(req.body);
    
    
//         try{
//             const {name,email,password}=req.body;


//             if(!name?.trim()||!email?.trim()||!password?.trim()){
//                 return res.status(400).json({
//                     success:true,
//                     message:"Missing info"
//                 })
//             }


            
//         }catch(err){


//         }
    

// }