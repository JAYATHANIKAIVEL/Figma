
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerHTML =
        "Registration Successful!";

    this.reset();

});
