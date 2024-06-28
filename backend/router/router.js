var express = require("express");
const userController = require("../controllers/user-controller");
const { body } = require("express-validator");
const authMiddleware = require("../middleware/auth-middleware");

const router = express.Router();

router.post(
  "/registration",
  body("email").isEmail(),
  body("password").isLength({ max: 32, min: 4 }),
  userController.register
);
router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.get("/activate/:link", userController.activate);
router.get("/refresh", userController.refresh);
router.get("/user", authMiddleware, userController.getUsers);

module.exports = router;
