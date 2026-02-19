const bcrypt = require("bcryptjs");

module.exports = {
  id: 1,
  name: "Narendra",
  email: "narendra@test.com",
  password: bcrypt.hashSync("123456", 8),
};
