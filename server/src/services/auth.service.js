import { knex } from "../config/knex.js";
import jwt from "jsonwebtoken";
import { hashPassword, comparePassword } from "../utils/crypto.js";

class AuthService {
  async registerUser({ username, password, role = "user" }) {
    const [user] = await knex("users").where({ username });
    if (user) {
      throw new Error("Username taken");
    }

    const hash = await hashPassword(password);
    const [id] = await knex("users")
      .insert({
        username,
        password:
          hash,
        role
      });
    return { id, username, role };
  }

  async loginUser({ username, password }) {
    const [user] = await knex("users").where({ username });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const ok = await comparePassword(password, user.password);
    if (!ok) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" },
    );

    return {
      token,
      id: user.id,
      username: user.username,
      role: user.role
    };
  }

  async identity(userId) {
    const [user] = await knex("users")
      .select("id", "username", "role")
      .where({
        id: userId
      });

     if (!user) {
      throw new Error("User not found.");
    }
    return { user: user };
  }
}

export default new AuthService();
