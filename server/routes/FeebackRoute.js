const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/Feedback');
const { toggleVisibilityByUserId, toggleSingleFeedbackByUserId } = require('../controllers/Feedback');
// const { toggleVisibilityByUserId,toggleSingleFeedbackByUserId,deleteFeedbacksByUserId,getFeedbacksByUserId ,updateFeedbackByUserId} = require('../controllers/Feedback');



router.put('/user/:userId/visibility', toggleVisibilityByUserId);

// Routes
router.get('/data', feedbackController.getAllFeedbacks);
router.get('/:id', feedbackController.getFeedbackById);
router.post('/', feedbackController.createFeedback);
router.put('/:id', feedbackController.updateFeedback);
router.delete('/:id', feedbackController.deleteFeedback);

// Visibility routes
// router.put('/:id/visibility', feedbackController.toggleFeedbackVisibility);
// router.put('/disablefeed', toggleSingleFeedbackByUserId);
// router.delete('/user/:userId', deleteFeedbacksByUserId);
// router.put('/user/:userId', updateFeedbackByUserI);
// router.get('/user/:userId', getFeedbacksByUserId);

// feedbackRoutes.js
router.put('/:id/visibility', feedbackController.toggleFeedbackVisibility);
router.put('/user/:userId/visibility', toggleVisibilityByUserId);
router.put('/disablefeed', toggleSingleFeedbackByUserId);



module.exports = router;



