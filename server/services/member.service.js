const memberRepository = require('../repositories/member.repository');
const AppError = require('../utils/appError');

class MemberService {
    async createMember(data) {
        return await memberRepository.create(data);
    }

    async getAllMembers() {
        return await memberRepository.findAll();
    }

    async getMemberById(id) {
        const member = await memberRepository.findById(id);
        if (!member) {
            throw new AppError('No member found with that ID', 404);
        }
        return member;
    }

    async updateMember(id, data) {
        const updatedMember = await memberRepository.update(id, data);
        if (!updatedMember) {
            throw new AppError('No member found with that ID', 404);
        }
        return updatedMember;
    }

    async deleteMember(id) {
        const result = await memberRepository.delete(id);
        if (!result) {
            throw new AppError('No member found with that ID', 404);
        }
        return result;
    }
}

module.exports = new MemberService();
