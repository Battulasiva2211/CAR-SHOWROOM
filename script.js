
function searchCars() {
    let input = document.getElementById("search")
        .value.toLowerCase();

    let cars = document.querySelectorAll(".car-card");

    cars.forEach(function(car) {
        let name = car.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            car.style.display = "block";
        } else {
            car.style.display = "none";
        }
    });
}

function bookCar(carName) {
    let name = prompt("Enter your name:");

    if (name && name.trim() !== "") {
        alert(
            "Thank you " + name +
            "! Your test drive request for " +
            carName + " has been received."
        );
    } else {
        alert("Please enter your name.");
    }
}
