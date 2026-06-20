const db = require("../config/db");

class UserModel {

  static async create(user) {

    const sql = `
      INSERT INTO Users
      (
        name,
        email,
        password,
        role_id
      )
      VALUES
      (
        ?,
        ?,
        ?,
        ?
      )
    `;

    const [result] = await db.execute(sql, [
      user.name,
      user.email,
      user.password,
      user.role_id
    ]);

    return result;
  }

  static async findByEmail(email) {

    const sql = `
      SELECT *
      FROM Users
      WHERE email = ?
    `;

    const [rows] = await db.execute(sql, [email]);

    return rows;
  }

  static async findById(id) {

    const sql = `
      SELECT
      Users.id,
      Users.name,
      Users.email,
      Users.account_status,
      Users.last_login,
      Roles.role_name
      FROM Users
      JOIN Roles
      ON Users.role_id = Roles.id
      WHERE Users.id = ?
    `;

    const [rows] = await db.execute(sql, [id]);

    return rows;
  }

}

module.exports = UserModel;