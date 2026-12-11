

const content = document.getElementById("content");

function selectGrade(grade) {
  content.innerHTML = `
    <h2>Grade ${grade} Learning Centre</h2>
    <p>Select a subject to begin learning.</p>
    <div class="subjects">
      ${["Mathematics", "English", "Science", "Social Science", "ICT", "Business Studies"].map(subject =>
        `<button onclick="openSubject('${subject}', ${grade})">${subject}</button>`
      ).join("")}
    </div>
  `;
}

function openSubject(subject, grade) {
  content.innerHTML = `
    <h2>${subject}</h2>
    <h3>Grade ${grade}</h3>
    <p>Welcome to your learning materials.</p>
    <p>Notes, lessons and practice activities will appear here.</p>
    <button onclick="selectGrade(${grade})">Back to Subjects</button>
  `;
}
