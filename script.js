const video = document.getElementById("video");
const feedbackDiv = document.getElementById("feedback");
const analyzeBtn = document.getElementById("analyzeBtn");

// Start webcam
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    console.error("Camera error:", err);
    feedbackDiv.innerText = "Camera access denied.";
  });

// Analyze button click
analyzeBtn.addEventListener("click", () => {
  feedbackDiv.innerText = "Analyzing confidence...";

  // Simulated Vision Agent structured output
  const visionData = simulateVisionAnalysis();

  // Generate feedback
  generateFeedback(visionData);
});


// Simulate structured signals from Vision Agents
function simulateVisionAnalysis() {
  return {
    faceDetected: true,
    lookingCentered: Math.random() > 0.4,
    expression: getRandomExpression()
  };
}

function getRandomExpression() {
  const expressions = ["neutral", "smiling", "serious"];
  return expressions[Math.floor(Math.random() * expressions.length)];
}


// Generate intelligent feedback
function generateFeedback(visionData) {
  let feedback = "";

  if (!visionData.faceDetected) {
    feedback = "Your face is not clearly visible. Make sure you are properly positioned in front of the camera.";
  }
  else if (!visionData.lookingCentered) {
    feedback = "You seem slightly distracted. Maintain better eye contact to appear confident and engaged.";
  }
  else if (visionData.expression === "neutral") {
    feedback = "Your posture looks stable, but try adding a slight smile to appear more confident.";
  }
  else if (visionData.expression === "serious") {
    feedback = "You look focused, but relax your facial expression to avoid appearing tense.";
  }
  else {
    feedback = "Great! You appear confident, engaged, and interview-ready.";
  }

  setTimeout(() => {
    feedbackDiv.innerText = feedback;
  }, 1000);
}
