function startInterview() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", startInterview);


const topButton = document.getElementById("topBtn");

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const resumeFile = document.getElementById("resumeFile");
const fileName = document.getElementById("fileName");
const analyzeBtn = document.getElementById("analyzeBtn");
const analysisResult = document.getElementById("analysisResult");

resumeFile.addEventListener("change", function() {

    if (resumeFile.files.length > 0) {
        fileName.textContent = resumeFile.files[0].name;
    }

});

analyzeBtn.addEventListener("click", function() {

    if (resumeFile.files.length === 0) {
        analysisResult.textContent = "Please upload your resume first.";
    } 
    else {
        analysisResult.textContent = "Resume uploaded successfully! AI analysis will be available soon.";
    }

});