//  Get HTML Elements

const xpDisplay = document.getElementById("xp");
const profileXP = document.getElementById("profileXP");
const levelDisplay = document.getElementById("level");
const correctDisplay = document.getElementById("correct");

const startBtn = document.getElementById("startBtn");
const mysteryBox = document.getElementById("mysteryBox");

const challenge = document.getElementById("challenge");
const questionDisplay = document.getElementById("question");
const answersContainer = document.getElementById("answers");

const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const feedback = document.getElementById("feedback");

const achievements = document.getElementById("achievements");


// Game Variables

let xp = 0;
let correctAnswers = 0;
let selectedCategory = "";
let currentQuestion = null;
let selectedAnswer = null;
let answered = false;


//  Questions Database

const questions = {

    science: [
        {
            question: "Which planet is known as the Red Planet?",
            answers: ["Earth", "Mars", "Jupiter", "Venus"],
            correct: 1
        },
        {
            question: "What gas do plants absorb?",
            answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            correct: 2
        },
        {
            question: "What is the center of an atom called?",
            answers: ["Nucleus", "Cell", "Electron", "Molecule"],
            correct: 0
        }
    ],

    logic: [
        {
            question: "What comes next: 2, 4, 6, 8, ...?",
            answers: ["9", "10", "12", "14"],
            correct: 1
        },
        {
            question: "If you have 3 apples and get 2 more, how many?",
            answers: ["4", "5", "6", "7"],
            correct: 1
        },
        {
            question: "Which number is different: 2, 4, 6, 9, 8?",
            answers: ["2", "4", "9", "8"],
            correct: 2
        }
    ],

    general: [
        {
            question: "What is the capital of Egypt?",
            answers: ["Alexandria", "Cairo", "Giza", "Luxor"],
            correct: 1
        },
        {
            question: "How many continents are there?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Which ocean is the largest?",
            answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: 3
        }
    ]
};


//  Save and Load Progress

function saveProgress() {

    const progress = {
        xp: xp,
        correctAnswers: correctAnswers
    };

    localStorage.setItem(
        "mysteryBoxProgress",
        JSON.stringify(progress)
    );
}


function loadProgress() {

    const savedProgress = localStorage.getItem(
        "mysteryBoxProgress"
    );

    if (savedProgress) {

        const progress = JSON.parse(savedProgress);

        xp = progress.xp || 0;
        correctAnswers = progress.correctAnswers || 0;

    }

    updateProgress();
}


// Update Player Information

function updateProgress() {

    xpDisplay.textContent = xp;

    profileXP.textContent = xp;

    correctDisplay.textContent = correctAnswers;

    const level = Math.floor(xp / 50) + 1;

    levelDisplay.textContent = level;

    updateAchievements();
}


// Achievements System

function updateAchievements() {

    let badges = [];

    if (correctAnswers >= 1) {
        badges.push("🏆 First Win");
    }

    if (correctAnswers >= 5) {
        badges.push("⭐ Smart Player");
    }

    if (correctAnswers >= 10) {
        badges.push("👑 Mystery Master");
    }

    achievements.textContent =
        badges.length > 0
        ? badges.join(" | ")
        : "No achievements yet.";
}


// Select Category

const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        mysteryBox.querySelector("p").textContent =
            "Your category is ready! Click to open.";

    });

});


//  Start Adventure Button

startBtn.addEventListener("click", function() {

    document.getElementById("game").scrollIntoView({
        behavior: "smooth"
    });

});


// Open Mystery Box

mysteryBox.addEventListener("click", function() {

    if (selectedCategory === "") {

        alert("Please choose a category first!");

        return;
    }

    const categoryQuestions = questions[selectedCategory];

    const randomIndex = Math.floor(
        Math.random() * categoryQuestions.length
    );

    currentQuestion = categoryQuestions[randomIndex];

    selectedAnswer = null;
    answered = false;

    showQuestion();

});


// Display Question

function showQuestion() {

    questionDisplay.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;

        button.classList.add("answer-option");

        button.addEventListener("click", function() {

            if (answered) return;

            selectedAnswer = index;

            const allButtons =
                document.querySelectorAll(".answer-option");

            allButtons.forEach(function(item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

        });

        answersContainer.appendChild(button);

    });

    mysteryBox.classList.add("hidden");

    challenge.classList.remove("hidden");

    feedback.textContent = "";

    checkBtn.classList.remove("hidden");

    checkBtn.disabled = false;

    nextBtn.classList.add("hidden");

}


// Check Answer

checkBtn.addEventListener("click", function() {

    if (selectedAnswer === null) {

        feedback.textContent = "Choose an answer first!";

        return;
    }

    if (answered) return;

    answered = true;

    if (selectedAnswer === currentQuestion.correct) {

        feedback.textContent = "🎉 Correct! You earned 10 XP!";

        xp += 10;

        correctAnswers++;

        saveProgress();

        updateProgress();

    } else {

        feedback.textContent = "❌ Wrong answer! Try the next mystery.";

    }

    checkBtn.disabled = true;

    nextBtn.classList.remove("hidden");

});


//  Next Challenge

nextBtn.addEventListener("click", function() {

    challenge.classList.add("hidden");

    mysteryBox.classList.remove("hidden");

    mysteryBox.querySelector("p").textContent =
        "Click to open your next mystery!";

});


//  Load Saved Data

loadProgress();
