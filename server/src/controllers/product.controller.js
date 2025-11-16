import Joi from "joi";
import { ok, fail } from "../utils/response.js";
import { getPager } from "../utils/pagination.js";
import ProductService from "../services/product.service.js";
import { imageUrl } from "../utils/url.js";

class ProductController {
  constructor() { }
  
  async list(req, res) {
    try {
      const { page, pageSize } = getPager(req.query);
      const { rows, total } = await ProductService.listProducts({
        page,
        pageSize,
        search: req.query.search,
      });

      rows.map(row => {
        const fileUrl = imageUrl("products", row.image);
        if (fileUrl) {
          row.imageName = row.image;
          row.image = imageUrl("products", row.image);
        } else {
          row.image = imageUrl("products", "default.png");
        }
      });
      return ok(res, rows, "ok", { page, pageSize, total });
    } catch (err) {
      return fail(res, err.message, 404);
    }
  }

  async get(req, res) {
    try {
      const doc = await ProductService.getProduct(req.params.id);
      if (!doc) {
        throw new Error("Product details not found.")
      }

      doc.imageName = doc.image;
      doc.image = imageUrl("products", doc.image);
      return ok(res, doc);
    } catch (err) {
      return fail(res, err.message, 404);
    }
  }

  async create(req, res) {
    try {
      const schema = Joi.object({
        name: Joi.string().required(),
        price: Joi.number().positive().required(),
        description: Joi.string().optional(),
        category: Joi.string().optional(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        const err = new Error(error.message)
        err.status = 422;
        throw err;
      };

      req.body.image = req.file?.filename;
      const doc = await ProductService.createProduct(req.body);
      return ok(res, doc, "Product created successfully");
    } catch (err) {
      return fail(res, err.message, err.status || 404);
    }
  }

  async update(req, res) {
    try {
      const schema = Joi.object({
        name: Joi.string(),
        price: Joi.number().positive(),
        description: Joi.string().allow("", null),
        category: Joi.string(),
      });

      const { error } = schema.validate(req.body);
      if (error) {
        const err = new Error(error.message)
        err.status = 422;
        throw err;
      };

      req.body.image = req.file?.filename;
      const doc = await ProductService.updateProduct(req.params.id, req.body);

      if (!doc) {
        throw new Error("Products update faild, please try again.")
      }

      return ok(res, doc, "Products updated successfylly.");
    } catch (err) {
      return fail(res, err.message, 404);
    }
  }

  async delete(req, res) {
    try {
      const doc = await ProductService.removeProduct(req.params.id);

      if (!doc) {
        throw new Error("Product not found.")
      }

      return ok(res, {}, "deleted");
    } catch (err) {
      return fail(res, err.message, 404);
    }
  }
}

// class ProductController {
//   async list(req, res) {
//     const { page, pageSize } = getPager(req.query);
//     const { rows, total } = await ProductService.listProducts({
//       page,
//       pageSize,
//       search: req.query.search,
//     });

//     rows.map(row => {
//       const fileUrl = imageUrl("products", row.image)
//       if (fileUrl) {
//         row.imageName = row.image;
//         row.image = imageUrl("products", row.image);
//       } else {
//         row.image = imageUrl("products", "default.png");
//       }
//     })
//     return ok(res, rows, "ok", { page, pageSize, total });
//   }

//   async get(req, res) {
//     const doc = await ProductService.getProduct(req.params.id);
//     doc.imageName = doc.image;
//     doc.image = imageUrl("products", doc.image);

//     if (!doc) return fail(res, "not found", 404);
//     return ok(res, doc);
//   }

//   async create(req, res) {
//     if (!req.token) return fail(res, "unauthorized", 401);

//     const schema = Joi.object({
//       name: Joi.string().required(),
//       price: Joi.number().positive().required(),
//       description: Joi.string().optional(),
//       category: Joi.string().optional(),
//     });

//     const { error } = schema.validate(req.body);
//     if (error) {
//       return fail(res, error.message, 422);
//     }
//     req.body.image = req.file?.filename;

//     const doc = await ProductService.createProduct(req.body);
//     return ok(res, doc, "created");
//   }

//   async update(req, res) {
//     if (!req.token) return fail(res, "unauthorized", 401);
//     const schema = Joi.object({
//       name: Joi.string(),
//       price: Joi.number().positive(),
//       description: Joi.string().allow("", null),
//       category: Joi.string(),
//     });
//     const { error } = schema.validate(req.body);
//     if (error) {
//       return fail(res, error.message, 422);
//     }
//     req.body.image = req.file?.filename;
//     const doc = await ProductService.updateProduct(req.params.id, req.body);
//     if (!doc) return fail(res, "not found", 404);
//     return ok(res, doc, "updated");
//   }
//   async delete(req, res) {
//     if (!req.token) return fail(res, "unauthorized", 401);
//     const doc = await ProductService.removeProduct(req.params.id);
//     if (!doc) return fail(res, "not found", 404);
//     return ok(res, {}, "deleted");
//   }
// }

export default new ProductController();
