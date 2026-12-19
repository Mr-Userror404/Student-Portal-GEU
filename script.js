// STUDENT PORTAL - MAIN JAVASCRIPT

// 1. Mobile Navigation Menu Toggle
function toggleMenu() {
  var nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}

// 2. Highlight Current Day in Timetable (if on timetable.html)
window.onload = function () {
  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var todayName = days[new Date().getDay()];
  var todayRow = document.getElementById("day-" + todayName);

  if (todayRow) {
    todayRow.classList.add("today-row");
  }

  var todayLabel = document.getElementById("todayLabel");
  if (todayLabel) {
    todayLabel.textContent = "Today is " + todayName;
  }
};

// 3. Search and Filter Courses (on courses.html)
function filterCourses() {
  var searchText = document.getElementById("courseSearch").value.toLowerCase();
  var typeFilter = document.getElementById("courseType").value;
  var cards = document.getElementsByClassName("course-card");
  var visibleCount = 0;

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var title = card.getAttribute("data-name").toLowerCase();
    var code = card.getAttribute("data-code").toLowerCase();
    var type = card.getAttribute("data-type");

    var matchesSearch = title.indexOf(searchText) !== -1 || code.indexOf(searchText) !== -1;
    var matchesType = (typeFilter === "all") || (type === typeFilter);

    if (matchesSearch && matchesType) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  }

  var noResult = document.getElementById("noCoursesMsg");
  if (noResult) {
    noResult.style.display = (visibleCount === 0) ? "block" : "none";
  }
}

// 4. Timetable Query Form Validation (on timetable.html)
function validateQueryForm(event) {
  event.preventDefault(); // Stop page from reloading

  // Get form values
  var name = document.getElementById("studentName").value.trim();
  var roll = document.getElementById("rollNo").value.trim();
  var email = document.getElementById("studentEmail").value.trim();
  var day = document.getElementById("queryDay").value;
  var message = document.getElementById("queryMsg").value.trim();

  // Clear previous errors
  document.getElementById("nameError").textContent = "";
  document.getElementById("rollError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("dayError").textContent = "";
  document.getElementById("msgError").textContent = "";
  document.getElementById("formSuccess").style.display = "none";

  var isValid = true;

  // Check Name
  if (name === "" || name.length < 3) {
    document.getElementById("nameError").textContent = "Please enter your full name (at least 3 characters).";
    isValid = false;
  }

  // Check Roll Number (numbers only, at least 5 digits)
  var rollPattern = /^[0-9]{5,10}$/;
  if (!rollPattern.test(roll)) {
    document.getElementById("rollError").textContent = "Please enter a valid University Roll Number (5 to 10 digits).";
    isValid = false;
  }

  // Check Email format
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address (e.g., student@geu.ac.in).";
    isValid = false;
  }

  // Check Day selection
  if (day === "") {
    document.getElementById("dayError").textContent = "Please select the day related to your query.";
    isValid = false;
  }

  // Check Message
  if (message.length < 10) {
    document.getElementById("msgError").textContent = "Please describe your timetable query (at least 10 characters).";
    isValid = false;
  }

  // If all checks pass, show success message
  if (isValid) {
    document.getElementById("formSuccess").style.display = "block";
    document.getElementById("timetableForm").reset();
  }
}
