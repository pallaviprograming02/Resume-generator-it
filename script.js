const form = document.getElementById('resume-form');
const preview = document.getElementById('resume-content');
const clearButton = document.getElementById('clear-button');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  generateResume();
});

clearButton.addEventListener('click', function () {
  form.reset();
  preview.innerHTML = '<p class="hint">Fill the form and click Generate Resume.</p>';
});

function generateResume() {
  const name = document.getElementById('fullName').value.trim();
  const jobTitle = document.getElementById('jobTitle').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const summary = document.getElementById('summary').value.trim();
  const skills = document.getElementById('skills').value.trim();
  const experience = document.getElementById('experience').value.trim();
  const education = document.getElementById('education').value.trim();

  const skillItems = skills
    .split(',')
    .map(skill => skill.trim())
    .filter(Boolean);

  const experienceHtml = experience
    .split('\n')
    .filter(line => line.trim())
    .map(line => `<li>${escapeHtml(line)}</li>`)
    .join('');

  const educationHtml = education
    .split('\n')
    .filter(line => line.trim())
    .map(line => `<li>${escapeHtml(line)}</li>`)
    .join('');

  preview.innerHTML = `
    <div class="resume-name">${escapeHtml(name || 'Your Name')}</div>
    <p class="resume-title">${escapeHtml(jobTitle || 'Your Title')}</p>
    <p class="resume-contact">${escapeHtml(contact || 'Contact information')}</p>
    ${summary ? `<div class="resume-section"><h3>Professional Summary</h3><p>${escapeHtml(summary)}</p></div>` : ''}
    ${skillItems.length ? `<div class="resume-section"><h3>Skills</h3><ul>${skillItems.map(skill => `<li>${escapeHtml(skill)}</li>`).join('')}</ul></div>` : ''}
    ${experienceHtml ? `<div class="resume-section"><h3>Experience</h3><ul>${experienceHtml}</ul></div>` : ''}
    ${educationHtml ? `<div class="resume-section"><h3>Education</h3><ul>${educationHtml}</ul></div>` : ''}
  `;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
