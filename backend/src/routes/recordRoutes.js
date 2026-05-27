const express = require("express");
const {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  exportJson,
  exportCsv,
} = require("../controllers/recordController");

const router = express.Router();

router.get("/records/test", (req, res) => {
  res.json({
    message: "Records route is working",
  });
});

router.post("/records", createRecord);
router.get("/records", getAllRecords);
router.get("/records/:id", getRecordById);
router.put("/records/:id", updateRecord);
router.delete("/records/:id", deleteRecord);

router.get("/export/json", exportJson);
router.get("/export/csv", exportCsv);

module.exports = router;