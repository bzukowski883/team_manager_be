db = db.getSiblingDB("team_manager");

const userId = ObjectId("100000000000000000000001");

db.users.updateOne(
  { _id: userId },
  {
    $set: {
      username: "testuser",
      email: "test@example.com",
      password: "placeholder",
      createdAt: new Date()
    }
  },
  { upsert: true }
);

db.schedules.updateOne(
  { _id: ObjectId("100000000000000000000002") },
  {
    $set: {
      userId,
      title: "Team Meeting",
      description: "Weekly project meeting",
      startTime: null,
      endTime: null,
      createdAt: new Date()
    }
  },
  { upsert: true }
);

db.tickets.updateOne(
  { _id: ObjectId("100000000000000000000003") },
  {
    $set: {
      title: "Test Login",
      description: "Test the login page",
      category: "To Do",
      priority: "High",
      createdBy: userId,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  },
  { upsert: true }
);

db.files.updateOne(
  { _id: ObjectId("100000000000000000000004") },
  {
    $set: {
      fileName: "notes.txt",
      fileType: "text/plain",
      fileSize: 100,
      uploadedBy: userId,
      uploadDate: new Date(),
      storageLocation: "mock/notes.txt"
    }
  },
  { upsert: true }
);

db.messages.updateOne(
  { _id: ObjectId("100000000000000000000005") },
  {
    $set: {
      userId,
      username: "testuser",
      message: "Hello, team!",
      createdAt: new Date()
    }
  },
  { upsert: true }
);

print("Mock data added.");