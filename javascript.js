const form = document.querySelector(".form");

form.addEventListener("input", (e) => {
    if (!e.target.matches("input")) return;

    const thisInputText = e.target;
    const getErrorId = thisInputText.dataset.error;
    const errorDiv = document.querySelector(`#${getErrorId}`);

    if (getErrorId === "error-confirm"){
        const password = document.querySelector("#password");
        if (thisInputText.value !== password.value) {
            errorDiv.textContent = "Passwords do not match";
        } else {
            errorDiv.textContent = "";
        }
    }

    if (!thisInputText.validity.valid) {
        errorDiv.textContent = thisInputText.validationMessage;
    } else {
        errorDiv.textContent = "";
    }


});



form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (form.checkValidity()) {
    console.log("All inputs are valid! You can submit.");
   
  } else {
    console.log("Some inputs are invalid!");
  };
});