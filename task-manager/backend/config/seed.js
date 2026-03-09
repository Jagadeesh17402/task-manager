/**
 * Database Seed Script
 * Creates sample data for Indus International School Hyderabad
 * Run: node config/seed.js
 */

require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const Task = require('../models/Task');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';

const sampleUser = {
  name: 'Priya Sharma',
  email: 'priya.sharma@indusschool.edu.in',
  password: 'Teacher@123',
  role: 'user'
};

const sampleTasks = [
  // Academic Tasks
  {
    title: 'Prepare IB Physics HL lesson plan for Wave Mechanics',
    description: 'Develop comprehensive lesson plan covering wave properties, superposition, diffraction, and interference patterns. Include lab activities and IB-style assessment questions.',
    priority: 'high',
    category: 'academic',
    status: 'in-progress',
    tags: ['IB', 'Physics', 'HL', 'Lesson Plan'],
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Grade IB Math AA SL internal assessments',
    description: 'Review and grade 45 student internal assessments for IB Mathematics Analysis and Approaches SL. Provide detailed feedback for moderation.',
    priority: 'high',
    category: 'academic',
    status: 'todo',
    tags: ['IB', 'Mathematics', 'IA', 'Grading'],
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Upload student performance report to school portal',
    description: 'Compile and upload Q3 performance data for all Grade 11 and 12 students to the Indus School management portal.',
    priority: 'medium',
    category: 'academic',
    status: 'todo',
    tags: ['Report', 'Portal', 'Performance'],
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Review extended essay drafts for 12th grade students',
    description: 'Provide feedback on first draft of extended essays for 8 students. Focus on research methodology, argument structure, and citation format.',
    priority: 'high',
    category: 'student-support',
    status: 'in-progress',
    tags: ['EE', 'Extended Essay', 'Grade 12', 'IB'],
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Prepare mock exam papers for IB Physics HL',
    description: 'Create Paper 1 (MCQ) and Paper 2 (structured) mock examination papers aligned with the latest IB Physics HL syllabus. Include mark scheme.',
    priority: 'high',
    category: 'academic',
    status: 'todo',
    tags: ['Mock Exam', 'Physics', 'HL', 'Assessment'],
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000)
  },

  // Administrative Tasks
  {
    title: 'Schedule parent-teacher meeting for Grade 10',
    description: 'Coordinate with the school administration to schedule PTM sessions for Grade 10 parents. Send communication via school app and email.',
    priority: 'medium',
    category: 'administrative',
    status: 'todo',
    tags: ['PTM', 'Parents', 'Grade 10', 'Meeting'],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Prepare timetable for IB DP Semester 2',
    description: 'Draft and finalize the academic timetable for IB Diploma Programme Semester 2. Coordinate with department heads to avoid conflicts.',
    priority: 'high',
    category: 'administrative',
    status: 'completed',
    tags: ['Timetable', 'IB DP', 'Semester 2', 'Schedule'],
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Submit monthly academic progress report',
    description: 'Compile monthly academic progress data including attendance, grades, and behavioral reports for submission to the Academic Head.',
    priority: 'medium',
    category: 'administrative',
    status: 'completed',
    tags: ['Report', 'Monthly', 'Progress'],
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },

  // School Events
  {
    title: 'Organize Science Exhibition 2026',
    description: 'Plan and coordinate the annual Science Exhibition. Assign student project categories, judge panel selection, and venue arrangement at the main auditorium.',
    priority: 'high',
    category: 'events',
    status: 'in-progress',
    tags: ['Science Exhibition', '2026', 'Event', 'Students'],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Prepare presentation for IB curriculum workshop',
    description: 'Develop slides and talking points for the upcoming IB curriculum alignment workshop. Cover changes in the new Physics syllabus 2025.',
    priority: 'medium',
    category: 'events',
    status: 'todo',
    tags: ['IB', 'Workshop', 'Curriculum', 'Presentation'],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Arrange lab equipment for physics practical exam',
    description: 'Coordinate with the lab assistant to set up equipment for the upcoming Grade 12 physics practical examination. Verify all oscilloscopes and signal generators are functional.',
    priority: 'high',
    category: 'events',
    status: 'todo',
    tags: ['Lab', 'Practical', 'Equipment', 'Physics'],
    dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000)
  },

  // Student Support
  {
    title: 'Conduct doubt-clearing session for Grade 12',
    description: 'Schedule and conduct focused revision sessions for Grade 12 students struggling with quantum mechanics and atomic physics topics.',
    priority: 'medium',
    category: 'student-support',
    status: 'completed',
    tags: ['Doubt Clearing', 'Grade 12', 'Physics', 'Revision'],
    dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Mentor student participating in IYPT competition',
    description: 'Provide guidance to Arjun Mehta for the International Young Physicists Tournament. Help with problem selection and experimental design.',
    priority: 'medium',
    category: 'student-support',
    status: 'in-progress',
    tags: ['IYPT', 'Competition', 'Mentoring', 'Physics'],
    dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Update TOK exhibition assessment criteria',
    description: 'Review and update the Theory of Knowledge exhibition marking criteria in line with the IB Subject Report recommendations.',
    priority: 'low',
    category: 'academic',
    status: 'todo',
    tags: ['TOK', 'IB', 'Assessment', 'Criteria'],
    dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000)
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clean existing seed data
    await User.deleteMany({ email: sampleUser.email });
    console.log('🧹 Cleaned existing seed data');

    // Create sample user
    const user = await User.create(sampleUser);
    console.log(`👤 Created user: ${user.name} (${user.email})`);

    // Create tasks for user
    const tasksWithUser = sampleTasks.map(task => ({ ...task, user: user._id }));
    await Task.insertMany(tasksWithUser);
    console.log(`✅ Created ${sampleTasks.length} sample tasks`);

    console.log('\n🎉 Seed completed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📧 Email:    ${sampleUser.email}`);
    console.log(`🔑 Password: ${sampleUser.password}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seedDatabase();
