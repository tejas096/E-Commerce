import { Router } from "express";
import { tokenValidate } from "../middlewares/tokenValidate";
import { wishlistController } from "../controllers/wishlist";

const router = Router();

router.use(tokenValidate);

router
  .route("/")
  .get(wishlistController.getWishlist)
  .post(wishlistController.addItem)
  .delete(wishlistController.clearWishlist);

router.route("/:productId").delete(wishlistController.removeItem);

export default router;
