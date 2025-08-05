import { Request, Response } from "express";
import { UserCreationValidation, UserLoginValidation } from "../validations/UserCreationValidation"
import * as yup from 'yup'
import { userRepository } from "../repositories/UserRepository"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";

export class UserController {

    //Criação do usuário
    async register(req: Request, res: Response) {
        try{
            await UserCreationValidation.validate(req.body, { abortEarly:false})
            const { name, email, password } = req.body;

            //Verifica se o Email ja Existe antes de criar
            const userExists = await userRepository.findOne({where: {email}});
            if(userExists) {
                return res.status(400).json({message: "Email already exists"})
            }
            else{
                //Criptografa a senha com bcrypt
                const passwordHash = await bcrypt.hash(password, 10);

                const newUser = userRepository.create({
                    name,
                    email,
                    password: passwordHash,
                    roles: "USER"
                })

                await userRepository.save(newUser);
                return res.status(201).json({message: "User Created Sucessfuly"})
            }
        }catch (erro) {
            if(erro instanceof yup.ValidationError) {
                return res.status(400).json({message: "Validation Failed", errors: erro.errors})
            }
        }
    }

    async login(req: Request, res: Response){
        try{
            await UserLoginValidation.validate(req.body, { abortEarly: false})
            const { email, password } = req.body;

            const user = await userRepository.findOne({where: {email}})

            //Verifica se Existe o usuário através do Email
            if(user) {
                const passwordMatch = await bcrypt.compare(password, user.password);
                if(passwordMatch) {
                    const token = jwt.sign({
                        id: user.id,
                        roles: user.roles
                    },
                        process.env.JWT_SECRET ?? '',
                        {
                            expiresIn: '8h',
                        }
                    )
                    return res.status(200).json({
                        message: "Login Successful",
                        user: {
                            name: user.name,
                            roles: user.roles,
                        },
                        token: token
                    })
                }
                else{
                    return res.status(400).json({message: "Invalid Password"})
                }
            }
            else{
                return res.status(400).json({message: "User Not Found"})
            }

        }catch (erro) {
            if (erro instanceof yup.ValidationError) {
                return res.status(400).json({message: "Validation Failed", errors: erro.errors})
            }
        }
    }

    async getprofile(req: Request, res: Response) {
        try{
            const userId = req.user.id;
            const user = await userRepository.findOne(
                {where: {id: userId}},
            )
            if(user) {
                return res.status(200).json({
                    message: "User profile",
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                    }
                })
            }else{
                return res.status(404).json({message: "User Not Found"})
            }
        }catch(error){
            const errorMessage = (error instanceof Error) ? error.message : String(error);
            return res.status(500).json({message: "Internal Server Error", error: errorMessage})
        }
    }

}