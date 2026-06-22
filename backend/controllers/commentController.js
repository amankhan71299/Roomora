const Comment = require('../models/Comment');

const getHotelComments = async (req, res) => {
  try {
    const comments = await Comment.find({ hotel: req.params.hotelId }).populate('user', 'name');
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createComment = async (req, res) => {
  try {
    const { text } = req.body;
    const comment = await Comment.create({
      user: req.user._id,
      hotel: req.params.hotelId,
      text
    });
    const populated = await comment.populate('user', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await comment.deleteOne();
    res.json({ message: 'Comment removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getHotelComments, createComment, deleteComment };
