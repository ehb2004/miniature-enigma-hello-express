import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

// Nodemailer configuration
const transporter = nodemailer.createTransport({
  name: 'smtp.gmail.com',
  host: 'smtp.gmail.com', //SMTP host
  port: 465, //outgoing port
  secure: true, // use false for STARTTLS; true for SSL on port 465
  auth: {
    user: process.env.NODEMAILER_EMAIL,
    pass: process.env.NODEMAILER_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false, //needed for sending via bluehost 
  }
});
  try {
   
    // if (!register.email) {
    //   console.log("Request Error", req.body.register);
    //   return res.status(400).send("Bad Request");}
    
    const mailOptions = {
      from: process.env.NODEMAILER_EMAIL,
      to: 'ebeasley2004@gmail.com',
      subject: 'Stupid stupid stuff',
      text: 'hey'
    };

    // await registrations.insertOne(req.body);
   
    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.error('Error:', error);
      //  res.status(500).send("Failed to send email");
      } else {
        console.log('Email sent:', info.response);
        res.json({success : req.body.emailBody, status : 200, info: info.response});
      }
    });
 
  } catch (error) {
    console.error('Error in /register:', error);
    res.status(500).send("Internal Server Error");
  } 