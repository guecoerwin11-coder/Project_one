import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import db from "../prisma/db.js";
import {BadRequestError, UnauthorizedError, ForbiddenError, InternalServerError, NotFoundError} from "../utils/errors.js"
import accessToken from "../tokens/accessToken.js";
import freshToken from "../tokens/freshToken.js";

const login = (req, res, next) => {
    try{
        const {email, username, password} = req.body;


    }catch(err){

    }
}
