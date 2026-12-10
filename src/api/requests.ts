import {type Request, type Response} from "express"
import { config } from "../config.js"

export function handlerRequests(request: Request, response: Response){
    response.set({
        "Content-Type": "text/plain; charset=utf-8"
    })
    response.send(`Hits: ${config.fileserverHits}`)
}