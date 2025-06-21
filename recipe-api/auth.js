require('dotenv').config();

const jwt = require('jsonwebtoken')
const pool = require('./db.js')
const authenticateJWT = async (
  req,
  res,
  next
) => {
  const token = req.cookies.auth_token;

  if (!token) {
    res.status(401).json({ message: "Access denied, no token provided." });
    return;
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );
    const result = await pool.query(`SELECT username,user_id FROM users WHERE user_id = ${decoded.userId} LIMIT 1`);
    const user = result.rows[0]
    if(!user) throw Error
    req.user = { userId: user.userId };
    next();
  } catch {
    res.clearCookie("auth_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    res.status(401).json({ message: "Invalid or expired token." });
    return;
  }
};
module.exports = authenticateJWT;

