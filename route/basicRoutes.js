import { Router } from "express";
import { about, contact } from "../controller/basicController.js";

const basicRoute = Router()

basicRoute.get("/about",about)
basicRoute.get("/contact",contact)

export default basicRoute