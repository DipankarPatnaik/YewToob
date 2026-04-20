require('dotenv').config();
const mongoose = require('mongoose');
const Video = require('./models/Video');

async function check() {
  await mongoose.connect(process.env.MONGODB_URI);
  const videos = await Video.find({}).lean();
  console.log('Video 1 keys:', Object.keys(videos[0]));
  console.log('Video 1 _id:', videos[0]._id);
  process.exit(0);
}
check();
