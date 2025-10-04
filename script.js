// ===== Carousel Logic =====
let slideIndex = 0;
const slide = document.getElementById("carouselSlide");
const ratingsContainer = document.getElementById("ratings");

if (slide && ratingsContainer) {
  const totalSlides = slide.children.length;
  for (let i = 0; i < totalSlides; i++) {
    slide.children[i].style.minWidth = "100vw";

    // Create rating per image
    const ratingDiv = document.createElement("div");
    ratingDiv.classList.add("rating");
    ratingDiv.dataset.index = i;

    for (let j = 0; j < 5; j++) {
      const star = document.createElement("span");
      star.classList.add("star");
      star.innerHTML = "&#9733;";
      ratingDiv.appendChild(star);
    }
    ratingsContainer.appendChild(ratingDiv);
  }
  showRating();
}

function moveSlide(n) {
  const totalSlides = slide.children.length;
  slideIndex = (slideIndex + n + totalSlides) % totalSlides;
  slide.style.transform = `translateX(-${slideIndex * 100}vw)`;
  showRating();
}

function showRating() {
  document.querySelectorAll(".rating").forEach(r => r.classList.remove("active"));
  const rating = document.querySelector(`.rating[data-index='${slideIndex}']`);
  if (rating) rating.classList.add("active");
}

// ===== Star Ratings =====
document.addEventListener("click", e => {
  if (e.target.classList.contains("star")) {
    const stars = [...e.target.parentElement.querySelectorAll(".star")];
    const index = stars.indexOf(e.target);
    const isSelected = e.target.classList.contains("selected");

    stars.forEach(s => s.classList.remove("selected"));
    if (!isSelected) {
      for (let i = 0; i <= index; i++) stars[i].classList.add("selected");
    }
  }
});


// ===== Form Validation =====
const form = document.getElementById("registrationForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;
    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("contact").value.trim();
    let gender = document.getElementById("gender").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (!/^[A-Za-z ]+$/.test(name)) {
      document.getElementById("nameError").innerText = "Invalid name";
      valid = false;
    }
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      document.getElementById("emailError").innerText = "Invalid email";
      valid = false;
    }
    if (!/^[0-9]{10}$/.test(contact)) {
      document.getElementById("contactError").innerText = "Must be 10 digits";
      valid = false;
    }
    if (gender === "") {
      document.getElementById("genderError").innerText = "Select gender";
      valid = false;
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{6,}$/.test(password)) {
      document.getElementById("passwordError").innerText = "Weak password";
      valid = false;
    }
    if (password !== confirmPassword) {
      document.getElementById("confirmError").innerText = "Passwords don't match";
      valid = false;
    }
    if (valid) {
      alert("🎉 Registration Successful!");
      form.reset();
    }
  });
}
