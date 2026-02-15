const { Router } = require("express");
const router = Router();

const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");
const categoryControllers = require("../controllers/category-controller");

//* Category routes
router
  .route("/create-category")
  .post(authMiddleware, adminMiddleware, categoryControllers.createCategory);

router
  .route("/update-category/:id")
  .put(authMiddleware, adminMiddleware, categoryControllers.updateCategory);

router.route("/get-category").get(categoryControllers.getCategory);

router.route("/get-category/:slug").get(categoryControllers.getSingleCategory);

router
  .route("/delete-category/:id")
  .delete(authMiddleware, adminMiddleware, categoryControllers.deleteCategory);

module.exports = router;
