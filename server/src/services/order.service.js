import { knex } from "../config/knex.js";

class OrderService {
  async listOrders({ page, pageSize, userId }) {
    let orderList = knex("orders").select();

    if (userId) orderList.where({ user_id: userId });

    const rows = await orderList.offset((page - 1) * pageSize).limit(pageSize);

    // get count
    const [{ cnt }] = await orderList
    .clone()
    .clearSelect()
    .count({ cnt: "id" });
    return { rows, total: cnt };
  }

  getOrder(id) {
    return knex("orders").where({ id }).first();
  }

  async createOrder({ userId, productIds, totalAmount }) {
    const [id] = await knex("orders").insert({
      user_id: userId,
      product_ids: JSON.stringify(productIds),
      total_amount: totalAmount,
      created_at: knex.raw('NOW()'),
    });

    return this.getOrder(id);
  }

  async updateOrder(id, doc) {
    await knex("orders")
      .where({ id })
      .update({
        ...doc,
        updated_at: knex.raw('NOW()'),
      });
    return this.getOrder(id);
  }

  async removeOrder(id) {
    const row = await this.getOrder(id);
    if (!row) return null;
    await knex("orders").where({ id }).delete();
    return row;
  }
}

export default new OrderService();
