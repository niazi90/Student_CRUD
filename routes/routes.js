const express = require("express");
const {
  getstudents,
  getstudentbyid,
  createstudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/student_controller");
const router = express.Router();
router.get("/", getstudents);
router.get("/:id", getstudentbyid);
router.post("/", createstudent);
router.patch("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
