let courses = [
  "MERN Stack Development",
  "Web Development",
  "Database Management",
  "Cloud Computing"
];

// 1. Display the number of available courses
console.log("Number of available courses:", courses.length);

// 2. Add a new course "Data Structures" to the array
courses.push("Data Structures");

// 3. Display the updated course array
console.log("Updated courses array:", courses);

// 4. Check whether "MERN Stack Development" is present in the array
let isMernPresent = courses.includes("MERN Stack Development");
console.log('Is "MERN Stack Development" present?:', isMernPresent);
