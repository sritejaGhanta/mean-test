import Joi from "joi";
import { ok, fail } from "../utils/response.js";
import { getPager } from "../utils/pagination.js";
import UserService from "../services/user.service.js";

class UserController {
  constructor() { }
  
  async list(req, res) {
    try {
      const { page, pageSize } = getPager(req.query);
      const { rows, total } = await UserService.listUsers({
        page,
        pageSize,
        currentId: req.token.id,
      });
      return ok(res, rows, "ok", { page, pageSize, total });
    } catch (err) {
      console.error(err);
      return fail(res, err.message, 404);
    }
  }

  async get(req, res) {
    try {
      const row = await UserService.getUser(req.params.id);
      if (!row) {
        throw new Error("User details not found.")
      }
      return ok(res, row);
    } catch (err) {
      return fail(res, err.message, 404);
    }
  }

  async create(req, res) {
    try {
      const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
        role: Joi.string().valid("admin", "user").default("user"),
      });
      const { error } = schema.validate(req.body);
      if (error) {
        const err = new Error(error.message)
        err.status = 422;
        throw err;
      };
      const row = await UserService.createUser(req.body);
      return ok(res, row, "User created successfully");
    } catch (err) {
      return fail(res, err.message, err.status || 404);
    }
  }

  async update(req, res) {
    try {
      const schema = Joi.object({
        username: Joi.string().optional(),
        password: Joi.string().optional(),
        role: Joi.string().valid("admin", "user").optional(),
      });
      const { error } = schema.validate(req.body);
      if (error) {
        const err = new Error(error.message)
        err.status = 422;
        throw err;
      };
      const row = await UserService.updateUser(req.params.id, req.body);
      if (!row) {
        throw new Error("User details not found.")
      }
      return ok(res, row, "updated");
    } catch (err) {
      console.error(err);
      return fail(res, err.message, err.status || 404);
    }
  }

  async delete(req, res) {
    try {
      const row = await UserService.removeUser(req.params.id, req.token.id);
      if (!row) {
        throw new Error("User details not found.")
      }
      return ok(res, {}, "deleted");
    } catch (err) {
      console.error(err);
      return fail(res, err.message, 404);
    }
  }
}

export default new UserController();
