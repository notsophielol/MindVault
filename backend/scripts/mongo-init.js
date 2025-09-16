// MongoDB initialization script
db = db.getSiblingDB('mindvault');

// Create collections
db.createCollection('users');
db.createCollection('notes');
db.createCollection('categories');

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ username: 1 }, { unique: true });

db.notes.createIndex({ author: 1, createdAt: -1 });
db.notes.createIndex({ category: 1 });
db.notes.createIndex({ tags: 1 });
db.notes.createIndex({ isPinned: -1, lastModified: -1 });
db.notes.createIndex({ title: 'text', content: 'text', tags: 'text' });

db.categories.createIndex({ author: 1, name: 1 });
db.categories.createIndex({ author: 1, createdAt: -1 });

print('MindVault database initialized successfully');
