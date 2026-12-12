import MongoRepository from "./MongoRepository.js"

export default class TaskBoardRepository extends MongoRepository{
    //inherits from universal db
    constructor(db){
        super(db, "tasks")
    }
}