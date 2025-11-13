
export type SubjectMarks = {
  subject: string;
  internal1: number; // out of 25
  internal2: number; // out of 25
  total: number; // out of 50
};


export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'student' | 'teacher' | 'parent' | 'admin';
  photoURL: string;
  department?: string;
  lastLogin?: string;
  studentId?: string; // For parents, linking to their child
  // Student-specific fields
  currentSemester?: number;
  attendance?: number;
  previousSemesterGpa?: number; // Added for predictor
  gpaHistory?: {
    sem1: number;
    sem2: number;
    sem3: number;
    sem4: number;
    sem5: number;
  };
  marks?: SubjectMarks[];
  className?: string;
};

const firstNames = ["Aadi", "Aarav", "Aayush", "Abdul", "Abeer", "Abhimanyu", "Abhinav", "Abhishek", "Aditya", "Advait", "Agastya", "Ahil", "Ayaan", "Akshay", "Amar", "Amit", "Amol", "Anand", "Anant", "Aniket", "Anirudh", "Ankit", "Ankur", "Anmol", "Ansh", "Anshul", "Anuj", "Anupam", "Arin", "Arjun", "Arnav", "Arush", "Aryan", "Ashish", "Ashok", "Atharva", "Atul", "Avi", "Avinash", "Ayush", "Bhaskar", "Bharat", "Bhavin", "Bhuvan", "Chirag", "Darshan", "Deepak", "Dev", "Devansh", "Dhruv", "Divit", "Gaurav", "Gautam", "Girish", "Gopal", "Harish", "Harsh", "Hemant", "Hitesh", "Hrithik", "Ishan", "Ishaan", "Jai", "Jaideep", "Jatin", "Jay", "Jayesh", "Jignesh", "Kabir", "Karan", "Kartik", "Kavin", "Kian", "Krrish", "Kunal", "Laksh", "Luv", "Madhav", "Manan", "Manav", "Manish", "Manoj", "Mayank", "Meet", "Mihir", "Milan", "Mohit", "Nakul", "Naman", "Nikhil", "Nirav", "Nishant", "Nitin", "Ojas", "Om", "Parth", "Piyush", "Pranav", "Pranay", "Praneel", "Pratham", "Pratik", "Prem", "Puneet", "Rachit", "Raghav", "Rahul", "Raj", "Rajat", "Rajeev", "Rakesh", "Ranbir", "Ranveer", "Ravi", "Reyansh", "Rishi", "Rishabh", "Ritesh", "Rohan", "Rohit", "Ronak", "Ronit", "Roshan", "Rudra", "Rushil", "Sagar", "Sahil", "Samar", "Samarth", "Sameer", "Sanjay", "Sanket", "Sarthak", "Saurabh", "Shaurya", "Shikhar", "Shiva", "Shlok", "Shreyas", "Shubham", "Siddharth", "Soham", "Sohil", "Srijan", "Sumit", "Suresh", "Surya", "Swaraj", "Tanay", "Tanmay", "Tanish", "Tejas", "Tushar", "Uday", "Ujjwal", "Umang", "Utkarsh", "Vaibhav", "Varun", "Vasu", "Vedant", "Veer", "Vicky", "Vidyut", "Vihan", "Vijay", "Vikas", "Vikram", "Vikrant", "Vimal", "Vinay", "Vineet", "Vipul", "Viraj", "Virat", "Vishal", "Vivek", "Yash", "Yashwant", "Yogesh", "Yuvraj"];
const lastNames = ["Agarwal", "Bansal", "Chauhan", "Chopra", "Das", "Datta", "Desai", "Deshpande", "Dhawan", "Dubey", "Garg", "Goel", "Gokhale", "Goswami", "Goyal", "Grover", "Gupta", "Iyengar", "Iyer", "Jain", "Jha", "Joshi", "Kamat", "Kapoor", "Kaur", "Khan", "Khanna", "Khatri", "Kulkarni", "Kumar", "Malhotra", "Mehra", "Mehta", "Mishra", "Modi", "Mukherjee", "Nair", "Narayan", "Nath", "Pandey", "Patel", "Pathak", "Patil", "Pillai", "Prakash", "Prasad", "Rai", "Rajan", "Rao", "Rastogi", "Rathore", "Reddy", "Saxena", "Shah", "Sharma", "Shastri", "Shenoy", "Shukla", "Singh", "Singhania", "Sinha", "Soni", "Sood", "Srinivasan", "Srivastava", "Subramanian", "Thakur", "Trivedi", "Varma", "Verma", "Yadav"];
const departments = ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering', 'Information Technology'];
const classes = ['Class A', 'Class B', 'Class C', 'Class D', 'Class E', 'Class F', 'Class G', 'Class H', 'Class I', 'Class J'];

