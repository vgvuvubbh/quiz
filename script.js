//დაწერე პროგრამა, რომელიც ეკრანზე დაბეჭდავს ციფრებს 10-დან 1-მდე კლებადობით, ხოლო ბოლოს დაბეჭდავს ტექსტს: "აფრენა! 🚀

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// console.log("აფრენა");

//პროგრამამ ეკრანზე უნდა დაბეჭდოს 1-დან 20-მდე არსებული ყველა ლუწი რიცხვი.

// for (let i = 1; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

//მოცემულია მასივი  ["ვაშლი", "ბანანი", "ფორთოხალი", "ატამი"]. for ციკლის გამოყენებით დაბეჭდე თითოეული პროდუქტი ასე: ინგრედიენტი N1: ვაშლი, ინგრედიენტი N2: ბანანი და ა.შ.

// const products = ["ვაშლი", "ბანანი", "ფორთოხალი", "ატამი"];

// for (let i = 0; i < products.length; i++) {
//   console.log(`ინგრედიენტი N${i + 1}: ${products[i]}`);
// }

//წარმოიდგინე, რომ გაქვს ცარიელი ჭიქა, რომლის ტევადობაც არის 5 მლ. შექმენი ცვლადი წყლის_ოდენობა = 0. while ციკლის დახმარებით ყოველ ჯერზე დაუმატე 1 მლ წყალი და დაბეჭდე: "ჭიქაში არის X მლ წყალი". ციკლი უნდა გაჩერდეს, როცა ჭიქა გაივსება (მიაღწევს 5-ს).

// let water = 0;

// while (water < 5000) {
//   water++;
//   console.log(`ჭიქაში არის ${water} მლ წყალი`);
// }
// console.log("ჭიქა სავსეა");

//შექმენი ცვლადი correctPassword = "1234". პროგრამამ მომხმარებელს სთხოვოს პაროლის შეყვანა. while ციკლის გამოყენებით,
//პროგრამამ მანამ არ გააჩეროს მუშაობა (და მანამ სთხოვოს პაროლი ხელახლა), სანამ მომხმარებელი არ შეიყვანს სწორ პაროლს. ბოლოს დაბეჭდოს: "წვდომა დაშვებულია!"

// const correctPassword = "1234";

// let promptValue = prompt("შეიყვანე პაროლი");
// while (correctPassword !== promptValue) {
//   promptValue = prompt("პაროლი არასწორია, ხელახლა სცადეთ ");
// }

// console.log("წვდომა დაშვებულია");

//პროგრამამ "გააგორა" ციფრული კამათელი (შემთხვევითი რიცხვი 1-დან 6-მდე). while ციკლის დახმარებით,
//პროგრამამ აგოროს კამათელი მანამ, სანამ არ ამოვა ციფრი 6. ყოველ გაგორებაზე დაბეჭდოს რა ციფრი ამოვიდა. როგორც კი 6 ამოვა, ციკლი დასრულდეს.

// let dice = 0;

// while (dice !== 6) {
//   random = Math.floor(Math.random() * 6) + 1;
//   console.log(random);
// }
// console.log("6 ამოვიდა");
const questions = [
  {
    number: 1,
    question: "What was Charlie Parker's (Jazz musician) nickname?",
    answer: "B. Bird",
    options: ["A. Magician", "B. Bird", "C. Solist", "D. God"],
  },
  {
    number: 2,
    question: "Who is Dali?",
    answer: "B. Goddes of hunt",
    options: [
      "A. Goddes of rain",
      "B. Goddes of hunt",
      "C. Goddes of war",
      "D. My neighbour",
    ],
  },
  {
    number: 3,
    question:
      '"When the child was a child, it did not know, that it was a child..." Which movie starts with this quote?',
    answer: "A. Wings of desire",
    options: [
      "A. Wings of desire",
      "B. Children of Men",
      "C. K-pax",
      "D. V for Vendetta",
    ],
  },
  {
    number: 4,
    question: "Is valentina good student?",
    answer: "A. yes",
    options: ["A. yes", "B. A", "C. B", "D. C"],
  },
  {
    number: 5,
    question: "Is online lessons good?",
    answer: "A. yes",
    options: ["A. yes", "B. A", "C. B", "D. C"],
  },
];

const question = document.querySelector(".question");
const options = document.querySelector(".options");
const result = document.querySelector(".resultMessage");
const nextBtn = document.querySelector(".nextBtn");
const prevBtn = document.querySelector(".prevBtn");
const questionBar = document.querySelector(".questionBar");
const scoreBar = document.querySelector(".scoreBar");
let currentIndex = 0;
let answered = false;
let score = 0;

function updateScoQues() {
  questionBar.textContent = `question: ${currentIndex + 1} / ${questions.length}`;
  scoreBar.textContent = `Score: ${score}/${questions.length}`;
}

function questionLoad() {
  result.textContent = "";
  options.innerHTML = "";
  nextBtn.disabled = true;
  answered = false;
  updateScoQues();
  const currentQuestion = questions[currentIndex];
  question.textContent = currentQuestion.question;

  options.innerHTML = currentQuestion.options
    .map((opt) => `<div class="answers">${opt}</div>`)
    .join("");

  const answers = document.querySelectorAll(".answers");
  answers.forEach((answerEl) => {
    answerEl.addEventListener("click", () => {
      if (answered) return;

      answered = true;
      nextBtn.disabled = false;
      const selected = answerEl.textContent;

      if (selected === currentQuestion.answer) {
        result.textContent = "correct";
        score++;
        answerEl.style.backgroundColor = "green";
      } else {
        result.textContent = `not correct. correct answer: ${currentQuestion.answer}`;
        answerEl.style.backgroundColor = "red";

        answers.forEach((el) => {
          if (el.textContent === currentQuestion.answer) {
            el.style.backgroundColor = "green";
          }
        });
      }
    });
  });
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    questionLoad();
  } else {
    question.textContent = "Quiz is completed!";
    options.innerHTML = "";
    nextBtn.disabled = true;
    prevBtn.disabled = true;
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    nextBtn.disabled = false;
    questionLoad();
  }
});

questionLoad();
