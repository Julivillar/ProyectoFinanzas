import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { generateToken } from "../utils/jwt";
import { AuthRequest } from "../middlewares/auth.middleware";
import { User } from "../models/User.model";

export async function register(req: Request, res: Response) {
  try {
    const user = await registerUser(req.body);
    const token = generateToken({ id: user._id });

    return res.status(201).json({ user, token });
  } catch (err: any) {
    return res.status(400).json({ message: err.message });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const user = await loginUser(email, password);
    const token = generateToken({ id: user._id });

    return res.status(200).json({ user, token });
  } catch (err: any) {
    return res.status(401).json({ message: err.message });
  }
}

export async function me(req: AuthRequest, res: Response) {
  const user = await User.findById(req.userId).select("-password");
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  return res.json({ user });
}