import { Router, Express } from "express"
import routes from "../routes"

export default (app: Express) => {
    const router = Router();
    app.use("/", router);
    Object.values(routes).forEach(route => {
        route(router)
    })
}
