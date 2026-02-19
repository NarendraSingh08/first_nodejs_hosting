// const router = require("express").Router();
// const auth = require("../../middleware/auth.middleware");
// const userController = require("./user.controller");
// router.get("/profile", auth, userController.profile);
// module.exports = router;
const express = require("express");
const router = express.Router();
const userController = require("./user.controller"); 
const authMiddleware = require("../../middleware/auth.middleware");
//const { updateProfile } = require("./user.controller");

router.get("/profile", authMiddleware, userController.profile);
router.put("/profile", authMiddleware, userController.updateProfile);
router.delete("/profile", authMiddleware, userController.deleteProfile);

module.exports = router;


