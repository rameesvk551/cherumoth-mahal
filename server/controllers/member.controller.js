const memberService = require('../services/member.service');

exports.createMember = async (req, res, next) => {
    try {
        const member = await memberService.createMember(req.body);
        res.status(201).json({
            status: 'success',
            data: { member },
        });
    } catch (err) {
        next(err);
    }
};

exports.getAllMembers = async (req, res, next) => {
    try {
        const members = await memberService.getAllMembers();
        res.status(200).json({
            status: 'success',
            results: members.length,
            data: { members },
        });
    } catch (err) {
        next(err);
    }
};

exports.getMember = async (req, res, next) => {
    try {
        const member = await memberService.getMemberById(req.params.id);
        res.status(200).json({
            status: 'success',
            data: { member },
        });
    } catch (err) {
        next(err);
    }
};

exports.updateMember = async (req, res, next) => {
    try {
        const member = await memberService.updateMember(req.params.id, req.body);
        res.status(200).json({
            status: 'success',
            data: { member },
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteMember = async (req, res, next) => {
    try {
        await memberService.deleteMember(req.params.id);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (err) {
        next(err);
    }
};
