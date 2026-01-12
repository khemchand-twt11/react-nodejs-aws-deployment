const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const controller = require("../controllers/book.controller");

router.use(auth);

router.post("/", controller.createBook);
router.get("/", controller.getBooks);
router.put("/:id", controller.updateBook);
router.delete("/:id", controller.deleteBook);

module.exports = router;
