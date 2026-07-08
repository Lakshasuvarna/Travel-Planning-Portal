let trips = JSON.parse(localStorage.getItem("trips")) || [];

displayTrips();

function addTrip() {

    let destination = document.getElementById("destination").value.trim();
    let date = document.getElementById("date").value;
    let budget = document.getElementById("budget").value;
    let transport = document.getElementById("transport").value;
    let hotel = document.getElementById("hotel").value;

    if(destination === "" || date === "" || budget === ""){
        alert("Please fill all the fields!");
        return;
    }

    let trip = {
        destination,
        date,
        budget,
        transport,
        hotel
    };

    trips.push(trip);

    saveTrips();

    displayTrips();

    document.getElementById("destination").value = "";
    document.getElementById("date").value = "";
    document.getElementById("budget").value = "";
}

function displayTrips(){

    let tripList = document.getElementById("tripList");

    tripList.innerHTML = "";

    trips.forEach((trip,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        <div>
        <strong>📍 ${trip.destination}</strong><br>
        📅 ${trip.date}<br>
        💰 ₹${trip.budget}<br>
        ${trip.transport}<br>
        ${trip.hotel}
        </div>

        <button onclick="deleteTrip(${index})">Delete</button>
        `;

        tripList.appendChild(li);

    });

}

function deleteTrip(index){

    trips.splice(index,1);

    saveTrips();

    displayTrips();

}

function saveTrips(){

    localStorage.setItem("trips",JSON.stringify(trips));

}