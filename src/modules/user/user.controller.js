// const user = require("../../data/users.mock");

// exports.profile = (req, res) => {
//   res.json({
//     id: user.id,
//     name: user.name,
//     email: user.email,
//     role:user.role
//   });
// };

//const User = require("../auth/auth.model");

// exports.profile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     res.json({
//       success: true,
//       id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// PROFILE
const User = require("../auth/auth.model");
exports.profile = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found in database",
      });
    }

    res.json({
      success: true,
      user,
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
  const { id,name, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {id,name, email },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteProfile= async(req,res)=>{
  try{
    //const userId = req.user.id;
     //const userId = req.params.id || req.query.id || req.user.id;
    const userId = req.query.id;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }
    const user=await User.findByIdAndDelete(userId);
    if(!user)
     return res.status(404).json({success:false,
    message:"User not found"} );
    res.status(200).json({
      success:true,
      message:"Account deleted successfully"
    });
  }catch(error){
    console.log(error);
    res.status(500).json({
      success:false,
      message:error.message
    });
  }
};

