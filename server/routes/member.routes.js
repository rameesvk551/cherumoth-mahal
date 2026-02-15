const express = require('express');
const memberController = require('../controllers/member.controller');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// Protect all routes
router.use(authMiddleware.protect);

router
    .route('/')
    .get(memberController.getAllMembers)
    .post(authMiddleware.restrictTo('ADMIN'), memberController.createMember);

router
    .route('/:id')
    .get(memberController.getMember)
    .patch(authMiddleware.restrictTo('ADMIN'), memberController.updateMember)
    .delete(authMiddleware.restrictTo('ADMIN'), memberController.deleteMember);

module.exports = router;
