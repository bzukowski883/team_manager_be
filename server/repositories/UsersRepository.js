import MongoRepository from "./MongoRepository.js";

export default class UsersRepository extends MongoRepository {
    constructor(db) {
        super(db, "users");
    }

    // Find a user by email
    async findByEmail(email) {
        return this.getCollection().findOne({
            email: email.toLowerCase()
        });
    }

    // Find a user by username
    async findByUsername(username) {
        return this.getCollection().findOne({
            username: username
        });
    }

    // Check whether an email is already registered
    async emailExists(email) {
        return this.getCollection().findOne({
            email: email.toLowerCase()
        }) !== null;
    }

    // Create a new user
    async createUser(userData) {
        const user = {
            name: userData.name,
            email: userData.email.toLowerCase(),
            profilePicture: userData.profilePicture || "",
            createdAt: new Date(),
            updatedAt: new Date()
        };

        return this.create(user);
    }

    // Update a user's profile
    async updateProfile(id, profileData) {
        const allowedFields = {};

        if (profileData.name !== undefined) {
            allowedFields.name = profileData.name;
        }

        if (profileData.profilePicture !== undefined) {
            allowedFields.profilePicture = profileData.profilePicture;
        }

        allowedFields.updatedAt = new Date();

        return this.update(id, allowedFields);
    }

    // Find users by name
    async searchByName(name) {
        return this.getCollection().find({
            name: {
                $regex: name,
                $options: "i"
            }
        }).toArray();
    }
}