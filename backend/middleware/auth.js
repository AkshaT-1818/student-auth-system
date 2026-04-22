// const jwt = require("jsonwebtoken");

// module.exports = function (req, res, next) {
//     const token = req.header("Authorization")?.split(" ")[1];

//     if (!token) {
//         return res.status(401).json({
//             message: "No token, authorization denied"
//         });
//     }
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.student = decoded;
//         next();
//     } catch (error) {
//         res.status(401).json({
//             message: "Token is not valid"
//         });
//     }
// };

const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return res.status(401).json({
            message: "No token, authorization denied"
        });
    }

    // Support both formats:
    // 1. "Bearer <token>"
    // 2. "<token>"
    let token = authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : authHeader;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.student = decoded;
        next();
    } catch (error) {
        res.status(401).json({
            message: "Token is not valid"
        });
    }
};