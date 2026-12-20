
const currentStudent = JSON.parse(
    sessionStorage.getItem("loggedInStudent")
);

if (
    window.location.pathname.endsWith("index.html") &&
    !currentStudent
) {
    window.location.href = "login.html";
}

const courses = {

    "HTML & CSS": {
        description: "Learn how to create and design websites.",
        lessons: [
            "Introduction to HTML",
            "HTML Tags and Elements",
            "Introduction to CSS",
            "CSS Colors and Styling",
            "Create Your First Website"
        ]
    },

    "JavaScript": {
        description: "Learn programming and website interactivity.",
        lessons: [
            "Introduction to JavaScript",
            "Variables and Data Types",
            "Operators",
            "Functions",
            "DOM Manipulation"
        ]
    },

    "Python": {
        description: "Learn Python programming from basics.",
        lessons: [
            "Introduction to Python",
            "Variables",
            "Data Types",
            "Loops",
            "Functions"
        ]
    },

    "Java": {
        description: "Learn Java and object-oriented programming.",
        lessons: [
            "Introduction to Java",
            "Variables and Data Types",
            "Conditional Statements",
            "Loops",
            "Classes and Objects"
        ]
    }
};


// ==================================
// 2. SAVE AND LOAD COURSE PROGRESS
// ==================================

let completedLessons = JSON.parse(
    localStorage.getItem("smartProgress")
) || {};

let currentCourse = "";


// ==================================
// 3. START COURSE
// ==================================

function startCourse(courseName) {

    currentCourse = courseName;

    const course = courses[courseName];

    document.getElementById("courseDetails").style.display = "block";

    document.getElementById("courseTitle").innerText = courseName;

    document.getElementById("courseDescription").innerText =
        course.description;

    showLessons();

    document.getElementById("courseDetails").scrollIntoView({
        behavior: "smooth"
    });
}


// ==================================
// 4. DISPLAY LESSONS
// ==================================

function showLessons() {

    const course = courses[currentCourse];

    const lessonList = document.getElementById("lessonList");

    lessonList.innerHTML = "";

    if (!completedLessons[currentCourse]) {
        completedLessons[currentCourse] = [];
    }

    course.lessons.forEach((lesson, index) => {

        const completed =
            completedLessons[currentCourse].includes(index);

        lessonList.innerHTML += `
            <div class="lesson ${completed ? "completed" : ""}">

                <span>
                    ${completed ? "✅" : "📘"} ${lesson}
                </span>

                <button onclick="completeLesson(${index})">
                    ${completed ? "Completed" : "Mark Complete"}
                </button>

            </div>
        `;
    });

    updateProgress();
}


// ==================================
// 5. COMPLETE LESSON
// ==================================

function completeLesson(index) {

    if (!completedLessons[currentCourse]) {
        completedLessons[currentCourse] = [];
    }

    if (!completedLessons[currentCourse].includes(index)) {

        completedLessons[currentCourse].push(index);

    }

    localStorage.setItem(
        "smartProgress",
        JSON.stringify(completedLessons)
    );

    showLessons();

    updateDashboard();
}


// ==================================
// 6. UPDATE COURSE PROGRESS
// ==================================

function updateProgress() {

    const total = courses[currentCourse].lessons.length;

    const completed = completedLessons[currentCourse].length;

    const percentage = Math.round(
        (completed / total) * 100
    );

    document.getElementById("courseProgress").innerText =
        "Progress: " + percentage + "%";
}


// ==================================
// 7. CLOSE COURSE
// ==================================

function closeCourse() {

    document.getElementById("courseDetails").style.display = "none";

}


// ==================================
// 8. ASSIGNMENT DATA
// ==================================

let assignments = JSON.parse(
    localStorage.getItem("smartAssignments")
) || [

    {
        name: "HTML Portfolio",
        date: "2026-12-25",
        submitted: false
    },

    {
        name: "CSS Design",
        date: "2026-12-22",
        submitted: true
    },

    {
        name: "JavaScript Basics",
        date: "2026-12-28",
        submitted: false
    }

];


// ==================================
// 9. DISPLAY ASSIGNMENTS
// ==================================

