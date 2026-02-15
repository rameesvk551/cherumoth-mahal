const { Donation, Member } = require('../models');

class DonationRepository {
    async create(data) {
        return await Donation.create(data);
    }

    async findAll(query = {}) {
        return await Donation.findAll({
            ...query,
            include: [{ model: Member, as: 'member', attributes: ['name', 'phone'] }],
            order: [['date', 'DESC']],
        });
    }

    async findById(id) {
        return await Donation.findByPk(id, {
            include: [{ model: Member, as: 'member' }],
        });
    }

    async update(id, data) {
        const donation = await this.findById(id);
        if (!donation) return null;
        return await donation.update(data);
    }

    async delete(id) {
        const donation = await this.findById(id);
        if (!donation) return null;
        return await donation.destroy();
    }

    async sumTotal() {
        return await Donation.sum('amount');
    }
}

module.exports = new DonationRepository();
