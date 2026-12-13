import jwt from "jsonwebtoken"

export default class AuthController{
    constructor(AuthService){
        this.AuthService = AuthService;
    }

    signup = async (req, res, next) => {
        const {username, password} = req.body
        try{
            console.log("MADE IT IN!")
            const confirmation = await this.AuthService.signup(username, password);
            res.status(200).json(confirmation);
        }catch(err){
            res.status(400).json({
                message: err.message
            });
        }
    };

    login = async (req, res, next) => {
        const {username, password} = req.body
        try{
            console.log("MADE IT IN!")
            const credentials = await this.AuthService.login(username, password);
            res.status(200).json(credentials);
        }catch(err){
            res.status(400).json({
                message: err.message
            });
        }
    };

    refresh = async (req, res, next) => {
        const token = req.headers.authorization?.split(" ")[1]
        console.log("THIS IS INSIDE THE CONTROLLER FOR REFRESH!: ", jwt.decode(token))
        try{
            const credentials = await this.AuthService.refresh(token);
            res.status(200).json(credentials);
        }catch(err){
            res.status(400).json({
                message: err.message
            });
        }
    };
}