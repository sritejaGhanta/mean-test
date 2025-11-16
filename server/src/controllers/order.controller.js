import Joi from "joi";
import { ok, fail } from "../utils/response.js";
import { getPager } from "../utils/pagination.js";
import OrderService from "../services/order.service.js";

class OrderController {
  constructor() { }
  
  async list(req, res) {
    try {
      const { page, pageSize } = getPager(req.query);
      const { rows, total } = await OrderService.listOrders({
        page,
        pageSize,
        userId: req.token?.role === "user" ? req.token.id : null,
      });
      return ok(res, rows, "Order list found.", { page, pageSize, total });
    } catch (error) {
      return fail(res, error.message, 404);
    }
  }

  async get(req, res) {
    try {
      const id = req.params.id;
      const row = await OrderService.getOrder(id);
      if (!row) {
        return fail(res, "Order details not found", 404);
      }
      return ok(res, row);

    } catch (error) {
      return fail(res, error.message, 404);
    }
  }

  async create(req, res) {
    try {
      const schema = Joi.object({
        productIds: Joi.array().items(Joi.string()).required(),
        totalAmount: Joi.number().positive().required(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        const err = new Error(error.message)
        err.status = 422;
        throw err;
      };

      const row = await OrderService.createOrder({
        userId: req.token.id,
        ...req.body,
      });

      return ok(res, row, "created");
    } catch (error) {
      return fail(res, error.message, error.status || 404);
    }
  }

  async update(req, res) {
    try {
      const row = await OrderService.updateOrder(req.params.id, req.body);
      if (!row) {
        throw new Error("Order Update faild, please try again")
      };

      return ok(res, row, "Order Updated Successfully");
    } catch (error) {
      return fail(res, error.message, 404);
    }
  }

  // TODO
  async delete(req, res) {
    try {
      const row = await OrderService.removeOrder(req.params.id);

      if (!row) {
        throw new Error("Order Details not found")
      }

      return ok(res, {}, "Order deleted successfully");
    } catch (error) {
      return fail(res, error.message, 404);
    }
  }
}

export default new OrderController();