function displayAssignments() {

    const list = document.getElementById("assignmentList");

    if (!list) return;

    list.innerHTML = "";

    assignments.forEach((assignment, index) => {

        list.innerHTML += `
            <div class="assignment-item ${
                assignment.submitted ? "submitted" : "pending"
            }">

                <div>

                    <h3>${assignment.name}</h3>

                    <p>Due Date: ${assignment.date}</p>

                    <p class="status">
                        ${
                            assignment.submitted
                            ? "✅ Submitted"
                            : "⏳ Pending"
                        }
                    </p>

                </div>

                ${
                    assignment.submitted
                    ? ""
                    : `<button onclick="submitAssignment(${index})">
                        Submit
                    </button>`
                }

            </div>
        `;
    });

    updateDashboard();
}


// ==================================
// 10. ADD ASSIGNMENT
// ==================================

function addAssignment() {

    const name = document.getElementById("assignmentName").value.trim();

    const date = document.getElementById("assignmentDate").value;

    if (name === "" || date === "") {

        alert("Please enter assignment name and date!");

        return;
    }

    assignments.push({

        name: name,
        date: date,
        submitted: false

    });

    saveAssignments();

    document.getElementById("assignmentName").value = "";

    document.getElementById("assignmentDate").value = "";

    displayAssignments();

    alert("Assignment added successfully!");

}


// ==================================
// 11. SUBMIT ASSIGNMENT
// ==================================

function submitAssignment(index) {

    assignments[index].submitted = true;

    saveAssignments();

    displayAssignments();

    alert("Assignment submitted successfully!");

}


// ==================================
// 12. SAVE ASSIGNMENTS
// ==================================

function saveAssignments() {

    localStorage.setItem(
        "smartAssignments",
        JSON.stringify(assignments)
    );

}


// ==================================
// 13. UPDATE DASHBOARD
// ==================================

function updateDashboard() {

    let totalLessons = 0;

    let completedCount = 0;

    let finishedCourses = 0;

    const progressList =
        document.getElementById("courseProgressList");

    for (let courseName in courses) {

        const total = courses[courseName].lessons.length;

        const completed =
            completedLessons[courseName]?.length || 0;

        totalLessons += total;

        completedCount += completed;

        const percentage = Math.round(
            (completed / total) * 100
        );

        if (completed === total) {
            finishedCourses++;
        }

        if (progressList) {

            progressList.innerHTML += `
                <p>${courseName} - ${percentage}%</p>

                <progress value="${percentage}" max="100"></progress>
            `;

        }
    }

    const overall = Math.round(
        (completedCount / totalLessons) * 100
    );

    const percentageElement =
        document.getElementById("overallPercentage");

    const barElement =
        document.getElementById("overallBar");

    const completedElement =
        document.getElementById("completedCourses");

    const totalElement =
        document.getElementById("totalCourses");

    const pendingElement =
        document.getElementById("pendingAssignments");

    if (percentageElement) {
        percentageElement.innerText = overall + "%";
    }

    if (barElement) {
        barElement.value = overall;
    }

    if (completedElement) {
        completedElement.innerText = finishedCourses;
    }

    if (totalElement) {
        totalElement.innerText = Object.keys(courses).length;
    }

    if (pendingElement) {
        pendingElement.innerText =
            assignments.filter(a => !a.submitted).length;
    }
}


// ==================================
// 14. LOAD DATA WHEN PAGE OPENS
// ==================================

displayAssignments();

updateDashboard();

function displayStudent() {

    const student = JSON.parse(
        sessionStorage.getItem("loggedInStudent")
    );

    const nameElement = document.getElementById("studentName");
    const emailElement = document.getElementById("studentEmail");

    if (student && nameElement && emailElement) {

        nameElement.innerText = student.name;
        emailElement.innerText = student.email;

    }
}

displayStudent();

function logout() {

    sessionStorage.removeItem("loggedInStudent");

    alert("Logged out successfully!");

    window.location.href = "login.html";

}
function showWelcomeMessage() {

    const student = JSON.parse(
        sessionStorage.getItem("loggedInStudent")
    );

    if (student) {
        document.getElementById("welcomeMessage").innerText =
            "Welcome, " + student.name + "!";
    }
}

showWelcomeMessage();