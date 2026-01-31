 const currentUser = JSON.parse(localStorage.getItem('currentUser'));
let resumes = JSON.parse(localStorage.getItem('resumes')) || [];

const resumeList = document.getElementById('resumeList');

function renderResumes(){
  resumeList.innerHTML = '';

  const userResumes = resumes.filter(r => r.user === currentUser.username);

  if(userResumes.length === 0){
    resumeList.innerHTML = '<p class="text-center">No resumes found. <a href="resume-form.html">Create one</a>.</p>';
    return;
  }

  userResumes.forEach(resume => {
    const card = document.createElement('div');
    card.classList.add('resume-card');

    card.innerHTML = `
      <h4>${resume.fullName}</h4>
      <p><strong>Email:</strong> ${resume.email} | <strong>Phone:</strong> ${resume.phone}</p>
      <p><strong>Education:</strong> ${resume.education}</p>
      <p><strong>Experience:</strong> ${resume.experience}</p>
      <p><strong>Skills:</strong> ${resume.skills}</p>
      <p><strong>Languages:</strong> ${resume.languages}</p>
      <p><strong>Summary:</strong> ${resume.summary}</p>
      <button class="btn btn-sm btn-warning editBtn" data-id="${resume.id}">Edit</button>
      <button class="btn btn-sm btn-danger deleteBtn" data-id="${resume.id}">Delete</button>
    `;
    resumeList.appendChild(card);
  });

  document.querySelectorAll('.editBtn').forEach(btn => {
    btn.addEventListener('click', function(){
      const id = this.dataset.id;
      const resumeToEdit = resumes.find(r => r.id == id);
      localStorage.setItem('editResume', JSON.stringify(resumeToEdit));
      window.location.href = 'resume-form.html';
    });
  });

  document.querySelectorAll('.deleteBtn').forEach(btn => {
    btn.addEventListener('click', function(){
      const id = this.dataset.id;
      if(confirm('Are you sure you want to delete this resume?')){
        resumes = resumes.filter(r => r.id != id);
        localStorage.setItem('resumes', JSON.stringify(resumes));
        renderResumes();
      }
    });
  });
}

renderResumes();