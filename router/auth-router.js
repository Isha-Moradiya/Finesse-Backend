const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth-controller");

const validate = require("../middlewares/validate-middleware");
const { registerSchema, loginSchema } = require("../validators/auth-validator");
const authMiddleware = require("../middlewares/auth-middleware");

//* home path
router.route("/").get(authController.home);

//* register path
router
  .route("/register")
  .post(validate(registerSchema), authController.register);

//* login path
router.route("/login").post(validate(loginSchema), authController.login);

//* user path
router.route("/user").get(authMiddleware, authController.user);

module.exports = router;
