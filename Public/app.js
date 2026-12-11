
function selectGrade(grade) {
  document.getElementById("gradeTitle").textContent =
    "Grade " + grade + " Learning Dashboard";

  document.getElementById("dashboard").innerHTML = `
    <h3>Grade ${grade}</h3>
    <button onclick="showMessage('Notes')">Study Notes</button>
    <button onclick="showMessage('Practice')">Practice Questions</button>
    <button onclick="showMessage('Revision')">Exam Revision</button>
    <button onclick="showMessage('Subjects')">Subjects</button>
  `;
}

function showMessage(section) {
  document.getElementById("dashboard").innerHTML +=
    `<p>${section} section selected. Learning materials coming soon.</p>`;
}
