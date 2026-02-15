const { Router } = require("express");
const router = Router();

const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");
const menuControllers = require("../controllers/menu-controller");
const formidable = require("express-formidable");

router
  .route("/create-item")
  .post(
    authMiddleware,
    adminMiddleware,
    formidable(),
    menuControllers.createMenuItem
  );

router
  .route("/update-item/:pid")
  .put(
    authMiddleware,
    adminMiddleware,
    formidable(),
    menuControllers.updateMenuItem
  );

router.route("/get-item").get(menuControllers.getMenuItem);

router.route("/get-item/:slug").get(menuControllers.getSingleMenuItem);

router.route("/item-image/:pid").get(menuControllers.getMenuImage);

router.route("/delete-item/:pid").delete(menuControllers.deleteMenuItem);

module.exports = router;
