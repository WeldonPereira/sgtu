const express = require("express");
const router = express.Router();
const {
  createRequest,
  getMyRequest,
} = require("../controllers/requestController");
const { authMiddleware } = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const uploadFields = upload.fields([
  { name: "enrollmentProof", maxCount: 1 },
  { name: "identityDocument", maxCount: 1 },
  { name: "voterTitle", maxCount: 1 },
  { name: "photo", maxCount: 1 },
]);

router.post("/", authMiddleware, uploadFields, createRequest);
router.get("/my", authMiddleware, getMyRequest);

module.exports = router;
