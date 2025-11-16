import { knex } from "../config/knex.js";
import { hashPassword } from "../utils/crypto.js";

class UserService {
  async listUsers({ page, pageSize, currentId }) {
    let list = knex("users").select("id", "username", "role", "created_at");
    list.whereNot("id", currentId);
    const rows = await list.offset((page - 1) * pageSize).limit(pageSize);
    // get count
    const [{ cnt }] = await list.clone().clearSelect().count({ cnt: "id" });

    return { rows, total: cnt };
  }

  getUser(id) {
    return knex("users")
      .select("id", "username", "role", "created_at")
      .where({ id })
      .first();
  }

  async createUser({ username, password, role }) {
    const hash = await hashPassword(password);
    const [id] = await knex("users").insert({
      username,
      password: hash,
      role,
      created_at: knex.raw("NOW()"),
    });
    return this.getUser(id);
  }

  async updateUser(id, doc) {
    if (doc.password) doc.password = await hashPassword(doc.password);

    await knex("users")
      .where({ id })
      .update({
        ...doc,
        updated_at: knex.raw("NOW()"),
      });

    return this.getUser(id);
  }

  async removeUser(id, currentId) {
    if (id == currentId) return null;

    const row = await this.getUser(id);

    if (!row) return null;

    await knex("users").where({ id }).delete();
    return row;
  }
}

export default new UserService();
