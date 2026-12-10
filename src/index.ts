import express, {type Express, type Request, type Response} from 'express';
import { handlerReadiness } from "./api/readiness.js"
import { middlewareLogResponses, middlewareMetricsInc } from './api/middleware.js';
import { handlerRequests } from './api/requests.js';
import { handlerReset } from './api/reset.js';

const app: Express = express();
const port = 8080;

app.use("/app", middlewareMetricsInc, express.static("./src/app"))

app.use(middlewareLogResponses)

app.get("/api/healthz", handlerReadiness)

app.get("/api/metrics", handlerRequests)

app.get("/api/reset", handlerReset)

app.listen(port, () => {
    console.log("running new server")
})