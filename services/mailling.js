const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

//send mail
exports.sendMail=async(req,res)=>{
    try{
    const info= await transporter.sendMail({
    from:"'mahendeka' <mahendekawilfred@gmail.com",
    to:"programmerwilly@gmail.com",
    text:"Hello Wilfred"
    
})
    }catch(err){
        console.log("error during sending email: ",err)
    }
}

