const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')
const User = require("../models/userSchema")


// router.get("/one",(req,res)=>{
//     res.send("hello jk")
// })

const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: "tamannahasannavila@gmail.com",
        pass: "thys zdny soys ibqo",
    },
});


router.post("/sendotp", async (req, res) => {
    const { email } = req.body

    if (!email) {
        return res.status(400).json({
            success: false,
            massage: "Email is required"
        })
    }


    let existindUser = await User.findOne({ email: email })
    let otp = otpGenerator.generate(6);

    if (!existindUser) {
        let user = new User({
            email: email,
            otp: otp
        }).save()
    } else {
        await User.findOneAndUpdate({ email: email }, { otp: otp })

        const info = await transporter.sendMail({
            from: 'fullstack team" tamannahasannavila@gmail.com', // sender address
            to: email, // list of recipients
            subject: "this is your otp", // subject line
            text: "Hello world?", // plain text body
            html: `<body style=margin:0;padding:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif><table
        border=0 cellpadding=0 cellspacing=0 role=presentation bgcolor=#f4f4f4 width=100%><tr><td
        style="padding:40px 15px"align=center><table border=0 cellpadding=0 cellspacing=0 role=presentation 
        bgcolor=#ffffff width=600 style=max-width:600px;border-radius:10px;overflow:hidden><tr><td style=padding:30px 
        align=center bgcolor=#2563eb><h1 style=margin:0;color:#fff;font-size:28px>Verify Your Email</h1><tr><td 
        style="padding:40px 30px;color:#333"><p style="margin:0 0 20px;font-size:16px">Hello user,<p style="margin:0
        0 20px;font-size:16px;line-height:24px">Thank you for signing up. Use the One-Time Password OTP: ${otp} 257688.<table border=0 cellpadding=0 cellspacing=0 role=presentation
        align=center><tr><td style="padding:18px 35px;border:2px dashed #2563eb;border-radius:8px;
        font-size:34px;font-weight:700;letter-spacing:8px;color:#2563eb"align=center bgcolor=#f3f4f6>{{OTP_CODE}}
        </table><p style="margin:30px 0 10px;font-size:15px;line-height:24px">This OTP is valid for 
        <strong>10 minutes</strong>.<p style=margin:0;font-size:15px;line-height:24px>If you didn't
        request this code, you can safely ignore this email.<tr><td style="padding:0 30px"><hr 
        style="border:none;border-top:1px solid #e5e7eb"><tr><td style=padding:25px;color:#777;font-size:13px
        align=center>© 2026 Your Company<br>This is an automated email. Please do not reply.</table></table>`, // HTML body
        });

        console.log("Message sent: %s", info.messageId);
    }
    res.send("done")


}

)

router.post("/login/:email", async (req, res) => {
    const { email } = req.params
    const { otp } = req.body
    let existindUser = await User.findOne({ email: email })
    console.log(existindUser.otp);

    if (!existindUser.isLogin) {
        return res.send("age logout koro")
    }

    if (!existindUser.otp) {
        return res.send("besi calaki")
    }


    if (existindUser.otp == otp) {
        await User.findOneAndUpdate({ email: email }, { otp: "", isLogin: true })
        res.send("login")
    } else {
        res.send("otp not matched")
    }

})



module.exports = router