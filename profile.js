const signup = document.querySelector('#newProfile');
const display = document.querySelector('#existingProfile');

const bhName = localStorage.getItem('bhName');

if (bhName === null) {
  signup.className = "block";

  const submitBtn = document.querySelector('#newProfile input[type=submit]');
  submitBtn.addEventListener("click", () => createProfile());

} else {
  display.className = "block";

  const name = document.querySelector('#myName');
  name.innerHTML = localStorage.getItem('bhName');

  const email = document.querySelector('#myEmail');
  email.innerHTML = localStorage.getItem('bhEmail');

  const phone = document.querySelector('#myPhone');
  phone.innerHTML = localStorage.getItem('bhPhone');

  const deleteBtn = document.querySelector('#existingProfile button');
  deleteBtn.addEventListener("click", () => {
    localStorage.removeItem("bhName");
    localStorage.removeItem("bhEmail");
    localStorage.removeItem("bhPhone");
    window.location.reload();
  })

}

function createProfile() {
  const name = document.querySelector('#name');
  const email = document.querySelector('#email');
  const phone = document.querySelector('#phone');

  if (!name.value || !email.value || !phone.value) {
    console.log('fill out the form');
  } else {
    localStorage.setItem('bhName', name.value);
    localStorage.setItem('bhEmail', email.value);
    localStorage.setItem('bhPhone', phone.value);

    window.location.reload();
  }
}

 