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
const fileSize = document.getElementById("fileSize");

const removeBtn = document.getElementById("removeBtn");
const analyzeBtn = document.getElementById("analyzeBtn");

const pdfPreview = document.getElementById("pdfPreview");
const analysisResult = document.getElementById("analysisResult");

let selectedResume = null;
let resumeURL = null;

// Resume Upload
resumeFile.addEventListener("change", function () {

    const file = resumeFile.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        resumeFile.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5 MB.");
        resumeFile.value = "";
        return;
    }

    selectedResume = file;

    fileName.textContent = file.name;

    fileSize.textContent =
        "File Size: " + (file.size / 1024 / 1024).toFixed(2) + " MB";

    resumeURL = URL.createObjectURL(file);

    pdfPreview.innerHTML = `
        <iframe src="${resumeURL}"></iframe>
    `;

    analysisResult.textContent = "";

});

// Remove Resume
removeBtn.addEventListener("click", function () {

    resumeFile.value = "";

    selectedResume = null;

    fileName.textContent = "No file selected";

    fileSize.textContent = "";

    pdfPreview.innerHTML = "";

    analysisResult.textContent = "";

    if (resumeURL) {
        URL.revokeObjectURL(resumeURL);
        resumeURL = null;
    }

});

// Analyze Resume
analyzeBtn.addEventListener("click", function () {

    if (!selectedResume) {
        analysisResult.textContent = "Please upload your resume first.";
    } else {
        analysisResult.textContent =
            "Resume is ready for AI analysis!";
    }

});