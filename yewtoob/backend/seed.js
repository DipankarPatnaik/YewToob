// seed.js - Populate database with sample data
// Run with: node seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const Video    = require('./models/Video');
const Comment  = require('./models/Comment');

const sampleVideos = [
  {
    title: 'Learn JavaScript in 60 Minutes',
    description: 'A complete beginner guide to JavaScript covering variables, functions, loops, and DOM manipulation.',
    thumbnailUrl: 'https://picsum.photos/seed/js60/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'CodeWithKiran',
    views: 142000,
    likes: 9400,
    category: 'Education',
    duration: '58:42'
  },
  {
    title: 'CSS Flexbox Crash Course',
    description: 'Master CSS Flexbox layout with real-world examples and projects.',
    thumbnailUrl: 'https://picsum.photos/seed/flex/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'DesignDev',
    views: 87500,
    likes: 5200,
    category: 'Education',
    duration: '32:15'
  },
  {
    title: 'Node.js & Express Full Course',
    description: 'Build REST APIs with Node.js and Express from scratch.',
    thumbnailUrl: 'https://picsum.photos/seed/node/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'BackendBros',
    views: 310000,
    likes: 21000,
    category: 'Programming',
    duration: '1:24:09'
  },
  {
    title: 'MongoDB Tutorial for Beginners',
    description: 'Learn MongoDB, Mongoose, and how to connect to a Node.js app.',
    thumbnailUrl: 'https://picsum.photos/seed/mongo/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'DBMaster',
    views: 95200,
    likes: 6100,
    category: 'Programming',
    duration: '45:33'
  },
  {
    title: 'Top 10 VS Code Extensions 2024',
    description: 'Boost your productivity with these must-have VS Code extensions.',
    thumbnailUrl: 'https://picsum.photos/seed/vscode/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'DevTips',
    views: 220000,
    likes: 14800,
    category: 'Tech',
    duration: '12:07'
  },
  {
    title: 'How the Internet Actually Works',
    description: 'DNS, HTTP, TCP/IP explained in simple terms for beginners.',
    thumbnailUrl: 'https://picsum.photos/seed/internet/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'TechExplained',
    views: 560000,
    likes: 38000,
    category: 'Tech',
    duration: '20:44'
  },
  {
    title: 'Build a REST API from Scratch',
    description: 'Step by step guide to building a production-ready REST API.',
    thumbnailUrl: 'https://picsum.photos/seed/restapi/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'BackendBros',
    views: 178000,
    likes: 12300,
    category: 'Programming',
    duration: '1:02:50'
  },
  {
    title: 'Git & GitHub for Beginners',
    description: 'Everything you need to know about version control with Git.',
    thumbnailUrl: 'https://picsum.photos/seed/git/480/270',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    channelName: 'CodeWithKiran',
    views: 430000,
    likes: 29000,
    category: 'Education',
    duration: '38:22'
  }
];

const sampleComments = [
  { username: 'ravi123',    text: 'Amazing tutorial! This helped me understand JavaScript so much better.' },
  { username: 'priya_dev',  text: 'Finally something that makes sense. Keep it up!' },
  { username: 'sanjay_cs',  text: 'Could you make one on TypeScript next?' },
  { username: 'arjun_code', text: 'Bookmarked this. Will watch again before my exam.' },
  { username: 'divya_tech', text: 'The examples are so clear and easy to follow.' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Video.deleteMany({});
    await Comment.deleteMany({});
    console.log('🧹 Cleared existing data');

    const insertedVideos = await Video.insertMany(sampleVideos);
    console.log(`🎬 Inserted ${insertedVideos.length} videos`);

    // Add comments to the first video
    const commentsWithVideoId = sampleComments.map(c => ({
      ...c,
      videoId: insertedVideos[0]._id
    }));
    await Comment.insertMany(commentsWithVideoId);
    console.log(`💬 Inserted ${commentsWithVideoId.length} comments`);

    console.log('✅ Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
