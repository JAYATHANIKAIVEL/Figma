# Ex09 Event Registration Web Application
## Date:04-12-2026

## AIM:
To design, develop and deploy a web application for event registration.

## DESIGN STEPS:

### Step 1:
Create a new frame.

### Step 2:
Select any one preset size of your choice.

### Step 3:
Select the shapes you need.

### Step 4:
Import images as needed.

### Step 5:
Create pages based on your need and link them.

### Step 6:

Validate the HTML and CSS code.

### Step 6:

Publish the website in the given URL.

## DESIGN TOOL:
Figma

## CODE:
### index.html
```

<!DOCTYPE html>
<html>
<head>
    <title>Event Registration</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>

    <div class="container">

        <h1>College Tech Fest 2026</h1>

        <p class="description">
            Join us for an exciting college tech event!
        </p>

        <div class="event-details">
            <p>Date: 20 December 2026</p>
            <p>Venue: College Auditorium</p>
        </div>

        <form id="registrationForm">

            <label>Full Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required>

            <label>E-mail</label>
            <input type="email" class="form-control" placeholder="Enter your email" required>

            <label>Phone</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number" required>

            <button type="submit" class="btn btn-primary w-100">
                Register
            </button>

        </form>

        <p id="message"></p>

    </div>

    <script src="script.js"></script>

</body>
</html>
```

### style.css
```

body {
    font-family: Arial, sans-serif;
    background-color: white;
}

.container {
    width: 100%;
    max-width: 1000px;
    margin: 40px auto;
    padding: 40px;
}

h1 {
    text-align: center;
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 35px;
}

.description {
    text-align: center;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 25px;
}

.event-details {
    text-align: center;
    font-size: 18px;
    font-weight: bold;
    line-height: 10px;
    margin-bottom: 35px;
}

form {
    width: 360px;
    margin-left: 150px;
}

label {
    display: block;
    font-size: 18px;
    font-weight: bold;
    margin-top: 18px;
    margin-bottom: 8px;
}

.form-control {
    height: 40px;
    background-color: #eeeeee;
    border: none;
    border-radius: 0;
    margin-bottom: 12px;
}

button {
    margin-top: 10px;
    height: 40px;
    font-size: 17px !important;
}

#message {
    margin-left: 150px;
    margin-top: 15px;
    color: green;
    font-weight: bold;
}
```

### script.js
```

document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerHTML =
        "Registration Successful!";

    this.reset();

});
```

## OUTPUT:
<img width="1842" height="904" alt="image" src="https://github.com/user-attachments/assets/bbb3787d-ec08-44f7-8c54-f32bf75d6fe6" />


## RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
