const db = require("../config/db");
const hashPassword = require("../utils/hashPassword");
const comparePassword = require("../utils/comparePassword");
const generateToken = require("../utils/generateToken");

const AuthController = {

  register: async (req, res) => {
    try {
      const { name, email, password, role_id } = req.body;

      const [existing] = await db.execute(
        "SELECT * FROM Users WHERE email = ?",
        [email]
      );

      if (existing.length > 0) {
        return res.status(409).json({
          success: false,
          message: "Email already exists"
        });
      }

      const hashedPassword = await hashPassword(password);

      await db.execute(
        `INSERT INTO Users (name, email, password, role_id)
         VALUES (?, ?, ?, ?)`,
        [name, email, hashedPassword, role_id]
      );

      return res.status(201).json({
        success: true,
        message: "User registered successfully"
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  login: async (req, res) => {
    try {

      const { email, password } = req.body;

      const [users] = await db.execute(
        "SELECT * FROM Users WHERE email = ?",
        [email]
      );

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      const user = users[0];

      const isMatch = await comparePassword(password, user.password);

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials"
        });
      }

      // ✅ UPDATE LAST LOGIN
      await db.execute(
        "UPDATE Users SET last_login = NOW() WHERE id = ?",
        [user.id]
      );

      // ✅ IMPORTANT: deactivate old sessions
      await db.execute(
        "UPDATE sessions SET is_active = 0 WHERE user_id = ?",
        [user.id]
      );

      // ✅ create new session
      await db.execute(
        `INSERT INTO sessions (user_id, login_at, expires_at, is_active)
         VALUES (?, NOW(), DATE_ADD(NOW(), INTERVAL 1 HOUR), 1)`,
        [user.id]
      );

      // ✅ login history
      await db.execute(
        `INSERT INTO LoginHistory (user_id, login_time, ip_address, device_info)
         VALUES (?, NOW(), ?, ?)`,
        [user.id, req.ip, req.headers["user-agent"]]
      );

      const token = generateToken(user);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role_id: user.role_id
        }
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = AuthController;