import { Router } from "express";
import { UserController } from "./controllers/UserController";
import { authMiddleware } from "./middlewares/AuthMiddleware";

const routes = Router();
const userController = new UserController();

//Rotas do usuário
routes.post('/register', userController.register.bind(userController))
routes.post('/login', userController.login.bind(userController))
routes.get("/profile", authMiddleware, userController.getprofile.bind(userController));

export default routes;