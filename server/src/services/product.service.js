import Product from "../models/Product.js";

class ProductService {
  async listProducts({ page, pageSize, search }) {
    const list = Product.find();
    if (search) list.where({ name: new RegExp(search, "i") });
    const total = await Product.countDocuments(list.getFilter());
    const rows = await list
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);
    return { rows, total };
  }

  getProduct(id) {
    return Product.findById(id);
  }

  createProduct(doc) {
    return Product.create(doc);
  }

  updateProduct(id, doc) {
    return Product.findByIdAndUpdate(id, doc, { new: true });
  }

  removeProduct(id) {
    return Product.findByIdAndDelete(id);
  }
}

export default new ProductService();
