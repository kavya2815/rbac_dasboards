const db = require("../config/db");

class LoginHistoryModel {

  static async create(userId, ip, device) {

    const sql = `
      INSERT INTO LoginHistory
      (
        user_id,
        ip_address,
        device_info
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
      ip,
      device
    ]);

    return result;
  }

}

module.exports = LoginHistoryModel;