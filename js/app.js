const courses = [
    {
        id: 1,
        title: "HTML & CSS Foundations",
        category: "web-development",
        level: "beginner",
        duration: "12 hours",
        price: "$9.99",
        description: "Master semantic HTML5, the CSS box model, Flexbox, and CSS Grid by building real-world responsive layouts.",
        image: "images/html-css-foundations.jpg"
    },
    {
        id: 2,
        title: "JavaScript Essentials",
        category: "web-development",
        level: "beginner",
        duration: "18 hours",
        price: "$19.99",
        description: "Understand variables, functions, DOM manipulation, and event handling to make your web pages interactive.",
        image: "images/javascript-essentials.jpg"
    },
    {
        id: 3,
        title: "Responsive Web Design",
        category: "design",
        level: "intermediate",
        duration: "10 hours",
        price: "$15.00",
        description: "Design fluid layouts, mobile-first media queries, and scalable typography that adapt to any screen.",
        image: "images/responsive-web-design.png"
    },
    {
        id: 4,
        title: "Git & GitHub Basics",
        category: "developer-tools",
        level: "beginner",
        duration: "6 hours",
        price: "Free",
        description: "Track your code history, manage commits, undo mistakes safely, and collaborate using GitHub repositories.",
        image: "images/git-github-basics.webp"
    }
];

const courseListContainer = document.getElementById("course-list-container");

// 1. Define the reusable render function
function renderCourses(list) {
    courseListContainer.innerHTML = "";
         const enrolledCourses = localStorage.getItem("enrolledCourses");
         let enrolledArray = enrolledCourses ? JSON.parse(enrolledCourses) : [];
        

    if (list.length === 0) {
        courseListContainer.innerHTML = `<p class="no-results">No courses found matching your criteria.</p>`;
        return;
    }

    for (const course of list) {
        const isEnrolled = enrolledArray.includes(String(course.id));
        

        const courseCard = document.createElement("article");
        courseCard.classList.add("course-card");

        courseCard.innerHTML = `
            <figure class="card-image-container">
                <img src="${course.image}" alt="${course.title}">
            </figure>
            <span class="course-badge">${course.category}</span>
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span class="course-level">${course.level}</span>
                <span class="course-duration">${course.duration}</span>
            </div>
            <div class="course-footer">
                <span class="course-price">${course.price}</span>
                ${isEnrolled ? `<span class="enrolled-badge">Enrolled</span>` : `<a href="#" class="enroll-button" data-id="${course.id}">Enroll Now</a>`}
            </div>
        `;

        courseListContainer.appendChild(courseCard);
    }
}

// 2. Initial render when the page first loads
renderCourses(courses);

// 1. Grab all the inputs once
const searchInput = document.getElementById("search");
const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
const levelRadios = document.querySelectorAll('input[name="level"]');

// 2. The Master Filter Function
function applyFilters() {
    // A. Read the current search text
    const searchTerm = searchInput.value.toLowerCase().trim();

    // B. Read which categories are currently checked
    const activeCategories = Array.from(categoryCheckboxes)
        .filter(box => box.checked)
        .map(box => box.value);

    // C. Read which level is currently checked
    const activeLevelRadio = document.querySelector('input[name="level"]:checked');
    const activeLevel = activeLevelRadio ? activeLevelRadio.value : "";

    // D. Filter the courses array through all three gates (AND logic)
    const filtered = courses.filter(course => {
        // Gate 1: Search match
        const matchesSearch = course.title.toLowerCase().includes(searchTerm) || 
                              course.description.toLowerCase().includes(searchTerm);
        
        // Gate 2: Category match
        const matchesCategory = activeCategories.length === 0 || 
                                activeCategories.includes(course.category);
        
        // Gate 3: Level match
        const matchesLevel = activeLevel === "" || 
                             course.level === activeLevel;

        // The course must pass ALL gates to be displayed
        return matchesSearch && matchesCategory && matchesLevel;
    });

    // E. Re-render the screen with the combined result
    renderCourses(filtered);
}

// 3. Attach the Master Filter to all inputs
searchInput.addEventListener("input", applyFilters);

categoryCheckboxes.forEach(box => {
    box.addEventListener("change", applyFilters);
});

levelRadios.forEach(radio => {
    radio.addEventListener("change", applyFilters);
});

// Grab the form element
const filterForm = document.querySelector(".sidebar form");

// Listen for the form submission (Enter key or clicking the Search button)
filterForm.addEventListener("submit", (e) => {
    // 1. Stop the browser from refreshing the page!
    e.preventDefault();
    
    // 2. Apply the filters based on whatever is currently typed/checked
    applyFilters();
});

courseListContainer.addEventListener("click", (e) => {
    // Check if the clicked element was an enroll button
    if (e.target.classList.contains("enroll-button")) {
        e.preventDefault(); // Stop the link from jumping to the top of the page
        
        // 1. Get the course ID from the button's data attribute
        const courseId = e.target.dataset.id;
        
        // YOUR TURN: Write the logic below to:
        // 2. Retrieve the existing "enrolledCourses" string from localStorage using localStorage.getItem()
        const enrolledCourses = localStorage.getItem("enrolledCourses");
        // 3. Parse it into an array (if it's null, default to an empty array [])
        let enrolledArray = enrolledCourses ? JSON.parse(enrolledCourses) : [];
        // 4. Push the new courseId into the array (if it isn't already in there)
        if (!enrolledArray.includes(courseId)) {
            enrolledArray.push(courseId);
        }
        // 5. Stringify the updated array and save it back using localStorage.setItem()
        localStorage.setItem("enrolledCourses", JSON.stringify(enrolledArray));

        console.log("Saved to localStorage:", localStorage.getItem("enrolledCourses"));
       

        // 6. Instantly redraw the screen to reflect the new state!
        applyFilters();
    }
});

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const nav = document.querySelector(".nav");

mobileMenuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    mobileMenuBtn.classList.toggle("open");
});




