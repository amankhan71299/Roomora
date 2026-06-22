const express = require('express');
const router = express.Router({ mergeParams: true });
const { getHotelComments, createComment, deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getHotelComments)
  .post(protect, createComment);

router.route('/:id')
  .delete(protect, deleteComment);

module.exports = router;
