const { Member } = require('../models');

class MemberRepository {
    async create(memberData) {
        return await Member.create(memberData);
    }

    async findAll(query = {}) {
        // Basic findAll, can be enhanced with pagination/filtering
        return await Member.findAll(query);
    }

    async findById(id) {
        return await Member.findByPk(id);
    }

    async update(id, memberData) {
        const member = await this.findById(id);
        if (!member) return null;
        return await member.update(memberData);
    }

    async delete(id) {
        const member = await this.findById(id);
        if (!member) return null;
        return await member.destroy();
    }
}

module.exports = new MemberRepository();
