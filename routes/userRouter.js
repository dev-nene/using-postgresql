const { Router } = require("express");
const userController = require("../controllers/userController");

const userRouter = Router();

userRouter.get("/", userController.getUsers);

userRouter.get("/new", userController.getNew);
userRouter.post("/new", userController.postNew);

module.exports = userRouter;
