import 'dotenv/config';
import mongoose from 'mongoose';

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is required.');
  process.exit(1);
}

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;

await db.collection('users').updateMany(
  { active: { $exists: false } },
  { $set: { active: true } },
);
await db.collection('complaints').updateMany(
  { deletedAt: { $exists: false } },
  { $set: { deletedAt: null } },
);
await db.collection('advertisingrequests').updateMany(
  { deletedAt: { $exists: false } },
  { $set: { deletedAt: null } },
);

await db.collection('complaints').createIndex({ ticketId: 1 }, { unique: true });
await db.collection('advertisingrequests').createIndex({ ticketId: 1 }, { unique: true });
await db.collection('news').createIndex({ published: 1, publishedAt: -1 });
await db.collection('notifications').createIndex({ recipient: 1, readAt: 1, createdAt: -1 });
await db.collection('auditlogs').createIndex({ createdAt: -1 });

console.log('Migration completed.');
await mongoose.disconnect();
