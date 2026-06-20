const db = require("../config/db");

const UserController = {

  // PROFILE API (PDF REQUIRED)
  getProfile: async (req, res) => {
    try {
      const userId = req.user.id;

      const [users] = await db.execute(
        `SELECT id, name, email, role_id, account_status, last_login
         FROM Users WHERE id = ?`,
        [userId]
      );

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      return res.json({
        success: true,
        data: users[0]
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // ADMIN ONLY - ALL USERS
  getAllUsers: async (req, res) => {
    try {
      const [users] = await db.execute(
        `SELECT id, name, email, role_id, account_status, last_login
         FROM Users`
      );

      return res.json({
        success: true,
        data: users
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

};

module.exports = UserController;