const generateStudents = (count: number, startIndex: number): User[] => {
    const students: User[] = [];
    for (let i = 0; i < count; i++) {
        const studentIndex = startIndex + i;
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const attendance = 70 + Math.floor(Math.random() * 31);
        const previousSemesterGpa = parseFloat((7 + Math.random() * 3).toFixed(1));
        const marks = [
          { subject: 'Data Structures & Algo.', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
          { subject: 'Operating Systems', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
          { subject: 'Database Management', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
          { subject: 'Computer Networks', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
          { subject: 'Software Engineering', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
          { subject: 'Artificial Intelligence', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
          { subject: 'Web Technologies', internal1: 15 + Math.floor(Math.random() * 11), internal2: 15 + Math.floor(Math.random() * 11) },
        ].map(m => ({ ...m, total: m.internal1 + m.internal2 }));

        students.push({
            id: `student-${studentIndex}`,
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
            role: 'student',
            photoURL: `https://picsum.photos/seed/${studentIndex}/100/100`,
            department: departments[Math.floor(Math.random() * departments.length)],
            currentSemester: 5,
            attendance,
            previousSemesterGpa,
            gpaHistory: {
                sem1: parseFloat((previousSemesterGpa - 0.5 + Math.random()).toFixed(1)),
                sem2: parseFloat((previousSemesterGpa - 0.4 + Math.random() * 0.8).toFixed(1)),
                sem3: parseFloat((previousSemesterGpa - 0.3 + Math.random() * 0.6).toFixed(1)),
                sem4: parseFloat((previousSemesterGpa - 0.2 + Math.random() * 0.4).toFixed(1)),
                sem5: parseFloat((previousSemesterGpa - 0.1 + Math.random() * 0.2).toFixed(1)),
            },
            marks,
            className: classes[Math.floor(Math.random() * classes.length)],
        });
    }
    return students;
};

export const mockUsers: User[] = [
  // Students
  { id: 'student-1', firstName: 'Aarav', lastName: 'Sharma', email: 'aarav.sharma@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/1/100/100', department: 'Computer Science', lastLogin: '2024-07-29T10:00:00Z', currentSemester: 5, attendance: 92, previousSemesterGpa: 8.9, gpaHistory: { sem1: 8.5, sem2: 8.8, sem3: 9.1, sem4: 8.9, sem5: 9.2 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 22, internal2: 24, total: 46 },
    { subject: 'Operating Systems', internal1: 21, internal2: 23, total: 44 },
    { subject: 'Database Management', internal1: 23, internal2: 25, total: 48 },
    { subject: 'Computer Networks', internal1: 20, internal2: 22, total: 42 },
    { subject: 'Software Engineering', internal1: 24, internal2: 24, total: 48 },
    { subject: 'Artificial Intelligence', internal1: 22, internal2: 23, total: 45 },
    { subject: 'Web Technologies', internal1: 25, internal2: 25, total: 50 },
  ], className: 'Class A' },
  { id: 'student-2', firstName: 'Vivaan', lastName: 'Singh', email: 'vivaan.singh@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/2/100/100', department: 'Mechanical Engineering', lastLogin: '2024-07-29T11:30:00Z', currentSemester: 5, attendance: 88, previousSemesterGpa: 8.0, gpaHistory: { sem1: 7.8, sem2: 8.2, sem3: 8.5, sem4: 8.0, sem5: 8.4 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 18, internal2: 20, total: 38 },
    { subject: 'Operating Systems', internal1: 19, internal2: 21, total: 40 },
    { subject: 'Database Management', internal1: 20, internal2: 22, total: 42 },
    { subject: 'Computer Networks', internal1: 17, internal2: 19, total: 36 },
    { subject: 'Software Engineering', internal1: 21, internal2: 22, total: 43 },
    { subject: 'Artificial Intelligence', internal1: 19, internal2: 20, total: 39 },
    { subject: 'Web Technologies', internal1: 22, internal2: 23, total: 45 },
  ], className: 'Class B' },
  { id: 'student-3', firstName: 'Aditya', lastName: 'Kumar', email: 'aditya.kumar@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/3/100/100', department: 'Civil Engineering', lastLogin: '2024-07-28T15:10:00Z', currentSemester: 5, attendance: 95, previousSemesterGpa: 9.3, gpaHistory: { sem1: 9.0, sem2: 9.2, sem3: 9.5, sem4: 9.3, sem5: 9.6 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 24, internal2: 25, total: 49 },
    { subject: 'Operating Systems', internal1: 23, internal2: 24, total: 47 },
    { subject: 'Database Management', internal1: 25, internal2: 25, total: 50 },
    { subject: 'Computer Networks', internal1: 22, internal2: 23, total: 45 },
    { subject: 'Software Engineering', internal1: 25, internal2: 24, total: 49 },
    { subject: 'Artificial Intelligence', internal1: 24, internal2: 25, total: 49 },
    { subject: 'Web Technologies', internal1: 25, internal2: 25, total: 50 },
  ], className: 'Class C' },
  { id: 'student-4', firstName: 'Vihaan', lastName: 'Das', email: 'vihaan.das@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/4/100/100', department: 'Electrical Engineering', lastLogin: '2024-07-29T09:05:00Z', currentSemester: 5, attendance: 85, previousSemesterGpa: 8.4, gpaHistory: { sem1: 8.1, sem2: 8.3, sem3: 7.9, sem4: 8.4, sem5: 8.2 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 20, internal2: 21, total: 41 },
    { subject: 'Operating Systems', internal1: 19, internal2: 20, total: 39 },
    { subject: 'Database Management', internal1: 21, internal2: 22, total: 43 },
    { subject: 'Computer Networks', internal1: 18, internal2: 19, total: 37 },
    { subject: 'Software Engineering', internal1: 22, internal2: 23, total: 45 },
    { subject: 'Artificial Intelligence', internal1: 20, internal2: 21, total: 41 },
    { subject: 'Web Technologies', internal1: 23, internal2: 24, total: 47 },
  ], className: 'Class A' },
  { id: 'student-5', firstName: 'Arjun', lastName: 'Mehta', email: 'arjun.mehta@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/5/100/100', department: 'Computer Science', lastLogin: '2024-07-27T18:00:00Z', currentSemester: 5, attendance: 91, previousSemesterGpa: 9.1, gpaHistory: { sem1: 8.7, sem2: 8.9, sem3: 9.0, sem4: 9.1, sem5: 8.8 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 23, internal2: 24, total: 47 },
    { subject: 'Operating Systems', internal1: 22, internal2: 23, total: 45 },
    { subject: 'Database Management', internal1: 24, internal2: 25, total: 49 },
    { subject: 'Computer Networks', internal1: 21, internal2: 22, total: 43 },
    { subject: 'Software Engineering', internal1: 23, internal2: 24, total: 47 },
    { subject: 'Artificial Intelligence', internal1: 23, internal2: 23, total: 46 },
    { subject: 'Web Technologies', internal1: 24, internal2: 25, total: 49 },
  ], className: 'Class D' },
  { id: 'student-6', firstName: 'Sai', lastName: 'Joshi', email: 'sai.joshi@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/6/100/100', department: 'Information Technology', lastLogin: '2024-07-29T14:20:00Z', currentSemester: 5, attendance: 78, previousSemesterGpa: 8.0, gpaHistory: { sem1: 7.5, sem2: 7.2, sem3: 7.8, sem4: 8.0, sem5: 7.9 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 15, internal2: 18, total: 33 },
    { subject: 'Operating Systems', internal1: 16, internal2: 19, total: 35 },
    { subject: 'Database Management', internal1: 17, internal2: 20, total: 37 },
    { subject: 'Computer Networks', internal1: 14, internal2: 17, total: 31 },
    { subject: 'Software Engineering', internal1: 18, internal2: 20, total: 38 },
    { subject: 'Artificial Intelligence', internal1: 16, internal2: 18, total: 34 },
    { subject: 'Web Technologies', internal1: 20, internal2: 21, total: 41 },
  ], className: 'Class B' },
  { id: 'student-7', firstName: 'Reyansh', lastName: 'Patel', email: 'reyansh.patel@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/7/100/100', department: 'Computer Science', lastLogin: '2024-07-29T08:45:00Z', currentSemester: 5, attendance: 98, previousSemesterGpa: 9.7, gpaHistory: { sem1: 9.2, sem2: 9.4, sem3: 9.6, sem4: 9.7, sem5: 9.8 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 25, internal2: 25, total: 50 },
    { subject: 'Operating Systems', internal1: 24, internal2: 25, total: 49 },
    { subject: 'Database Management', internal1: 25, internal2: 25, total: 50 },
    { subject: 'Computer Networks', internal1: 23, internal2: 24, total: 47 },
    { subject: 'Software Engineering', internal1: 25, internal2: 25, total: 50 },
    { subject: 'Artificial Intelligence', internal1: 25, internal2: 24, total: 49 },
    { subject: 'Web Technologies', internal1: 25, internal2: 25, total: 50 },
  ], className: 'Class E' },
  { id: 'student-8', firstName: 'Ayaan', lastName: 'Gupta', email: 'ayaan.gupta@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/8/100/100', department: 'Mechanical Engineering', lastLogin: '2024-07-26T12:00:00Z', currentSemester: 5, attendance: 82, previousSemesterGpa: 8.5, gpaHistory: { sem1: 7.9, sem2: 8.1, sem3: 8.3, sem4: 8.5, sem5: 8.0 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 19, internal2: 20, total: 39 },
    { subject: 'Operating Systems', internal1: 18, internal2: 21, total: 39 },
    { subject: 'Database Management', internal1: 20, internal2: 22, total: 42 },
    { subject: 'Computer Networks', internal1: 17, internal2: 18, total: 35 },
    { subject: 'Software Engineering', internal1: 21, internal2: 22, total: 43 },
    { subject: 'Artificial Intelligence', internal1: 19, internal2: 20, total: 39 },
    { subject: 'Web Technologies', internal1: 22, internal2: 22, total: 44 },
  ], className: 'Class C' },
  { id: 'student-9', firstName: 'Krishna', lastName: 'Reddy', email: 'krishna.reddy@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/9/100/100', department: 'Civil Engineering', lastLogin: '2024-07-28T20:00:00Z', currentSemester: 5, attendance: 93, previousSemesterGpa: 8.9, gpaHistory: { sem1: 8.8, sem2: 9.0, sem3: 8.7, sem4: 8.9, sem5: 9.1 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 22, internal2: 23, total: 45 },
    { subject: 'Operating Systems', internal1: 21, internal2: 24, total: 45 },
    { subject: 'Database Management', internal1: 23, internal2: 23, total: 46 },
    { subject: 'Computer Networks', internal1: 20, internal2: 21, total: 41 },
    { subject: 'Software Engineering', internal1: 24, internal2: 24, total: 48 },
    { subject: 'Artificial Intelligence', internal1: 22, internal2: 22, total: 44 },
    { subject: 'Web Technologies', internal1: 25, internal2: 24, total: 49 },
  ], className: 'Class F' },
  { id: 'student-10', firstName: 'Ishaan', lastName: 'Nair', email: 'ishaan.nair@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/10/100/100', department: 'Electrical Engineering', lastLogin: '2024-07-29T13:00:00Z', currentSemester: 5, attendance: 89, previousSemesterGpa: 8.7, gpaHistory: { sem1: 8.4, sem2: 8.6, sem3: 8.9, sem4: 8.7, sem5: 8.5 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 21, internal2: 22, total: 43 },
    { subject: 'Operating Systems', internal1: 20, internal2: 21, total: 41 },
    { subject: 'Database Management', internal1: 22, internal2: 23, total: 45 },
    { subject: 'Computer Networks', internal1: 19, internal2: 20, total: 39 },
    { subject: 'Software Engineering', internal1: 23, internal2: 23, total: 46 },
    { subject: 'Artificial Intelligence', internal1: 21, internal2: 22, total: 43 },
    { subject: 'Web Technologies', internal1: 24, internal2: 24, total: 48 },
  ], className: 'Class D' },
  { id: 'student-11', firstName: 'Yasharth', lastName: 'Yash', email: 'yash@example.com', role: 'student', photoURL: 'https://picsum.photos/seed/11/100/100', department: 'Information Technology', lastLogin: '2024-07-29T13:00:00Z', currentSemester: 5, attendance: 95, previousSemesterGpa: 9.4, gpaHistory: { sem1: 9.1, sem2: 9.3, sem3: 9.2, sem4: 9.4, sem5: 9.5 }, marks: [
    { subject: 'Data Structures & Algo.', internal1: 24, internal2: 24, total: 48 },
    { subject: 'Operating Systems', internal1: 23, internal2: 23, total: 46 },
    { subject: 'Database Management', internal1: 25, internal2: 24, total: 49 },
    { subject: 'Computer Networks', internal1: 22, internal2: 22, total: 44 },
    { subject: 'Software Engineering', internal1: 24, internal2: 25, total: 49 },
    { subject: 'Artificial Intelligence', internal1: 23, internal2: 24, total: 47 },
    { subject: 'Web Technologies', internal1: 25, internal2: 25, total: 50 },
  ], className: 'Class G' },

  ...generateStudents(400, 12),

  // Teachers
  { id: 'teacher-1', firstName: 'Priya', lastName: 'Rao', email: 'priya.rao@example.com', role: 'teacher', photoURL: 'https://picsum.photos/seed/412/100/100', department: 'Computer Science', lastLogin: '2024-07-29T09:15:00Z' },
  { id: 'teacher-2', firstName: 'Ananya', lastName: 'Iyer', email: 'ananya.iyer@example.com', role: 'teacher', photoURL: 'https://picsum.photos/seed/413/100/100', department: 'Mechanical Engineering', lastLogin: '2024-07-28T16:45:00Z' },

  // Parents (linking to students)
  { id: 'parent-1', firstName: 'Rohan', lastName: 'Sharma', email: 'rohan.sharma@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/414/100/100', studentId: 'student-1', lastLogin: '2024-07-29T18:00:00Z' },
  { id: 'parent-2', firstName: 'Amit', lastName: 'Singh', email: 'amit.singh@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/415/100/100', studentId: 'student-2', lastLogin: '2024-07-28T19:00:00Z' },
  { id: 'parent-3', firstName: 'Rajesh', lastName: 'Kumar', email: 'rajesh.kumar@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/416/100/100', studentId: 'student-3', lastLogin: '2024-07-27T21:00:00Z' },
  { id: 'parent-4', firstName: 'Sanjay', lastName: 'Das', email: 'sanjay.das@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/417/100/100', studentId: 'student-4', lastLogin: '2024-07-29T19:30:00Z' },
  { id: 'parent-5', firstName: 'Vikram', lastName: 'Mehta', email: 'vikram.mehta@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/418/100/100', studentId: 'student-5', lastLogin: '2024-07-29T20:15:00Z' },
  { id: 'parent-6', firstName: 'Girish', lastName: 'Joshi', email: 'girish.joshi@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/419/100/100', studentId: 'student-6' },
  { id: 'parent-7', firstName: 'Harish', lastName: 'Patel', email: 'harish.patel@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/420/100/100', studentId: 'student-7' },
  { id: 'parent-8', firstName: 'Manoj', lastName: 'Gupta', email: 'manoj.gupta@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/421/100/100', studentId: 'student-8' },
  { id: 'parent-9', firstName: 'Suresh', lastName: 'Reddy', email: 'suresh.reddy@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/422/100/100', studentId: 'student-9' },
  { id: 'parent-10', firstName: 'Deepak', lastName: 'Nair', email: 'deepak.nair@example.com', role: 'parent', photoURL: 'https://picsum.photos/seed/423/100/100', studentId: 'student-10' },

  // Admin
  { id: 'admin-1', firstName: 'Admin', lastName: 'User', email: 'admin@example.com', role: 'admin', photoURL: 'https://picsum.photos/seed/424/100/100', department: 'Administration', lastLogin: '2024-07-29T09:00:00Z' },
];

    
