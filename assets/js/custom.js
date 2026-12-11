
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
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
