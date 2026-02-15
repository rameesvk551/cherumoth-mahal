const express = require('express');
const donationController = require('../controllers/donation.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authMiddleware.protect);

router
    .route('/')
    .get(donationController.getAllDonations)
    .post(donationController.createDonation);

router
    .route('/:id')
    .get(donationController.getDonation)
    .patch(donationController.updateDonation)
    .delete(authMiddleware.restrictTo('ADMIN'), donationController.deleteDonation);

module.exports = router;
