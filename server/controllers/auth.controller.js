const authService = require('../services/auth.service');

exports.register = async (req, res, next) => {
    try {
        const { username, password, role } = req.body;
        const { user, token } = await authService.register(username, password, role);

        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role,
                },
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            // In strict MVC, validation could be middleware, but simple checks here are common. 
            // Or rely on authService to throw if args missing, but controller usually unpacks.
        }

        const { user, token } = await authService.login(username, password);

        res.status(200).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role,
                },
            },
        });
    } catch (err) {
        next(err);
    }
};
