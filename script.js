
let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let result = document.getElementById("result");

    result.innerHTML = "Thank you! Your form is submitted.";

    form.reset();

});
