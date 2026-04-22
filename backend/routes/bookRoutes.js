const express = require('express');
const {
  addBook,
  getBooks,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

const router = express.Router();

router.post('/add',addBook);
router.get('/get',getBooks);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

module.exports = router;
