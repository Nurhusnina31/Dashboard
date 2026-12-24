import { Router } from "express";
import { addUser, editUser, listUsers } from "../controllers/user.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";

const router = Router();
router.get("/", authenticate, authorize(["admin"]), listUsers);

router.post("/", authenticate, authorize(["admin"]), addUser);
router.patch("/:id", authenticate, authorize(["admin"]), editUser);

export default router;
