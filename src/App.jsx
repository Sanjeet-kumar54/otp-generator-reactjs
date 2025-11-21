import React from "react";
const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  const [otp, setOTP] = useState(null);
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef(null);

  const generateOTP = () => {
    let newOTP = Math.floor(1e5 + (Math.random() * 9e5));
    setOTP(newOTP);

    setTimer(5);

    if (intervalRef.current){
      clearInterval(intervalRef.current);
    }

    
  };
  
useEffect(() => {
    if (otp && timer > 0) {
      intervalRef.current = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(intervalRef.current);
    }
  
    // Cleanup interval when component unmounts
    return () => clearInterval(intervalRef.current);
  }, [otp, timer]);

  return (
  <div className="container">
    <h1 id="otp-title">OTP Generator</h1>
    <h2 id="otp-display" style={{ 
    fontSize: otp ? '2.5rem' : '1.1rem', 
    fontFamily: otp ? 'monospace' : 'inherit',
    letterSpacing: otp ? '4px' : 'normal'
  }}>{otp ? otp : "Click 'Generate OTP' to get a code"}</h2>
    <p id="otp-timer" aria-live="assertive">{otp ? (timer > 0 ? `Expires in ${timer}s `: "OTP expired. Click the button to generate a new OTP.") : ""} </p>
    <button id="generate-otp-button" onClick={generateOTP} disabled={timer !== 0}>Generate OTP</button>
  </div>
);
};