import { Router } from "express";
import { registeruser, loginuser, getuser } from "../controller/usercontroller.js";
import { authorizefaculty } from "../middlewear/authmiddlewear.js";
const router=Router();


router.post('/register',registeruser)
router.post('/login',loginuser)
router.get('/students',authorizefaculty,getuser)
export default router;
