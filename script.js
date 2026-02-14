// Simulate available networks (SSID and Channel)
const networks = [
    { ssid: "School_WiFi_1", channel: 6 },
    { ssid: "Library_Network", channel: 11 },
    { ssid: "Classroom_1", channel: 1 },
    { ssid: "Admin_Network", channel: 5 }
];

// Simulate connected devices
const devices = [
    { name: "Student Laptop 1", ip: "192.168.1.2" },
    { name: "Teacher Tablet", ip: "192.168.1.3" },
    { name: "Admin PC", ip: "192.168.1.4" }
];

// Update the available networks list
const networkList = document.getElementById("network-list");
networks.forEach(network => {
    const li = document.createElement("li");
    li.textContent = `${network.ssid} (Channel: ${network.channel})`;
    networkList.appendChild(li);
});

// Handle Wi-Fi Settings Form submission
const wifiForm = document.getElementById("wifi-form");
wifiForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const ssid = document.getElementById("ssid").value;
    const password = document.getElementById("password").value;

    alert(`Network SSID: ${ssid}\nPassword: ${password}\nSettings Saved!`);

    // Clear the form after submission
    wifiForm.reset();
});

// Update the devices list
const deviceList = document.getElementById("device-list");
devices.forEach(device => {
    const li = document.createElement("li");
    li.textContent = `${device.name} - IP: ${device.ip}`;
    deviceList.appendChild(li);
});

// Toggle Network Status (Active/Inactive)
const toggleStatusButton = document.getElementById("toggle-status");
const networkStatus = document.getElementById("network-status");

toggleStatusButton.addEventListener("click", function() {
    if (networkStatus.textContent === "Network is currently inactive.") {
        networkStatus.textContent = "Network is currently active.";
        toggleStatusButton.textContent = "Deactivate Network";
        toggleStatusButton.classList.add("active");
    } else {
        networkStatus.textContent = "Network is currently inactive.";
        toggleStatusButton.textContent = "Activate Network";
        toggleStatusButton.classList.remove("active");
    }
});