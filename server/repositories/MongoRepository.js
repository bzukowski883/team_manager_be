export default class MongoRepository{
    //we pass the db connection through here to get it to our 
    constructor(db, collection){
        this.db = db
        this.collection = collection
    }

    async delete(){
        //deletes stuff
        return
    }

    getCollection() {
        return this.db.collection(this.collection);
    }

    async findAll() {
        return this.getCollection().find({}).toArray();
    }

    async findById(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return this.getCollection().findOne({ _id: new mongoose.Types.ObjectId(id) });
    }

    async create(document) {
        return this.getCollection().insertOne(document);
    }

    async update(id, update) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return this.getCollection().updateOne(
            { _id: new mongoose.Types.ObjectId(id) },
            { $set: update }
        );
    }

    async deleteById(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return this.getCollection().deleteOne({ _id: new mongoose.Types.ObjectId(id) });
    }
    
}