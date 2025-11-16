import Joi from "joi";
import { ok, fail } from "../utils/response.js";
import AuthService from "../services/auth.service.js";

class LoginController {
  constructor() { }
  
  async register(req, res) {
    try {
      const schema = Joi.object({
        username: Joi.string().min(3).required(),
        password: Joi.string().min(4).required(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        return fail(res, error.message, 422);
      }

      const user = await AuthService.registerUser(req.body);
      console.log(user)

      return ok(res, user, "User registered successfully");
    } catch (e) {
      return fail(res, e.message);
    }
  }

  async login(req, res) {
    try {
      const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
      });

      const { error } = schema.validate(req.body);
      console.log(req.body);
      if (error) return fail(res, error.message, 422);

      const out = await AuthService.loginUser(req.body);
      console.log(out);
      return ok(res, out, "User login successfully");
    } catch (e) {
      return fail(res, e.message, 401);
    }
  }

  async identity(req, res) {
    try {
      if (!req.token) {
        const error = new Error('unauthorized request');
        error.status = 401
        throw error;
      }

      const user = await AuthService.identity(req.token.id);
      return ok(res, user, "User details found.");
    } catch (error) {
      return fail(res, "unauthorized request", error.status || 400);
    }
  }
}

export default new LoginController();
