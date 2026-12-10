import {type Request, type Response} from "express"
import { config } from "../config.js"

export function handlerReset(request: Request, response: Response){
    config.fileserverHits = 0
    response.send()
}