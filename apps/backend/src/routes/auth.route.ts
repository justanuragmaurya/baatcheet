import prisma from "@baatcheet/db";
import { Router, type Request, type Response } from "express";

export const authRouter: Router = Router();

authRouter.post("/register", async (req: Request, res: Response) => {});
