/* =========================================================
   FLOODGUARD AI - JAVASCRIPT
========================================================= */


/* =========================================================
   1. PAGE NAVIGATION
========================================================= */

function showSection(sectionId) {

    // Hide all sections
    const sections = document.querySelectorAll(".page-section");

    sections.forEach(section => {
        section.classList.remove("active-section");
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }

    // Update active sidebar button
    const buttons = document.querySelectorAll(".nav-btn");

    buttons.forEach(button => {
        button.classList.remove("active");
    });

    buttons.forEach(button => {

        const text = button.innerText.toLowerCase();

        if (
            (sectionId === "dashboard" && text.includes("dashboard")) ||
            (sectionId === "prediction" && text.includes("prediction")) ||
            (sectionId === "simulator" && text.includes("simulator")) ||
            (sectionId === "drainage" && text.includes("drainage")) ||
            (sectionId === "map-section" && text.includes("map")) ||
            (sectionId === "reports" && text.includes("reports")) ||
            (sectionId === "routes" && text.includes("routes")) ||
            (sectionId === "authority" && text.includes("authority"))
        ) {
            button.classList.add("active");
        }
    });

    // Fix Leaflet map size when map page opens
    if (sectionId === "map-section" && map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================================
   2. CURRENT DATE
========================================================= */

function updateDate() {

    const dateElement = document.getElementById("currentDate");

    if (!dateElement) return;

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    dateElement.innerText =
        now.toLocaleDateString("en-IN", options) +
        " • Live Civic Flood Monitoring";
}

updateDate();


/* =========================================================
   3. FLOOD PREDICTION
========================================================= */

function predictFlood() {

    const rainfall =
        Number(document.getElementById("rainfallInput").value);

    const water =
        Number(document.getElementById("waterInput").value);

    const drainage =
        Number(document.getElementById("drainageInput").value);

    const soil =
        Number(document.getElementById("soilInput").value);


    /*
        DEMO RISK CALCULATION

        This is a prototype rule-based system.
        Later it can be replaced with a real ML model.
    */

    let score = 0;


    // Rainfall
    if (rainfall >= 200) {
        score += 35;
    }
    else if (rainfall >= 150) {
        score += 28;
    }
    else if (rainfall >= 100) {
        score += 20;
    }
    else if (rainfall >= 50) {
        score += 10;
    }


    // Water level
    if (water >= 6) {
        score += 30;
    }
    else if (water >= 4.5) {
        score += 25;
    }
    else if (water >= 3) {
        score += 15;
    }
    else if (water >= 2) {
        score += 8;
    }


    // Drainage stress
    if (drainage >= 90) {
        score += 25;
    }
    else if (drainage >= 75) {
        score += 20;
    }
    else if (drainage >= 50) {
        score += 12;
    }
    else {
        score += 5;
    }


    // Soil moisture
    if (soil >= 90) {
        score += 15;
    }
    else if (soil >= 75) {
        score += 10;
    }
    else if (soil >= 50) {
        score += 5;
    }


    // Maximum 100
    score = Math.min(score, 100);


    let risk;
    let icon;
    let message;


    if (score >= 80) {

        risk = "CRITICAL RISK";
        icon = "🚨";

        message =
            "Extreme conditions detected. Immediate civic action and evacuation preparedness are recommended.";

    }
    else if (score >= 60) {

        risk = "HIGH RISK";
        icon = "🔴";

        message =
            "Current conditions indicate a high possibility of flooding. Authorities should prepare emergency response.";

    }
    else if (score >= 35) {

        risk = "MODERATE RISK";
        icon = "🟠";

        message =
            "Flood conditions are developing. Continue monitoring rainfall, water levels and drainage.";

    }
    else {

        risk = "LOW RISK";
        icon = "🟢";

        message =
            "Current environmental conditions show relatively low flood risk.";

    }


    // Update UI

    document.getElementById("predictionIcon").innerText = icon;

    document.getElementById("predictionResult").innerText = risk;

    document.getElementById("predictionScore").innerText =
        score + "%";

    document.getElementById("predictionMessage").innerText =
        message;


    // Change result color

    const result =
        document.getElementById("predictionResult");

    if (score >= 80) {

        result.style.color = "#e5484d";

    }
    else if (score >= 60) {

        result.style.color = "#ed7d2f";

    }
    else if (score >= 35) {

        result.style.color = "#e6a700";

    }
    else {

        result.style.color = "#16a36a";

    }


    // Update dashboard values

    document.getElementById("riskScore").innerText =
        score + "%";

    document.getElementById("riskBar").style.width =
        score + "%";

    document.getElementById("riskLevel").innerText =
        risk.replace(" RISK", "");


    // Update dashboard environmental cards

    document.getElementById("rainfallValue").innerText =
        rainfall + " mm";

    document.getElementById("waterLevelValue").innerText =
        water + " m";

    document.getElementById("drainageValue").innerText =
        drainage + "%";


    alert(
        "Flood analysis completed!\n\n" +
        "Risk: " + risk +
        "\nProbability: " + score + "%"
    );
}


/* =========================================================
   4. WHAT-IF SIMULATOR
========================================================= */

function updateSliderValues() {

    const rain =
        document.getElementById("rainSlider").value;

    const water =
        document.getElementById("waterSlider").value;

    const drain =
        document.getElementById("drainSlider").value;

    const soil =
        document.getElementById("soilSlider").value;


    document.getElementById("rainSliderValue").innerText =
        rain;

    document.getElementById("waterSliderValue").innerText =
        water;

    document.getElementById("drainSliderValue").innerText =
        drain;

    document.getElementById("soilSliderValue").innerText =
        soil;
}


/* Run simulation */

function runSimulation() {

    const rainfall =
        Number(document.getElementById("rainSlider").value);

    const water =
        Number(document.getElementById("waterSlider").value);

    const drainage =
        Number(document.getElementById("drainSlider").value);

    const soil =
        Number(document.getElementById("soilSlider").value);


    let score = 0;


    // Rainfall contribution

    score += (rainfall / 300) * 35;


    // Water contribution

    score += (water / 8) * 30;


    // Drainage contribution

    score += (drainage / 100) * 25;


    // Soil contribution

    score += (soil / 100) * 10;


    score = Math.round(Math.min(score, 100));


    let status;
    let icon;
    let message;


    if (score >= 80) {

        status = "CRITICAL";
        icon = "🔴";

        message =
            "Severe flooding is likely. Immediate evacuation preparation, drainage intervention and emergency response are recommended.";

    }
    else if (score >= 60) {

        status = "HIGH";
        icon = "🟠";

        message =
            "Flood risk is increasing significantly. Clearing stressed drainage zones could reduce the expected impact.";

    }
    else if (score >= 35) {

        status = "MODERATE";
        icon = "🟡";

        message =
            "Moderate flood conditions may develop. Continue monitoring rainfall and water levels.";

    }
    else {

        status = "LOW";
        icon = "🟢";

        message =
            "The simulated conditions indicate relatively low flood risk.";

    }


    // Update result

    document.getElementById("simulationRisk").innerText =
        icon + " " + status;

    document.getElementById("simulationScore").innerText =
        score;

    document.getElementById("simulatedStatus").innerText =
        icon + " " + status;

    document.getElementById("simulationMessage").innerText =
        message;


    /*
        EXTRA AI INSIGHT
    */

    if (drainage >= 85 && rainfall >= 150) {

        document.getElementById("simulationMessage").innerText =
            "⚠️ Drainage stress + heavy rainfall create a high overflow possibility. AI recommends clearing the most stressed drainage zone first.";

    }
    else if (water >= 6) {

        document.getElementById("simulationMessage").innerText =
            "🌊 Water level is reaching a critical threshold. Prepare evacuation routes and emergency shelters.";

    }
    else if (rainfall >= 200) {

        document.getElementById("simulationMessage").innerText =
            "🌧️ Extreme rainfall scenario detected. Early warning should be issued before water levels peak.";

    }

}


/* =========================================================
   5. CITIZEN REPORT
========================================================= */

function submitReport() {

    const location =
        document.getElementById("reportLocation").value;

    const depth =
        document.getElementById("waterDepth").value;

    const description =
        document.getElementById("reportDescription").value;


    if (location.trim() === "") {

        alert("Please enter the location.");

        return;
    }


    if (description.trim() === "") {

        alert("Please describe the problem.");

        return;
    }


    const verification =
        document.getElementById("verificationResult");


    // Simulated AI verification

    verification.innerHTML = `

        <div class="verification-icon">
            🤖
        </div>

        <h3 style="color:#16a36a;">
            ✓ Report Verified
        </h3>

        <p>
            AI cross-check completed successfully.
        </p>

        <div style="
            margin-top:15px;
            padding:12px;
            background:#e9f8f1;
            border-radius:8px;
        ">

            <strong>
                AI Confidence: 91%
            </strong>

            <br>

            <span style="
                font-size:10px;
                color:#667085;
            ">
                Possible waterlogging detected at
                ${location}.
            </span>

        </div>

        <div style="
            margin-top:12px;
            font-size:11px;
            color:#344054;
        ">

            💧 Water depth: ${depth}

        </div>

    `;


    alert(
        "Citizen report submitted successfully!"
    );
}


/* =========================================================
   6. AUTHORITY ACTION
========================================================= */

function completeAction(button) {

    button.innerText = "✓ Completed";

    button.style.background = "#16a36a";

    button.disabled = true;

    button.style.cursor = "default";


    // Create notification

    const notification =
        document.createElement("div");

    notification.innerText =
        "✓ Civic action successfully recorded.";

    notification.style.position = "fixed";

    notification.style.bottom = "25px";

    notification.style.right = "25px";

    notification.style.background = "#16a36a";

    notification.style.color = "white";

    notification.style.padding = "13px 18px";

    notification.style.borderRadius = "8px";

    notification.style.fontSize = "12px";

    notification.style.fontWeight = "bold";

    notification.style.zIndex = "9999";

    notification.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.2)";


    document.body.appendChild(notification);


    setTimeout(() => {

        notification.remove();

    }, 3000);

}


/* =========================================================
   7. LOCATION CHANGE
========================================================= */

const locationSelect =
    document.getElementById("locationSelect");


locationSelect.addEventListener(
    "change",
    function () {

        const location = this.value;


        /*
            Demo location data.
            Later this can come from an API.
        */

        const locationData = {

            "Chennai": {
                rainfall: 142,
                water: 4.8,
                drainage: 82
            },

            "Coimbatore": {
                rainfall: 78,
                water: 3.1,
                drainage: 51
            },

            "Cuddalore": {
                rainfall: 168,
                water: 5.2,
                drainage: 88
            },

            "Madurai": {
                rainfall: 64,
                water: 2.8,
                drainage: 42
            },

            "Trichy": {
                rainfall: 102,
                water: 3.9,
                drainage: 65
            }

        };


        const data =
            locationData[location];


        if (!data) return;


        document.getElementById("rainfallValue").innerText =
            data.rainfall + " mm";

        document.getElementById("waterLevelValue").innerText =
            data.water + " m";

        document.getElementById("drainageValue").innerText =
            data.drainage + "%";


        // Update prediction inputs too

        document.getElementById("rainfallInput").value =
            data.rainfall;

        document.getElementById("waterInput").value =
            data.water;

        document.getElementById("drainageInput").value =
            data.drainage;


        alert(
            "Location changed to " + location +
            ". Environmental data updated."
        );

    }
);


/* =========================================================
   8. LEAFLET MAP
========================================================= */

let map;


function initializeMap() {

    // Chennai coordinates

    map = L.map("map").setView(
        [13.0827, 80.2707],
        11
    );


    // OpenStreetMap

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; OpenStreetMap contributors'
        }
    ).addTo(map);


    /* =====================================================
       FLOOD RISK ZONES
    ===================================================== */

    const zones = [

        {
            name: "Zone 1 - Low Risk",
            position: [13.0827, 80.2707],
            risk: "Low",
            color: "#16a36a"
        },

        {
            name: "Zone 2 - Moderate Risk",
            position: [13.0674, 80.2376],
            risk: "Moderate",
            color: "#e6a700"
        },

        {
            name: "Zone 3 - High Risk",
            position: [13.1143, 80.2871],
            risk: "High",
            color: "#ed7d2f"
        },

        {
            name: "Zone 4 - Critical Risk",
            position: [13.0475, 80.2209],
            risk: "Critical",
            color: "#e5484d"
        }

    ];


    zones.forEach(zone => {

        L.circle(
            zone.position,
            {
                color: zone.color,
                fillColor: zone.color,
                fillOpacity: 0.25,
                radius: 1200
            }
        )
        .addTo(map)
        .bindPopup(`
            <strong>${zone.name}</strong>
            <br>
            Flood Risk: ${zone.risk}
            <br>
            <br>
            🧠 AI monitoring active
        `);

    });


    /* =====================================================
       DRAINAGE BLOCKAGE
    ===================================================== */

    L.marker([13.0475, 80.2209])
        .addTo(map)
        .bindPopup(`
            <strong>🚧 Drainage Stress</strong>
            <br>
            Zone 4
            <br>
            Stress: 94%
            <br>
            Possible overflow: 45 min
        `);


    /* =====================================================
       HOSPITAL
    ===================================================== */

    L.marker([13.0674, 80.2376])
        .addTo(map)
        .bindPopup(`
            <strong>🏥 Emergency Hospital</strong>
            <br>
            Emergency response available
        `);


    /* =====================================================
       SHELTER
    ===================================================== */

    L.marker([13.1143, 80.2871])
        .addTo(map)
        .bindPopup(`
            <strong>🏠 Emergency Shelter A</strong>
            <br>
            Capacity: 500 people
        `);

}


