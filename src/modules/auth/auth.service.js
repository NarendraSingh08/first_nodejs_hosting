// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// const jwtConfig = require("../../config/jwt");
// const user = require("../../data/users.mock");

// exports.login = (email, password) => {
//   if (email !== user.email) return null;

//   const isValid = bcrypt.compareSync(password, user.password);
//   if (!isValid) return null;

//   return jwt.sign(
//     { id: user.id, email: user.email },
//     jwtConfig.secret,
//     { expiresIn: jwtConfig.expiresIn }
//   );
// };

const User = require("./auth.model");
const jwt = require("jsonwebtoken");

exports.register = async (name, email, password,role) => {
  // Check existing user
  const existingUser = await User.findOne({ email });

  if (existingUser) return null;

  // Create user (password auto-hashed in model pre-save hook)
  const user = await User.create({
    name:name,
    email:email,
    password:password,
    role:role
  });
      console.log("user "+ user);

  // Generate token
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

exports.login = async (email, password) => {
   console.log("check email"+email +"password="+password);
  // ⚠️ Must select password because select:false in schema
  const user = await User.findOne({ email }).select("+password");
   console.log("check user"+user);

  if (!user) return null;

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return null;

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};
