// =================================================================
//  ADDRESS FIX - main app logic
//  Sections: 1) Firebase setup  2) Map setup  3) Save correction
//            4) Load & display saved corrections
// =================================================================


// -----------------------------------------------------------------
// 1) FIREBASE SETUP
// -----------------------------------------------------------------
// This config connects your app to YOUR Firebase project.
// (Copied from your Firebase console -> Project settings -> Web app)
const firebaseConfig = {
  apiKey: "AIzaSyC_bcII_0TQxNxH4DQXM-RxcVBS2plukgY",
  authDomain: "address-fix-b58dc.firebaseapp.com",
  projectId: "address-fix-b58dc",
  storageBucket: "address-fix-b58dc.firebasestorage.app",
  messagingSenderId: "293069581796",
  appId: "1:293069581796:web:c77ac5e792332feb162bf1"
};

// Start Firebase using the config above
firebase.initializeApp(firebaseConfig);

// "db" is our connection to Firestore (the database).
// We'll use this everywhere we need to save or read data.
const db = firebase.firestore();

// The name of the "table" (called a collection in Firestore)
// where all our corrections will be stored.
const CORRECTIONS_COLLECTION = "corrections";


// -----------------------------------------------------------------
// 2) MAP SETUP
// -----------------------------------------------------------------

// TODO: change these to YOUR street's coordinates.
// Get them from Google Maps: right-click your location -> click
// the lat/lng numbers that pop up to copy them.
const START_LAT = 13.0827;
const START_LNG = 80.2707;

const map = L.map('map').setView([START_LAT, START_LNG], 17);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 19
}).addTo(map);

// Variables to remember what the user has currently selected/clicked
let selectedLatLng = null;
let selectedMarker = null;

// Grab references to the HTML elements we'll read/update
const selectedInfo = document.getElementById('selectedInfo');
const statusMsg = document.getElementById('statusMsg');
const saveBtn = document.getElementById('saveBtn');
const correctionsList = document.getElementById('correctionsList');

// When the user clicks the map, drop/move a marker and remember the coords
map.on('click', (e) => {
  selectedLatLng = e.latlng;

  if (selectedMarker) {
    selectedMarker.setLatLng(selectedLatLng);
  } else {
    selectedMarker = L.marker(selectedLatLng).addTo(map);
  }

  selectedInfo.textContent =
    `Selected: ${selectedLatLng.lat.toFixed(5)}, ${selectedLatLng.lng.toFixed(5)}`;
});


// -----------------------------------------------------------------
// 3) SAVE A NEW CORRECTION TO FIRESTORE
// -----------------------------------------------------------------

saveBtn.addEventListener('click', async () => {
  // --- Validation: make sure everything needed is filled in ---
  if (!selectedLatLng) {
    showStatus('⚠️ Click a location on the map first.', 'red');
    return;
  }

  const mapLabel = document.getElementById('mapLabel').value.trim();
  const correctLabel = document.getElementById('correctLabel').value.trim();
  const landmark = document.getElementById('landmark').value.trim();

  if (!mapLabel || !correctLabel) {
    showStatus('⚠️ Please fill both label fields.', 'red');
    return;
  }

  // Package the data into one clean object
  const correctionData = {
    lat: selectedLatLng.lat,
    lng: selectedLatLng.lng,
    mapLabel,
    correctLabel,
    landmark,
    createdAt: new Date().toISOString()
  };

  try {
    // This line actually writes the data into Firestore.
    // .collection(name) picks the "table"
    // .add(data) inserts a new document (row) with auto-generated ID
    await db.collection(CORRECTIONS_COLLECTION).add(correctionData);

    showStatus('✅ Correction saved!', 'green');
    clearForm();
    loadCorrections(); // refresh the list/pins so the new one shows up

  } catch (error) {
    console.error("Error saving correction:", error);
    showStatus('❌ Failed to save. Check your internet connection.', 'red');
  }
});

function clearForm() {
  document.getElementById('mapLabel').value = '';
  document.getElementById('correctLabel').value = '';
  document.getElementById('landmark').value = '';
}

function showStatus(message, color) {
  statusMsg.textContent = message;
  statusMsg.style.color = color;
}


// -----------------------------------------------------------------
// 4) LOAD & DISPLAY SAVED CORRECTIONS
// -----------------------------------------------------------------

// Keep track of markers we've added for corrections, so we can
// clear them before redrawing (avoids duplicate pins on refresh)
let correctionMarkers = [];

async function loadCorrections() {
  try {
    // Fetch ALL documents from the "corrections" collection
    const snapshot = await db.collection(CORRECTIONS_COLLECTION).get();

    // Remove old markers from the map before adding fresh ones
    correctionMarkers.forEach(marker => map.removeLayer(marker));
    correctionMarkers = [];

    if (snapshot.empty) {
      correctionsList.innerHTML = "<p>No corrections saved yet.</p>";
      return;
    }

    let listHTML = '';

    snapshot.forEach(doc => {
      const data = doc.data();

      // --- Add a marker on the map for this correction ---
      const marker = L.marker([data.lat, data.lng]).addTo(map);
      marker.bindPopup(
        `<b>Map says:</b> ${data.mapLabel}<br>` +
        `<b>Actually:</b> ${data.correctLabel}<br>` +
        (data.landmark ? `<i>${data.landmark}</i>` : '')
      );
      correctionMarkers.push(marker);

      // --- Add a row in the sidebar list too ---
      listHTML += `
        <div class="correction-item">
          <strong>${data.correctLabel}</strong>
          <span class="wrong-label">(map shows: ${data.mapLabel})</span>
          ${data.landmark ? `<br><small>${data.landmark}</small>` : ''}
        </div>
      `;
    });

    correctionsList.innerHTML = listHTML;

  } catch (error) {
    console.error("Error loading corrections:", error);
    correctionsList.innerHTML = "<p>⚠️ Could not load corrections.</p>";
  }
}

// Run once when the page first loads, so saved pins show up immediately
loadCorrections();