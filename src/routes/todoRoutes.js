import express from "express";
import prisma from "../db.js";
import { useId } from "react";


const router = express.Router();

router.get("/", async(req, res) => {
   const todos = await prisma.todo.findMany({where:{userId: req.userId}});
   res.json(todos);
})

router.post("/", async (req, res) => {
    const { task } = req.body;
    const result = await prisma.todo.create({data:{task, userId: req.userId}});

    res.json(result);
});



router.put("/:id", async (req, res) => {
  const { completed } = req.body;
 const {id} = req.params;

const updateTodo = await prisma.todo.update({
    where:{
      id: parseInt(id),
      userId : req.userId
    },
    data:{completed:!!completed}
})

res.json(updateTodo) 


})
// console.log(page)


router.delete("/:id", async (req, res) => {
   const {id} = req.params;
   const userId = req.body
   const deleteTodo = await prisma.todo.delete({
     where: {
       id: parseInt(id),
       userId: req.userId
     }
   })



 
})

export default router


