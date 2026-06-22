const express = require('express');
const router = express.Router({ mergeParams: true });
const { getHotelReviews, createReview, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getHotelReviews)
  .post(protect, createReview);

router.route('/:id')
  .delete(protect, deleteReview);

module.exports = router;
