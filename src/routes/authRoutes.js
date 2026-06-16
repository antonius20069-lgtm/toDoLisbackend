import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../db.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { userName, password } = req.body;

  // 1. تشفير كلمة المرور
  const hashedPassword = bcrypt.hashSync(password, 10);

  try {
const user = await prisma.user.create({
  data:{
 userName,
  password: hashedPassword,
  }
})

    // 
    const defaultTodos = "helloo";
  await prisma.todo.create({
    data:{
    task: defaultTodos,
    userId: user.id
    }
   
  })
    // JWT Token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // token
    res.json({ token });

  } catch (error) {
    console.error( error); 
    res.sendStatus(503);
  }
});

router.post("/login", async (req, res) => {
      const { userName, password } = req.body;

      try{
const user =  await prisma.user.findUnique({
  where: {
    userName: userName,

  },
})
if (!user) {
  return  res.sendStatus(401).send("User not found");
}

const isPasswordValid = bcrypt.compareSync(password, user.password);

if (!isPasswordValid) {
  return res.sendStatus(401).send("Invalid password");
}

// JWT Token
const token = jwt.sign(
  { id: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

// token
res.json({ token });







      }



      catch (error){
    console.error(error.message); 
    res.sendStatus(503);
      }

});

export default router;