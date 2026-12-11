
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  if (!form) return;
  const submitButton = document.getElementById("submitButton");
  const clearButton = document.getElementById("clearButton");
  const result = document.getElementById("formResult");
  const phone = document.getElementById("phone");


  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const address = document.getElementById("address");

  const ratings = [
    document.getElementById("rating1"),
    document.getElementById("rating2"),
    document.getElementById("rating3")
  ];


  ratings.forEach(function (rating) {
    rating.addEventListener("input", function () {
      document.getElementById(rating.id + "Value").textContent =
        rating.value;
    });
  });


  phone.addEventListener("input", function () {

    let digits = phone.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
      digits = digits.substring(3);
    } else if (digits.startsWith("8")) {
      digits = digits.substring(1);
    }

    digits = digits.substring(0, 8);

    let formatted = "+370";

    if (digits.length > 0) {
      formatted += " " + digits.substring(0, 3);
    }

    if (digits.length > 3) {
      formatted += " " + digits.substring(3);
    }

    phone.value = formatted;
    validateForm();
  });


  function validateField(field) {

    const error = field.parentElement.querySelector(".error-message");
    let message = "";
    const value = field.value.trim();

    if (value === "") {
      message = "This field is required.";
    } else if (
      (field === firstName || field === lastName) &&
      !/^[A-Za-zÀ-ž\s'-]+$/.test(value)
    ) {
      message = "Please enter letters only.";
    } else if (
      field === email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      message = "Please enter a valid email address.";
    } else if (
      field === phone &&
      !/^\+370 6\d{2} \d{5}$/.test(value)
    ) {
      message = "Use the format +370 6XX XXXXX.";
    }

    error.textContent = message;
    field.classList.toggle("invalid", message !== "");
    field.classList.toggle("valid", message === "" && value !== "");

    return message === "";
  }


  function validateForm() {

    const fields = [firstName, lastName, email, phone, address];

    let valid = true;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        valid = false;
      }
    });

    ratings.forEach(function (rating) {
      const value = Number(rating.value);

      if (value < 1 || value > 10) {
        valid = false;
      }
    });

    submitButton.disabled = !valid;

    return valid;
  }


  [firstName, lastName, email, address].forEach(function (field) {
    field.addEventListener("input", validateForm);
    field.addEventListener("blur", validateForm);
  });

  ratings.forEach(function (rating) {
    rating.addEventListener("input", validateForm);
  });

 
  form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!validateForm()) {
      return;
    }

 
    const formData = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim(),
      phone: phone.value,
      address: address.value.trim(),
      ratings: {
        design: Number(ratings[0].value),
        usability: Number(ratings[1].value),
        experience: Number(ratings[2].value)
      }
    };

    const average = (
      formData.ratings.design +
      formData.ratings.usability +
      formData.ratings.experience
    ) / 3;

    formData.averageRating = Number(average.toFixed(2));


    console.log(formData);


    result.innerHTML = `
      <h3>Submitted information</h3>
      <p>First name: ${escapeHTML(formData.firstName)}</p>
      <p>Last name: ${escapeHTML(formData.lastName)}</p>
      <p>Email: ${escapeHTML(formData.email)}</p>
      <p>Phone number: ${escapeHTML(formData.phone)}</p>
      <p>Address: ${escapeHTML(formData.address)}</p>
      <p>Design rating: ${formData.ratings.design}</p>
      <p>Usability rating: ${formData.ratings.usability}</p>
      <p>Experience rating: ${formData.ratings.experience}</p>
      <p>Average rating: ${formData.averageRating}</p>
    `;

  });


  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (character) {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];
    });
  }


  clearButton.addEventListener("click", function () {

    form.reset();

    result.innerHTML = "";

    document.querySelectorAll(".error-message").forEach(function (error) {
      error.textContent = "";
    });

    document.querySelectorAll(".form-control").forEach(function (field) {
      field.classList.remove("invalid", "valid");
    });

    ratings.forEach(function (rating) {
      document.getElementById(rating.id + "Value").textContent =
        rating.value;
    });

    phone.value = "";

    submitButton.disabled = true;

  });


  submitButton.disabled = true;

});


