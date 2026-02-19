// const authService = require("./auth.service");
// exports.login = (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({ message: "Email & password required" });
//   }

//   const token = authService.login(email, password);

//   if (!token) {
//     return res.status(401).json({ message: "Invalid credentials" });
//   }

//   res.json({
//     message: "Login successful",
//     token,
//   });
// };

const authService = require("./auth.service");
exports.register = async (req, res) => {
  try {
    const { name, email, password,role} = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const result = await authService.register(name, email, password,role);

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token: result.token,
      user: result.user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
     console.log("controller login="+email);

    const result = await authService.login(email, password);
     console.log("controller login="+result);
    if (!result) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    res.json({
      success: true,
      token: result.token,
      user: result.user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




