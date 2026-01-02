import { Router } from "express";

export class GameRoutes{
    public router: Router;

    constructor(){
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes(){
        this.router.get("/:id", (req,res)=>{
            res.send("start a new game");
        })
    }
}