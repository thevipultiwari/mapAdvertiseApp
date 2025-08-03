// App.js
import React, { useState } from 'react';
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

function MapEvents({ onLocationClick }) {
  useMapEvents({
    click(e) {
      onLocationClick(e.latlng);
    },
  });
  return null;
}

export default function App() {
  const [step, setStep] = useState('map'); // 'map', 'prompt', 'payment', 'success'
  const [selectedLocation, setSelectedLocation] = useState(null);

  function handleMapClick(latlng) {
    setSelectedLocation(latlng);
    setStep('prompt');
  }

  function handlePrompt(response) {
    if (response === 'yes') {
      setStep('payment');
    } else {
      setSelectedLocation(null);
      setStep('map');
    }
  }

  function handlePaymentSubmit() {
    setStep('success');
  }

  return (
    <div className="app-container">
      <h1>Advertise on Map</h1>

      {step === 'map' && (
        <>
          <p>Click anywhere on the map to choose a location to advertise.</p>
          <div className="map-wrapper">
            <MapContainer center={[20, 78]} zoom={4} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <MapEvents onLocationClick={handleMapClick} />
            </MapContainer>
          </div>
        </>
      )}

      {step === 'prompt' && selectedLocation && (
        <div className="prompt-container">
          <p>
            Do you want to advertise here? <br />
            <strong>Lat:</strong> {selectedLocation.lat.toFixed(4)},{' '}
            <strong>Lng:</strong> {selectedLocation.lng.toFixed(4)}
          </p>
          <button className="yes-btn" onClick={() => handlePrompt('yes')}>
            Yes
          </button>
          <button className="no-btn" onClick={() => handlePrompt('no')}>
            No
          </button>
        </div>
      )}

      {step === 'payment' && (
        <div className="payment-container">
          <h2>Dummy Payment Page</h2>
          <p>Processing payment for advertising at:</p>
          <p>
            Lat: {selectedLocation.lat.toFixed(4)}, Lng: {selectedLocation.lng.toFixed(4)}
          </p>
          <button className="complete-payment-btn" onClick={handlePaymentSubmit}>
            Complete Payment
          </button>
        </div>
      )}

      {step === 'success' && (
        <div className="success-container">
          <h2>Payment Successful!</h2>
          <p>Thank you for advertising with us!</p>
          <button
            className="back-btn"
            onClick={() => {
              setStep('map');
              setSelectedLocation(null);
            }}
          >
            Back to Map
          </button>
        </div>
      )}
    </div>
  );
}
