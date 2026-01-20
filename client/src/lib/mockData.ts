
import art1 from '@assets/generated_images/student_oil_painting_landscape.png';
import art2 from '@assets/generated_images/modern_abstract_digital_art_student_work.png';

export const students = [
  { id: 'S001', name: 'Jessica Brown', email: 'jessica@finearts.edu', course: 'Oil Painting', status: 'Active', enrollmentDate: '2023-01-15' },
  { id: 'S002', name: 'John Doe', email: 'john@finearts.edu', course: 'Digital Arts', status: 'Active', enrollmentDate: '2023-02-20' },
  { id: 'S003', name: 'Emily Clark', email: 'emily@finearts.edu', course: 'Sculpture', status: 'Graduated', enrollmentDate: '2022-09-10' },
  { id: 'S004', name: 'Michael Chen', email: 'michael@finearts.edu', course: 'Animation', status: 'Active', enrollmentDate: '2023-03-05' },
  { id: 'S005', name: 'Sarah Ahmed', email: 'sarah@finearts.edu', course: 'Watercolor', status: 'Active', enrollmentDate: '2023-01-20' },
];

export const competitions = [
  { id: 'C001', title: 'Theme Splash Contest', startDate: '2023-03-01', endDate: '2023-03-21', status: 'Active', submissions: 311, totalSlots: 520 },
  { id: 'C002', title: 'Nature\'s Beauty Contest', startDate: '2023-04-01', endDate: '2023-04-30', status: 'Upcoming', submissions: 0, totalSlots: 300 },
  { id: 'C003', title: 'Creative Minds Contest', startDate: '2023-02-15', endDate: '2023-03-15', status: 'Ended', submissions: 350, totalSlots: 350 },
];

export const submissions = [
  { 
    id: 'SUB001', 
    studentName: 'Jessica Brown', 
    competition: 'Theme Splash Contest', 
    date: '2023-03-10', 
    image: art1, 
    title: 'Serenity in Blue',
    description: 'A study of light and reflection on a calm morning.',
    status: 'Pending Evaluation' 
  },
  { 
    id: 'SUB002', 
    studentName: 'John Doe', 
    competition: 'Creative Minds Contest', 
    date: '2023-03-12', 
    image: art2, 
    title: 'Neon Dreams',
    description: 'Exploring the intersection of technology and emotion.',
    status: 'Evaluated',
    grade: 'Best'
  },
  { 
    id: 'SUB003', 
    studentName: 'Michael Chen', 
    competition: 'Theme Splash Contest', 
    date: '2023-03-18', 
    image: art1, 
    title: 'Morning Dew',
    description: 'Capturing the freshness of a new day.',
    status: 'Pending Evaluation' 
  },
];

export const awards = [
  { id: 'A001', title: 'Best in Show', student: 'John Doe', competition: 'Creative Minds Contest', date: '2023-03-20' },
  { id: 'A002', title: 'Honorable Mention', student: 'Emily Clark', competition: 'Winter Exhibition', date: '2022-12-15' },
];

export const exhibitions = [
  { id: 'E001', title: 'Spring Showcase', location: 'Main Gallery Hall', date: '2023-05-15', artworks: 45, status: 'Upcoming' },
  { id: 'E002', title: 'Digital Frontiers', location: 'Virtual Space', date: '2023-04-20', artworks: 30, status: 'Open for Selection' },
];
