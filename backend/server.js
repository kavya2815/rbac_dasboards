require("dotenv").config();

const app = require("./app");

// IMPORTANT: this triggers DB connection file
require("./config/db");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on Port ${PORT}`);
});