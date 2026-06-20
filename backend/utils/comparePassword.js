const bcrypt = require("bcryptjs");

const comparePassword = async (plainPassword, hashedPassword) => {
  try {
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    console.log("Password compare error:", error);
    return false;
  }
};

module.exports = comparePassword;