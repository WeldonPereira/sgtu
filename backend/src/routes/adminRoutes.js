const express = require("express");
const router = express.Router();
const {
  getDashboardStats,
  getAllRequests,
  getRequestById,
  approveRequest,
  rejectRequest,
  getAllUsers,
} = require("../controllers/adminController");
const { adminMiddleware } = require("../middleware/authMiddleware");

router.use(adminMiddleware);

router.get("/stats", getDashboardStats);
router.get("/requests", getAllRequests);
router.get("/requests/:id", getRequestById);
router.patch("/requests/:id/approve", approveRequest);
router.patch("/requests/:id/reject", rejectRequest);
router.get("/users", getAllUsers);

module.exports = router;
