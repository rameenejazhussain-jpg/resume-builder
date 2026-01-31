const resumeForm = document.getElementById('resumeForm');
const currentUser = JSON.parse(localStorage.getItem('currentUser'));

resumeForm.addEventListener('submit', function(e){
  e.preventDefault();

  let resumes = JSON.parse(localStorage.getItem('resumes')) || [];

  const newResume = {
    id: Date.now(),
    user: currentUser.username,
    fullName: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    education: document.getElementById('education').value,
    experience: document.getElementById('experience').value,
    skills: document.getElementById('skills').value,
    languages: document.getElementById('languages').value,
    summary: document.getElementById('summary').value
  };

  resumes.push(newResume);
  localStorage.setItem('resumes', JSON.stringify(resumes));

  alert('Resume saved successfully!');
  window.location.href = 'resume-preview.html';
});