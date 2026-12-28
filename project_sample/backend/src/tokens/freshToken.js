import jwt from "jsonwebtoken"

export default freshToken = (user) => {
    return jwt.sign(
        {id: user.id, email: user.email, username: user.username},
        process.env.JWT_REFRESH,
        {
            expiresIn: "15m"
        }
    )
}