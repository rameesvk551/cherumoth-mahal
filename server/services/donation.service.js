const donationRepository = require('../repositories/donation.repository');
const AppError = require('../utils/appError');

class DonationService {
    async createDonation(data) {
        return await donationRepository.create(data);
    }

    async getAllDonations() {
        return await donationRepository.findAll();
    }

    async getDonationById(id) {
        const donation = await donationRepository.findById(id);
        if (!donation) throw new AppError('No donation found with that ID', 404);
        return donation;
    }

    async updateDonation(id, data) {
        const updated = await donationRepository.update(id, data);
        if (!updated) throw new AppError('No donation found with that ID', 404);
        return updated;
    }

    async deleteDonation(id) {
        const result = await donationRepository.delete(id);
        if (!result) throw new AppError('No donation found with that ID', 404);
        return result;
    }

    async getTotalDonations() {
        return await donationRepository.sumTotal() || 0;
    }
}

module.exports = new DonationService();
