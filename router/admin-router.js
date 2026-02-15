const { Router } = require("express");
const router = Router();

const adminControllers = require("../controllers/admin-controller");
const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");

//* User routes
router
  .route("/users")
  .get(authMiddleware, adminMiddleware, adminControllers.getAllUsers);

router
  .route("/users/delete/:id")
  .delete(authMiddleware, adminMiddleware, adminControllers.deleteUserByID);

router
  .route("/users/:id")
  .get(authMiddleware, adminMiddleware, adminControllers.getUserByID);

router
  .route("/users/update/:id")
  .patch(authMiddleware, adminMiddleware, adminControllers.updateUserByID);

//* Contact routes
router
  .route("/contacts")
  .get(authMiddleware, adminMiddleware, adminControllers.getAllContacts);

router
  .route("/contacts/delete/:id")
  .delete(authMiddleware, adminMiddleware, adminControllers.deleteContactByID);

module.exports = router;

//* Review routes
