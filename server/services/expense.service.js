const expenseRepository = require('../repositories/expense.repository');
const AppError = require('../utils/appError');

class ExpenseService {
    async createExpense(data) {
        return await expenseRepository.create(data);
    }

    async getAllExpenses() {
        return await expenseRepository.findAll();
    }

    async getExpenseById(id) {
        const expense = await expenseRepository.findById(id);
        if (!expense) throw new AppError('No expense found with that ID', 404);
        return expense;
    }

    async updateExpense(id, data) {
        const updated = await expenseRepository.update(id, data);
        if (!updated) throw new AppError('No expense found with that ID', 404);
        return updated;
    }

    async deleteExpense(id) {
        const result = await expenseRepository.delete(id);
        if (!result) throw new AppError('No expense found with that ID', 404);
        return result;
    }

    async getTotalExpenses() {
        return await expenseRepository.sumTotal() || 0;
    }
}

module.exports = new ExpenseService();
