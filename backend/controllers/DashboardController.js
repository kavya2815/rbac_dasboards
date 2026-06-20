const db = require("../config/db");

/* =========================
   ADMIN DASHBOARD
========================= */
exports.getAdminDashboard = async (req, res) => {
  try {
    const [[totalUsers]] = await db.query(
      "SELECT COUNT(*) AS total FROM users"
    );

    const [[activeUsers]] = await db.query(
      "SELECT COUNT(*) AS total FROM users WHERE account_status='Active'"
    );

    const [[totalLogins]] = await db.query(
      "SELECT COUNT(*) AS total FROM loginhistory"
    );

    const [[totalRoles]] = await db.query(
      "SELECT COUNT(*) AS total FROM roles"
    );

    const [usersByRole] = await db.query(`
      SELECT r.role_name, COUNT(u.id) AS total
      FROM roles r
      LEFT JOIN users u ON u.role_id = r.id
      GROUP BY r.id
    `);

    const [recentLogins] = await db.query(`
      SELECT u.name, u.email, l.login_time
      FROM loginhistory l
      JOIN users u ON u.id = l.user_id
      ORDER BY l.login_time DESC
      LIMIT 5
    `);

    return res.json({
      success: true,
      data: {
        totalUsers: totalUsers.total,
        activeUsers: activeUsers.total,
        totalLogins: totalLogins.total,
        totalRoles: totalRoles.total,
        usersByRole,
        recentLogins
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


/* =========================
   MANAGER DASHBOARD
========================= */
exports.getManagerDashboard = async (req, res) => {
  try {
    const [[totalUsers]] = await db.query(
      "SELECT COUNT(*) AS total FROM users"
    );

    const [roleSummary] = await db.query(`
      SELECT r.role_name, COUNT(u.id) AS total
      FROM roles r
      LEFT JOIN users u ON u.role_id = r.id
      GROUP BY r.id
    `);

    const [userList] = await db.query(`
      SELECT u.name, u.email, r.role_name, u.account_status
      FROM users u
      JOIN roles r ON u.role_id = r.id
    `);

    return res.json({
      success: true,
      data: {
        totalUsers: totalUsers.total,
        roleSummary,
        userList
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


/* =========================
   INSTRUCTOR DASHBOARD
========================= */
exports.getInstructorDashboard = async (req, res) => {
  try {
    const [[activeSessions]] = await db.query(`
      SELECT COUNT(*) AS total FROM sessions WHERE is_active = 1
    `);

    const [sessionList] = await db.query(`
      SELECT u.name, u.email, s.login_at, s.expires_at, s.is_active
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      ORDER BY s.login_at DESC
    `);

    const [loginHistory] = await db.query(`
      SELECT u.name, l.login_time, l.logout_time, l.ip_address, l.device_info
      FROM loginhistory l
      JOIN users u ON u.id = l.user_id
      ORDER BY l.login_time DESC
      LIMIT 10
    `);

    return res.json({
      success: true,
      data: {
        activeSessions: activeSessions.total,
        sessionList,
        loginHistory
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};


/* =========================
   STUDENT DASHBOARD (FIXED RBAC CORE)
========================= */
exports.getStudentDashboard = async (req, res) => {
  try {

    // 🔥 CRITICAL FIX: always use logged-in user
    const userId = req.user.id;

    const [[profile]] = await db.query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        u.account_status,
        u.last_login,
        r.role_name
      FROM users u
      JOIN roles r ON u.role_id = r.id
      WHERE u.id = ?
    `, [userId]);

    const [[session]] = await db.query(`
      SELECT is_active
      FROM sessions
      WHERE user_id = ?
      ORDER BY login_at DESC
      LIMIT 1
    `, [userId]);

    return res.json({
      success: true,
      data: {
        profile,
        session
      }
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};