const express = require("express");
const {
    authMiddleware,
    authorizeRoles
} = require("../middleware/authMiddleware");


const router = express.Router();

const {
    registerUser,
    loginUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    getProfile
} = require("../controllers/userController");

router.get("/profile/me", authMiddleware, getProfile);

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/getAllUsers", authMiddleware, getAllUsers);

router.get("/:id", authMiddleware, getUserById);

router.put("/:id", authMiddleware, updateUser);

router.delete("/deleteUser/:id", authMiddleware, authorizeRoles("Admin"), deleteUser);

module.exports = router;