const db = require("../config/db");

class SessionModel {

  static async create(
    userId,
    token,
    expiry
  ) {

    const sql = `
      INSERT INTO Sessions
      (
        user_id,
        jwt_token,
        expires_at
      )
      VALUES
      (
        ?,
        ?,
        ?
      )
    `;

    const [result] = await db.execute(sql, [
      userId,
      token,
      expiry
    ]);

    return result;
  }

}

module.exports = SessionModel;