/* =========================================================
   9. INITIALIZE MAP AFTER PAGE LOAD
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        initializeMap();

        updateSliderValues();

    }
);


/* =========================================================
   10. NOTIFICATION BUTTON
========================================================= */

const notificationButton =
    document.querySelector(".notification-btn");


if (notificationButton) {

    notificationButton.addEventListener(
        "click",
        function () {

            alert(
                "🚨 ACTIVE ALERTS\n\n" +
                "1. Heavy rainfall expected\n" +
                "2. Zone 4 drainage stress detected\n" +
                "3. Water level rising rapidly"
            );

        }
    );

}


/* =========================================================
   11. DEMO LIVE DATA UPDATE
========================================================= */

function simulateLiveUpdate() {

    const waterElement =
        document.getElementById("waterLevelValue");

    if (!waterElement) return;


    let current =
        parseFloat(waterElement.innerText);


    // Random small increase

    const increase =
        (Math.random() * 0.08).toFixed(2);


    current =
        current + Number(increase);


    waterElement.innerText =
        current.toFixed(2) + " m";

}


/*
    Update water level every 15 seconds.

    This is DEMO data.
*/

setInterval(
    simulateLiveUpdate,
    15000
);


/* =========================================================
   END OF FLOODGUARD AI
========================================================= */