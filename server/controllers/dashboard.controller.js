const donationService = require('../services/donation.service');
const expenseService = require('../services/expense.service');
const memberService = require('../services/member.service');

exports.getDashboardStats = async (req, res, next) => {
    try {
        const totalDonations = await donationService.getTotalDonations();
        const totalExpenses = await expenseService.getTotalExpenses();
        const totalMembers = (await memberService.getAllMembers()).length;

        // Ensure numbers for math
        const income = parseFloat(totalDonations) || 0;
        const outcome = parseFloat(totalExpenses) || 0;
        const balance = income - outcome;

        res.status(200).json({
            status: 'success',
            data: {
                totalDonations: income,
                totalExpenses: outcome,
                balance,
                totalMembers,
            },
        });
    } catch (err) {
        next(err);
    }
};
