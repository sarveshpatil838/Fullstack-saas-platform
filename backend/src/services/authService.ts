import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export class AuthService {
  async login(email: string, password: string) {
    // In production: look up user in DB and verify password
    const user = { id: "1", email, name: "Sarvesh Patil", role: "ADMIN" };
    const token = jwt.sign(user, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
    return { token, user };
  }

  verifyToken(token: string) {
    return jwt.verify(token, process.env.JWT_SECRET || "secret");
  }
}
