
// =================================
// 1. GLOBAL VARIABLES
// =================================

let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];

let selectedResume = null;
let resumeURL = null;


// =================================
// 2. START INTERVIEW
// =================================

function startInterview() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", startInterview);


// =================================
// 3. BACK TO TOP
// =================================

const topButton = document.getElementById("topBtn");

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =================================
// 4. RESUME ELEMENTS
// =================================

const resumeFile = document.getElementById("resumeFile");
const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");

const removeBtn = document.getElementById("removeBtn");
const analyzeBtn = document.getElementById("analyzeBtn");

const pdfPreview = document.getElementById("pdfPreview");
const analysisResult = document.getElementById("analysisResult");


// =================================
// 5. GENERATE INTERVIEW QUESTIONS
// =================================

const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", function() {

    const category = document.getElementById("category").value;
    const difficulty = document.getElementById("difficulty").value;

    const questions = {

        technical: {
            easy: [
                "What is a programming language?",
                "What is the difference between C and C++?",
                "What is a variable?"
            ],

            medium: [
                "Explain Object Oriented Programming.",
                "What is the difference between stack and queue?",
                "Explain the concept of inheritance."
            ],

            hard: [
                "Explain dynamic memory allocation.",
                "What is the difference between process and thread?",
                "Explain time and space complexity."
            ]
        },

        hr: {
            easy: [
                "Tell me about yourself.",
                "What are your strengths?",
                "Why do you want this job?"
            ],

            medium: [
                "Where do you see yourself in five years?",
                "How do you handle pressure?",
                "Why should we hire you?"
            ],

            hard: [
                "Tell me about a professional failure.",
                "How would you handle a disagreement with your manager?",
                "Describe a difficult decision you made."
            ]
        },

        behavioral: {
            easy: [
                "Tell me about a time you worked in a team.",
                "How do you manage your time?",
                "How do you handle feedback?"
            ],

            medium: [
                "Describe a challenge you overcame.",
                "Tell me about a conflict you resolved.",
                "Describe a time you showed leadership."
            ],

            hard: [
                "Describe a situation where you had to adapt to unexpected changes.",
                "Tell me about a time you influenced someone.",
                "Describe a failure and what you learned from it."
            ]
        }

    };

    currentQuestions = questions[category][difficulty];

    currentQuestionIndex = 0;
    userAnswers = [];

    document.getElementById("questionResult").innerHTML = `
        <h3>${category.toUpperCase()} INTERVIEW</h3>
        <p>Difficulty: ${difficulty.toUpperCase()}</p>
    `;

    document.getElementById("answerSection").style.display = "block";

    document.getElementById("nextBtn").textContent = "Next Question";

    showQuestion();

});


// =================================
// 6. DISPLAY CURRENT QUESTION
// =================================

function showQuestion() {

    document.getElementById("currentQuestion").textContent =
        currentQuestions[currentQuestionIndex];

    document.getElementById("userAnswer").value = "";

    document.getElementById("answerStatus").textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + currentQuestions.length;
}


// =================================
// 7. NEXT QUESTION FUNCTIONALITY
// =================================

const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", function() {

    const answer = document.getElementById("userAnswer").value.trim();

    if (answer === "") {
        alert("Please write your answer first.");
        return;
    }

    userAnswers.push(answer);

    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {

        showQuestion();

    } else {

        document.getElementById("answerSection").innerHTML = `
            <h3>Interview Completed!</h3>
            <p>You have answered all questions.</p>
            <p>Total Questions: ${currentQuestions.length}</p>
        `;

    }

});


// =================================
// 8. RESUME UPLOAD
// =================================

resumeFile.addEventListener("change", function() {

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

    if (resumeURL) {
        URL.revokeObjectURL(resumeURL);
    }

    resumeURL = URL.createObjectURL(file);

    pdfPreview.innerHTML = `
        <iframe src="${resumeURL}"></iframe>
    `;

    analysisResult.textContent = "";

});


// =================================
// 9. REMOVE RESUME
// =================================

removeBtn.addEventListener("click", function() {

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


// =================================
// 10. ANALYZE RESUME
// =================================

analyzeBtn.addEventListener("click", function() {

    if (!selectedResume) {

        analysisResult.textContent =
            "Please upload your resume first.";

    } else {

        analysisResult.textContent =
            "Resume is ready for AI analysis!";

    }

});

const questions = [
    "Tell me about yourself.",
    "What are your strengths and weaknesses?",
    "Why should we hire you?",
    "Where do you see yourself in five years?",
    "Explain your favourite project."
];

let questionIndex = 0;

const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");

const nextQuestionBtn = document.getElementById("practiceNextBtn");
const prevQuestionBtn = document.getElementById("prevBtn");

function showQuestion() {

    questionText.textContent = questions[questionIndex];

    questionNumber.textContent =
        `Question ${questionIndex + 1}`;

}

nextQuestionBtn.addEventListener("click", function() {

    if (questionIndex < questions.length - 1) {

        questionIndex++;
        showQuestion();

    }

});

prevQuestionBtn.addEventListener("click", function() {

    if (questionIndex > 0) {

        questionIndex--;
        showQuestion();

    }

});
