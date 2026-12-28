import winston from "winston"
import path from "path"
import fs from "fs"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const logs = path.join(__dirname, '../../logs');

//if no folder is create this will create folder
if(!fs.existsSync(logs)){
    fs.mkdirSync(logs)
}

export default errorHandler = (err, res, req, next) => {
    const status = err.status || 500
    const message = err.message ||   "Internal Server Error"

    const errorLogs = {
        message: err.message,
        status,
        ip: err.ip,
        method: err.method,
        path: err.path
    }


}