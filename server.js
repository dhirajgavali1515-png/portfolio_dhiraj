const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB");

const Contact = mongoose.model("Contact", {
  name: String,
  email: String,
  message: String
});

app.post("/contact", async (req, res) => {

  const newMessage = new Contact(req.body);
  await newMessage.save();

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourgmail@gmail.com",
      pass: "yourapppassword"
    }
  });

  await transporter.sendMail({
    from: req.body.email,
    to: "yourgmail@gmail.com",
    subject: "New Portfolio Message",
    text: req.body.message
  });

  res.send("Message Sent");
});

app.listen(5000, () => console.log("Server Running on port 5000"));
