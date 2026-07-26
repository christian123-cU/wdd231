// course.js — renders course cards with filter buttons, credit total, and modal details

const courses = [
  {
    subject: 'CSE', number: 110, title: 'Introduction to Programming',
    credits: 2, completed: true,
    certificate: 'Web and Computer Programming',
    description: 'An introduction to the basic concepts of programming using JavaScript, including variables, loops, conditionals, and functions.',
    technology: ['JavaScript']
  },
  {
    subject: 'WDD', number: 130, title: 'Web Fundamentals',
    credits: 2, completed: true,
    certificate: 'Web and Computer Programming',
    description: 'An introduction to the World Wide Web and web development, covering the fundamentals of HTML and CSS.',
    technology: ['HTML', 'CSS']
  },
  {
    subject: 'CSE', number: 111, title: 'Programming with Functions',
    credits: 2, completed: false,
    certificate: 'Web and Computer Programming',
    description: 'A continuation of CSE 110, focusing on writing programs using functions, error handling, and file input/output.',
    technology: ['JavaScript']
  },
  {
    subject: 'CSE', number: 210, title: 'Programming with Classes',
    credits: 2, completed: false,
    certificate: 'Web and Computer Programming',
    description: 'An introduction to object-oriented programming using classes, inheritance, and encapsulation.',
    technology: ['C#']
  },
  {
    subject: 'WDD', number: 131, title: 'Dynamic Web Fundamentals',
    credits: 2, completed: true,
    certificate: 'Web and Computer Programming',
    description: 'An introduction to client-side web development using JavaScript to create dynamic, interactive web pages.',
    technology: ['HTML', 'CSS', 'JavaScript']
  },
  {
    subject: 'WDD', number: 231, title: 'Frontend Web Development I',
    credits: 2, completed: false,
    certificate: 'Web and Computer Programming',
    description: 'An introduction to responsive design principles and frontend frameworks for building modern, mobile-friendly websites.',
    technology: ['HTML', 'CSS', 'JavaScript']
  },
];

const courseContainer = document.querySelector('#course-cards');
const creditTotal     = document.querySelector('#credit-total');
const courseDetails   = document.querySelector('#course-details');

function displayCourses(filter) {
  // Filter the array
  const filtered = filter === 'WDD'
    ? courses.filter(c => c.subject === 'WDD')
    : filter === 'CSE'
      ? courses.filter(c => c.subject === 'CSE')
      : [...courses];

  // Total credits using reduce — shown ABOVE the cards
  const total = filtered.reduce((sum, c) => sum + c.credits, 0);
  creditTotal.textContent = `The total number of course listed below is ${total}`;

  // Render cards — completed gets a checkmark, not-completed gets terracotta style
  courseContainer.innerHTML = '';
  filtered.forEach(course => {
    const courseDiv = document.createElement('div');
    courseDiv.className = `course-card ${course.completed ? 'completed' : 'not-completed'}`;
    courseDiv.textContent = `${course.completed ? '✓ ' : ''}${course.subject} ${course.number}`;

    // Open the modal with this course's details when clicked
    courseDiv.addEventListener('click', () => {
      displayCourseDetails(course);
    });

    courseContainer.appendChild(courseDiv);
  });
}

// Builds and opens the modal for a single course
function displayCourseDetails(course) {
  courseDetails.innerHTML = `
    <button id="closeModal" aria-label="Close">❌</button>
    <h2>${course.subject} ${course.number}</h2>
    <h3>${course.title}</h3>
    <p><strong>Credits</strong>: ${course.credits}</p>
    <p><strong>Certificate</strong>: ${course.certificate}</p>
    <p>${course.description}</p>
    <p><strong>Technologies</strong>: ${course.technology.join(', ')}</p>
  `;

  courseDetails.showModal();

  const closeModal = document.querySelector('#closeModal');
  closeModal.addEventListener('click', () => {
    courseDetails.close();
  });

  // Close when clicking outside the modal content (on the backdrop)
  courseDetails.addEventListener('click', (event) => {
    if (event.target === courseDetails) {
      courseDetails.close();
    }
  });
}

// Initial display — all courses
displayCourses('ALL');

// Active button helper
function setActive(activeId) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === activeId);
  });
}

// Button listeners
document.querySelector('#btn-all').addEventListener('click', () => {
  setActive('btn-all');
  displayCourses('ALL');
});
document.querySelector('#btn-cse').addEventListener('click', () => {
  setActive('btn-cse');
  displayCourses('CSE');
});
document.querySelector('#btn-wdd').addEventListener('click', () => {
  setActive('btn-wdd');
  displayCourses('WDD');
});
