import MongoRepository from "./MongoRepository.js"
import { ObjectId } from "mongodb"
export default class CalendarRepository extends MongoRepository{
    //inherits from universal db
    constructor(db){
        super(db, "calendar")
    }
}