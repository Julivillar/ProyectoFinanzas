import { User } from "../models/User.model";
import { hashPassword, comparePasswords } from "../utils/hash";

export async function registerUser(data: {
    name: string;
    email: string;
    password: string;
}) {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
        throw new Error("El usuario ya existe");
    }

    const hashedPassword = await hashPassword(data.password);

    const user = new User({
        name: data.name,
        email: data.email,
        password: hashedPassword,
    });

    await user.save();

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
    };
}


export async function loginUser(email: string, password: string) {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Credenciales inválidas");
    }

    const isValid = await comparePasswords(password, user.password);
    if (!isValid) {
        throw new Error("Credenciales inválidas");
    }

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
    };
}