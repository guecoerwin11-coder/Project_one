import jwt from "jsonwebtoken"

export default accessToken = (user) => {
    return jwt.sign(
        {id: user.id, email: user.email, username: user.username},
        process.env.JWT_PASS,
        {
            expiresIn: "7d"
        }
    )
}