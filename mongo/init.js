// team_manager database initialization script 

db = db.getSiblingDB("team_manager");

//Create a collection or update its validation if it already exists.
function setupCollection(name, validator) {
    const exists = db.getCollectionNames().includes(name);

    if (!exists) {
        db.createCollection(name, {
            validator: validator,
            validationLevel: "strict",
            validationAction: "error"
        });
    } else {
        db.runCommand({
            collMod: name,
            validator: validator,
            validationLevel: "strict",
            validationAction: "error"
        });
    }
}

// USERS
setupCollection("users", {
    $jsonSchema: {
        bsonType: "object",
        required: ["email", "createdAt"],
        properties: {
            username: { bsonType: "string" },
            email: { bsonType: "string" },
            profilePicture: { bsonType: "string" },
            createdAt: { bsonType: "date" },
            updatedAt: { bsonType: "date" }
        }
    }
});

// SCHEDULES
setupCollection("schedules", {
    $jsonSchema: {
        bsonType: "object",
        required: ["title", "createdAt"],
        properties: {
            userId: { bsonType: "objectId" },
            title: { bsonType: "string" },
            description: { bsonType: "string" },
            startTime: { bsonType: ["date", "null"] },
            endTime: { bsonType: ["date", "null"] },
            createdAt: { bsonType: "date" },
            updatedAt: { bsonType: "date" }
        }
    }
});

// TICKETS
setupCollection("tickets", {
    $jsonSchema: {
        bsonType: "object",
        required: ["title", "createdAt"],
        properties: {
            title: { bsonType: "string" },
            description: { bsonType: "string" },
            category: { bsonType: "string" },
            priority: { bsonType: "string" },
            createdBy: { bsonType: "objectId" },
            assignedTo: { bsonType: ["objectId", "null"] },
            createdAt: { bsonType: "date" },
            updatedAt: { bsonType: "date" }
        }
    }
});

// FILES
setupCollection("files", {
    $jsonSchema: {
        bsonType: "object",
        required: ["fileName", "uploadedBy", "uploadDate"],
        properties: {
            fileName: { bsonType: "string" },
            fileType: { bsonType: "string" },
            fileSize: { bsonType: "number" },
            uploadedBy: { bsonType: "objectId" },
            uploadDate: { bsonType: "date" },
            storageLocation: { bsonType: "string" }
        }
    }
});

// MESSAGES
setupCollection("messages", {
    $jsonSchema: {
        bsonType: "object",
        required: ["userId", "message", "createdAt"],
        properties: {
            userId: { bsonType: "objectId" },
            username: { bsonType: "string" },
            message: { bsonType: "string" },
            createdAt: { bsonType: "date" }
        }
    }
});

// USER INDEXES
db.users.createIndex({ email: 1 }, { unique: true });

// OTHER COLLECTION INDEXES
db.schedules.createIndex({ userId: 1, startTime: 1 });
db.tickets.createIndex({ category: 1, priority: 1 });
db.tickets.createIndex({ createdBy: 1 });
db.files.createIndex({ uploadedBy: 1 });
db.messages.createIndex({ createdAt: 1 });

print("Team Manager database initialized successfully.");