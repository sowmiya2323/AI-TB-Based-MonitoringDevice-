

let currentUser = "";
let doseStatus = "Pending";
let healthRecord = "No records submitted.";

// LOGIN FUNCTION
function login() {
    let name = document.getElementById("username").value.trim();
    let role = document.getElementById("role").value;

    if (name === "") {
        document.getElementById("error").innerText =
            "Please enter your name.";
        return;
    }

    currentUser = name;

    document.querySelector(".hero").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("features").style.display = "none";
    document.getElementById("login").style.display = "none";

    if (role === "patient") {
        document.getElementById("patientDashboard").style.display = "block";
        document.getElementById("patientName").innerText =
            "Welcome, " + name;
    }

    else if (role === "doctor") {
        document.getElementById("doctorDashboard").style.display = "block";
        document.getElementById("doctorDose").innerText =
            "Dose status: " + doseStatus;
        document.getElementById("doctorHealth").innerText =
            healthRecord;
    }

    else if (role === "family") {
        document.getElementById("familyDashboard").style.display = "block";
        document.getElementById("familyDose").innerText =
            "Dose status: " + doseStatus;
        document.getElementById("familyHealth").innerText =
            healthRecord;
    }
}

// MEDICINE TRACKING
function markDose() {
    doseStatus = "Taken ✓";

    document.getElementById("doseStatus").innerText = doseStatus;
    document.getElementById("doctorDose").innerText =
        "Dose status: " + doseStatus;
    document.getElementById("familyDose").innerText =
        "Dose status: " + doseStatus;

    alert("Medicine dose marked as taken!");
}

// HEALTH RECORD
function saveHealth() {
    let temp = document.getElementById("temperature").value;

    if (temp === "" || Number(temp) < 25 || Number(temp) > 45) {
        document.getElementById("healthMessage").innerText =
            "Please enter a valid temperature.";
        return;
    }

    healthRecord = "Recorded temperature: " + temp + " °C";

    document.getElementById("healthMessage").innerText =
        "Health record saved successfully!";

    document.getElementById("doctorHealth").innerText = healthRecord;
    document.getElementById("familyHealth").innerText = healthRecord;
}

// LOGOUT FUNCTION
function logout() {
    document.querySelector(".hero").style.display = "block";
    document.getElementById("about").style.display = "block";
    document.getElementById("features").style.display = "block";
    document.getElementById("login").style.display = "block";

    document.getElementById("patientDashboard").style.display = "none";
    document.getElementById("doctorDashboard").style.display = "none";
    document.getElementById("familyDashboard").style.display = "none";

    document.getElementById("username").value = "";
    document.getElementById("error").innerText = "";
}
