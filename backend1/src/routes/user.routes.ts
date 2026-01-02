import { Router } from "express";

export class UserRoutes{
    public router: Router;
    
    constructor(){
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.get("/profile", (req,res)=>{
            res.send("send to user profile");
        })
    }
}