document.addEventListener("DOMContentLoaded", function () {

  const skills = [
    { name: "HTML", status: "Planned", xp: 40 },
    { name: "CSS", status: "Planned", xp: 50 },
    { name: "JavaScript", status: "In Progress", xp: 60 },
    { name: "Responsive Design", status: "In Progress", xp: 55 },
    { name: "MATLAB", status: "Completed", xp: 70 },
    { name: "GitHub", status: "Completed", xp: 65 }
  ];
const savedStatuses = localStorage.getItem("skillStatuses");

if (savedStatuses) {
  const statuses = JSON.parse(savedStatuses);

  skills.forEach(function (skill, index) {
    if (statuses[index]) {
      skill.status = statuses[index];
    }
  });
}

  function renderSkills() {

    const planned = document.getElementById("plannedSkills");
    const inProgress = document.getElementById("inProgressSkills");
    const completed = document.getElementById("completedSkillsList");

    planned.innerHTML = "";
    inProgress.innerHTML = "";
    completed.innerHTML = "";

    skills.forEach(function (skill, index) {

      const card = document.createElement("div");
      card.className = "skill-card";

      card.innerHTML = `
        <h5>${skill.name}</h5>

        <span class="skill-status">${skill.status}</span>
        <span class="skill-xp">${skill.xp} XP</span>

        <select class="skill-select" data-index="${index}">
          <option value="Planned" ${skill.status === "Planned" ? "selected" : ""}>Planned</option>
          <option value="In Progress" ${skill.status === "In Progress" ? "selected" : ""}>In Progress</option>
          <option value="Completed" ${skill.status === "Completed" ? "selected" : ""}>Completed</option>
        </select>
      `;

      if (skill.status === "Planned") {
        planned.appendChild(card);
      } else if (skill.status === "In Progress") {
        inProgress.appendChild(card);
      } else {
        completed.appendChild(card);
      }

    });

  }

  function updateProgress() {

    const completedSkills = skills.filter(function (skill) {
      return skill.status === "Completed";
    });

    const totalXP = completedSkills.reduce(function (sum, skill) {
      return sum + skill.xp;
    }, 0);

    const totalSkills = skills.length;
    const completedCount = completedSkills.length;
    const completionRate = Math.round(
      (completedCount / totalSkills) * 100
    );

    let level;
    let rank;
    let currentThreshold;
    let nextThreshold;

    if (totalXP >= 300) {
      level = 4;
      rank = "Professional";
      currentThreshold = 300;
      nextThreshold = 300;
    } else if (totalXP >= 150) {
      level = 3;
      rank = "Specialist";
      currentThreshold = 150;
      nextThreshold = 300;
    } else if (totalXP >= 50) {
      level = 2;
      rank = "Trainee";
      currentThreshold = 50;
      nextThreshold = 150;
    } else {
      level = 1;
      rank = "Beginner";
      currentThreshold = 0;
      nextThreshold = 50;
    }

    const progress = level === 4
      ? 100
      : ((totalXP - currentThreshold) /
         (nextThreshold - currentThreshold)) * 100;

    document.getElementById("totalXP").textContent = totalXP + " XP";
    document.getElementById("currentLevel").textContent = "Level " + level;
    document.getElementById("currentRank").textContent = rank;

    document.getElementById("totalSkills").textContent = totalSkills;
    document.getElementById("completedSkills").textContent = completedCount;
    document.getElementById("completionRate").textContent = completionRate + "%";

    document.getElementById("progressTitle").textContent =
      level === 4 ? "Maximum Level Reached" : "Progress to Level " + (level + 1);

    document.getElementById("xpText").textContent =
      level === 4 ? totalXP + " XP" : totalXP + " / " + nextThreshold + " XP";

    document.getElementById("xpFill").style.width = progress + "%";

  }

  document.addEventListener("change", function (event) {

    if (event.target.classList.contains("skill-select")) {

      const index = Number(event.target.dataset.index);

     skills[index].status = event.target.value;

const statuses = skills.map(function (skill) {
  return skill.status;
});

localStorage.setItem("skillStatuses", JSON.stringify(statuses));

renderSkills();
updateProgress();

    }

  });

  renderSkills();
  updateProgress();

});
