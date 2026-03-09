
const URL = "https://teachablemachine.withgoogle.com/models/FzE5AZH5-/"

let model, webcam, labelContainer, maxPredictions;


async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

   
    try {
        model = await tmImage.load(modelURL, metadataURL);
        maxPredictions = model.getTotalClasses();
    } catch (e) {
        alert("Error loading model. Please ensure you replaced the URL in script.js with your actual Teachable Machine model link.");
        console.error("Error loading model:", e);
        return;
    }

   
    const flip = true; 
    webcam = new tmImage.Webcam(300, 300, flip); 
    await webcam.setup(); 
    await webcam.play();
    window.requestAnimationFrame(loop);

  
    document.getElementById("webcam-container").appendChild(webcam.canvas);
    labelContainer = document.getElementById("label-container");
    
   
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement("div"));
    }
}

async function loop() {
    webcam.update(); // update the webcam frame
    await predict();
    window.requestAnimationFrame(loop);
}

// run the webcam image through the image model
async function predict() {
    // predict can take in an image, video or canvas html element
    const prediction = await model.predict(webcam.canvas);
    for (let i = 0; i < maxPredictions; i++) {
        const percentage = (prediction[i].probability * 100).toFixed(0);
        const classPrediction = `${prediction[i].className}: ${percentage}%`;
        labelContainer.childNodes[i].innerHTML = classPrediction;
    }
}
