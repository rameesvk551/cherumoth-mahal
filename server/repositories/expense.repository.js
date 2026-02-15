const { Expense } = require('../models');

class ExpenseRepository {
    async create(data) {
        return await Expense.create(data);
    }

    async findAll(query = {}) {
        return await Expense.findAll({
            ...query,
            order: [['date', 'DESC']],
        });
    }

    async findById(id) {
        return await Expense.findByPk(id);
    }

    async update(id, data) {
        const expense = await this.findById(id);
        if (!expense) return null;
        return await expense.update(data);
    }

    async delete(id) {
        const expense = await this.findById(id);
        if (!expense) return null;
        return await expense.destroy();
    }

    async sumTotal() {
        return await Expense.sum('amount');
    }
}

module.exports = new ExpenseRepository();
