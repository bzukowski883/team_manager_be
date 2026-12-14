import { ObjectId } from "mongodb"

export default class MongoRepository{
    //we pass the db connection through here to get it to our 
    constructor(db, collection){
        this.db = db
        this.collection = collection
    }

    async findById(id){
        const item = await this.db.collection(this.collection).findOne({_id: new ObjectId(id)})

        if(!item){
            return null
        }
        
        const { _id, ...document } = item

        return { id:_id.toString(), ...document }
    }

    async deleteById(id) {
    return await this.db
        .collection(this.collection)
        .deleteOne({ _id: new ObjectId(id) });
    }
    
    async create(item){
        const { id, ...document } = item;
        let result = await this.db
            .collection(this.collection)
            .insertOne(document)
        
        const { _id, ...responseDocument } = document
        if (result.acknowledged == true)
            return {
                id: result.insertedId.toString(),
                ...responseDocument
            };
        return { id: false }
    }

    async updateById(item) {
        const { id, ...document } = item;

        await this.db
            .collection(this.collection)
            .updateOne(
                { _id: new ObjectId(id) },
                {
                    $set: document
                }
            );

        return await this.findById(id);
    }
    

    async findAll() {
        let items = await this.db
            .collection(this.collection)
            .find({})
            .toArray();
    
        const formatteditems = items.map(({ _id, ...item }) => ({
            id: _id.toString(),
            ...item
            }));
        return formatteditems
    }
}