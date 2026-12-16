import { Router } from "express";
import { tokenValidate } from "../middlewares/tokenValidate";
import { isAdmin } from "../middlewares/isAdmin";
import { productController } from "../controllers/product";
import { cloudUpload } from "../middlewares/cloudUploads";
import { addProductSchema, editProductSchema } from "../validators/product";
import { validate } from "../middlewares/validate";

const router = Router();

router
  .route("/")
  .get(productController.allProducts)
  .post(
    tokenValidate,
    isAdmin,
    cloudUpload.array("images", 5),
    validate(addProductSchema),
    productController.addProduct,
  );

router
  .route("/:id")
  .get(productController.product)
  .put(
    tokenValidate,
    isAdmin,
    cloudUpload.array("images", 5),
    validate(editProductSchema),
    productController.updateProduct,
  )
  .delete(tokenValidate, isAdmin, productController.deleteProduct);

export default router;
