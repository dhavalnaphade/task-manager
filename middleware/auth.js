const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

("use strict");

let User = null;
try {
  User = require("../models/user");
} catch (e) {
  // optional: project may not have a User model; middleware will attach token payload instead
}

/**
 * Express middleware to authenticate requests.
 * - Accepts token in Authorization header "Bearer <token>" or cookie "token".
 * - Verifies JWT using process.env.JWT_SECRET.
 * - Attaches user document (if User model exists) or token payload to req.user.
 */
async function auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const tokenFromHeader = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;
    const token =
      tokenFromHeader || (req.cookies && req.cookies.token) || req.query.token;

    if (!token) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ error: "Server misconfigured: missing JWT secret" });
    }

    const payload = jwt.verify(token, secret);

    if (User && payload && payload.id) {
      const user = await User.findById(payload.id);
      if (!user)
        return res.status(401).json({ error: "Invalid token: user not found" });
      req.user = user;
    } else {
      req.user = payload;
    }

    req.token = token;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

/**
 * Authorization middleware factory.
 * Usage: app.get('/admin', auth, authorize('admin'), handler)
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user)
      return res.status(401).json({ error: "Authentication required" });

    // If user is a Mongoose document, try to read .role, otherwise read from payload
    const role =
      req.user.role ||
      (req.user.toObject && req.user.toObject().role) ||
      req.user.role ||
      null;

    if (allowedRoles.length && !allowedRoles.includes(role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    next();
  };
}

module.exports = { auth, authorize };
