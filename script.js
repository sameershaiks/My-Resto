function highlight(strings, ...values) {
  return strings.map((str, i) =>
    str + (values[i] ? `<mark>${values[i]}</mark>` : "")
  ).join("");
}
const skills = [
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Node.js",
  "Express",
  "MongoDB"
];

const skillsHTML = `
  <div class="skills-list">
    <h2>My Skills</h2>
    <ul>
      ${skills.map(skill => `<li>${highlight`${skill}`}</li>`).join("")}
    </ul>
  </div>
`;
document.getElementById("skills-container").innerHTML = skillsHTML;