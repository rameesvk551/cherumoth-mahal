const donationService = require('../services/donation.service');

exports.createDonation = async (req, res, next) => {
    try {
        const donation = await donationService.createDonation(req.body);
        res.status(201).json({
            status: 'success',
            data: { donation },
        });
    } catch (err) {
        next(err);
    }
};

exports.getAllDonations = async (req, res, next) => {
    try {
        const donations = await donationService.getAllDonations();
        res.status(200).json({
            status: 'success',
            results: donations.length,
            data: { donations },
        });
    } catch (err) {
        next(err);
    }
};

exports.getDonation = async (req, res, next) => {
    try {
        const donation = await donationService.getDonationById(req.params.id);
        res.status(200).json({
            status: 'success',
            data: { donation },
        });
    } catch (err) {
        next(err);
    }
};

exports.updateDonation = async (req, res, next) => {
    try {
        const donation = await donationService.updateDonation(req.params.id, req.body);
        res.status(200).json({
            status: 'success',
            data: { donation },
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteDonation = async (req, res, next) => {
    try {
        await donationService.deleteDonation(req.params.id);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (err) {
        next(err);
    }
};
