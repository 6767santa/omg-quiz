// =========================================================
// 1. จับคู่ผลลัพธ์ทั้ง 10 คน กับรูปผลลัพธ์ + สีปุ่ม Restart
// =========================================================
const resultImages = {
  almond: "300ppi/resultalmond.png",
  blue: "300ppi/resultblue.png",
  cartoon: "300ppi/resultcartoon.png",
  chat: "300ppi/resultchat.png",
  dee: "resultdee.png",
  gumby: "300ppi/resultgumby.png",
  jul: "300ppi/resultjul.png",
  nop: "300ppi/resultnop.png",
  pang: "300ppi/resultpang.png",
  remy: "300ppi/resultremy.png"
};

const restartBtnImages = {
  // สีฟ้า -> เรมี่, กัมบี้, ดี
  remy: "restartblue.png",
  gumby: "restartblue.png",
  dee: "restartblue.png",

  // สีชมพู -> อัลมอนด์, ฉัตร, นพ
  almond: "restartpink.png",
  chat: "restartpink.png",
  nop: "restartpink.png",

  // สีเหลือง -> จุล, แป้ง, บลู, การ์ตูน
  jul: "restartyellow.png",
  blue: "restartyellow.png",
  cartoon: "restartyellow.png",
  pang: "restartyellow.png"

};

// =========================================================
// รายชื่อไฟล์พื้นหลังทั้ง 3 สีสำหรับสุ่มในหน้าคำถาม
// =========================================================
const quizBackgrounds = [
  "pink-bg.png",    // สีที่ 1: สีชมพู
  "blue-bg.png",    // สีที่ 2: (เปลี่ยนเป็นชื่อไฟล์สีที่ 2 ของคุณยายขาค่ะ)
  "yellow-bg.png"   // สีที่ 3: (เปลี่ยนเป็นชื่อไฟล์สีที่ 3 ของคุณยายขาค่ะ)
];
let lastBgIndex = -1; // เอาไว้จำสีล่าสุด จะได้สุ่มไม่ซ้ำสีเดิมติดกันค่ะ

// =========================================================
// 2. ข้อมูลคำถามทั้ง 9 ข้อ + การแจกคะแนน
// =========================================================
const quizData = [
  {
    questionImg: "question1/question1.png",
    choices: [
      { img: "question1/question1choice1.png", points: ["nop", "pang", "chat"] },
      { img: "question1/question1choice2.png", points: ["jul"] },
      { img: "question1/question1choice3.png", points: ["gumby", "cartoon", "almond", "blue", "remy"] },
      { img: "question1/question1choice4.png", points: ["chat"] },
      { img: "question1/question1choice5.png", points: ["dee"] }
    ]
  },
  {
    questionImg: "question2/question2.png",
    choices: [
      { img: "question2/question2choice1.png", points: ["nop", "chat"] },
      { img: "question2/question2choice2.png", points: ["blue", "cartoon"] },
      { img: "question2/question2choice3.png", points: ["gumby", "remy"] },
      { img: "question2/question2choice4.png", points: ["remy", "dee"] },
      { img: "question2/question2choice5.png", points: ["pang", "jul"] }
    ]
  },
  {
    questionImg: "question3/question3.png",
    choices: [
      { img: "question3/question3choice1.png", points: ["cartoon"] },
      { img: "question3/question3choice2.png", points: ["almond"] },
      { img: "question3/question3choice3.png", points: ["chat", "dee", "remy", "gumby", "nop", "pang"] },
      { img: "question3/question3choice4.png", points: ["jul"] },
      { img: "question3/question3choice5.png", points: ["blue"] }
    ]
  },
  {
    questionImg: "question4/question4.png",
    choices: [
      { img: "question4/question4choice1.png", points: ["dee", "remy"] },
      { img: "question4/question4choice2.png", points: ["almond"] },
      { img: "question4/question4choice3.png", points: ["cartoon"] },
      { img: "question4/question4choice4.png", points: ["gumby", "jul"] },
      { img: "question4/question4choice5.png", points: ["pang", "chat", "nop", "blue"] }
    ]
  },
  {
    questionImg: "question5/question5.png",
    choices: [
      { img: "question5/question5choice1.png", points: ["cartoon"] },
      { img: "question5/question5choice2.png", points: ["blue"] },
      { img: "question5/question5choice3.png", points: ["chat", "nop", "jul", "dee", "pang"] },
      { img: "question5/question5choice4.png", points: ["gumby"] },
      { img: "question5/question5choice5.png", points: ["remy", "almond"] }
    ]
  },
  {
    questionImg: "question6/question6.png",
    choices: [
      { img: "question6/question6choice1.png", points: ["chat", "dee"] },
      { img: "question6/question6choice2.png", points: ["nop"] },
      { img: "question6/question6choice3.png", points: ["cartoon", "almond", "blue"] },
      { img: "question6/question6choice4.png", points: ["gumby", "remy"] },
      { img: "question6/question6choice5.png", points: ["pang", "jul"] }
    ]
  },
  {
    questionImg: "question7/question7.png",
    choices: [
      { img: "question7/question7choice1.png", points: ["nop", "cartoon"] },
      { img: "question7/question7choice2.png", points: ["chat", "pang"] },
      { img: "question7/question7choice3.png", points: ["remy", "dee"] },
      { img: "question7/question7choice4.png", points: ["almond", "jul", "blue"] },
      { img: "question7/question7choice5.png", points: ["dee"] }
    ]
  },
  {
    questionImg: "question8/question8.png",
    choices: [
      { img: "question8/question8choice1.png", points: ["pang", "cartoon", "blue", "gumby", "almond"] },
      { img: "question8/question8choice2.png", points: ["dee"] },
      { img: "question8/question8choice3.png", points: ["remy"] },
      { img: "question8/question8choice4.png", points: ["chat", "nop", "jul"] },
      { img: "question8/question8choice5.png", points: ["remy", "dee"] }
    ]
  },
  {
    questionImg: "question9/question9.png",
    choices: [
      { img: "question9/question9choice1.png", points: ["almond", "gumby", "chat"] },
      { img: "question9/question9choice2.png", points: ["remy"] },
      { img: "question9/question9choice33.png", points: ["cartoon"] },
      { img: "question9/question9choice4.png", points: ["dee"] },
      { img: "question9/question9choice5.png", points: ["blue", "nop", "pang", "jul"] }
    ]
  }
];

// =========================================================
// 3. ระบบทำงานเมื่อหน้าเว็บโหลดเสร็จสมบูรณ์
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  let currentQuestion = 0;
  let userAnswers = [];

  const startScreen = document.getElementById("start-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const resultScreen = document.getElementById("result-screen");

  const startBtn = document.getElementById("startBtn");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const illustImg = document.getElementById("illustImg");
  const questionImg = document.getElementById("questionImg");
  const choicesContainer = document.getElementById("choicesContainer");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const resultImg = document.getElementById("resultImg");
  const restartBtn = document.getElementById("restartBtn");
  const restartBtnImg = document.getElementById("restartBtnImg");

  // กดปุ่ม "ก็ไปดิค่ะ" -> สลับไปหน้าคำถาม
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      startScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
      loadQuestion();
    });
  }

  function loadQuestion() {
    
    // ✨ สุ่มพื้นหลัง 1 ใน 3 สี (แบบไม่ซ้ำกับสีของข้อก่อนหน้า!)
    if (quizScreen && quizBackgrounds.length > 0) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * quizBackgrounds.length);
      } while (randomIndex === lastBgIndex && quizBackgrounds.length > 1);
      
      lastBgIndex = randomIndex;
      quizScreen.style.backgroundImage = `url('${quizBackgrounds[randomIndex]}')`;
    }

    // ... (โค้ดอัปเดตหลอดพลัง 0% - 100% และส่วนอื่นๆ ของเดิมอยู่ต่อจากตรงนี้เลยค่ะ) ...
    const currentData = quizData[currentQuestion];

    // อัปเดตหลอดพลัง 0% - 100%
    const percent = Math.round(((currentQuestion + 1) / quizData.length) * 100);
    if (progressFill) progressFill.style.width = percent + "%";
    if (progressText) progressText.innerText = percent + "%";

    // อัปเดตรูปภาพประกอบ
    if (illustImg) {
      if (currentData.illustImg) {
        illustImg.src = currentData.illustImg;
        illustImg.classList.remove("hidden");
      } else {
        illustImg.classList.add("hidden");
      }
    }

    // อัปเดตรูปกล่องคำถาม
    if (questionImg) {
      questionImg.src = currentData.questionImg;
    }

    // สร้างปุ่มตัวเลือกทั้ง 5 ปุ่ม
    if (choicesContainer) {
      choicesContainer.innerHTML = "";
      currentData.choices.forEach((choice, index) => {
        const btn = document.createElement("button");
        btn.classList.add("choice-btn");

        if (userAnswers[currentQuestion] === index) {
          btn.classList.add("selected");
        }

        const img = document.createElement("img");
        img.src = choice.img;
        btn.appendChild(img);

        btn.addEventListener("click", () => {
          userAnswers[currentQuestion] = index;
          document.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
          if (nextBtn) nextBtn.disabled = false;
        });

        choicesContainer.appendChild(btn);
      });
    }

    // ซ่อนปุ่ม "ขอแก้มะกี้" ในข้อ 1
    if (prevBtn) {
      if (currentQuestion === 0) {
        prevBtn.classList.add("hidden");
      } else {
        prevBtn.classList.remove("hidden");
      }
    }

    if (nextBtn) {
      nextBtn.disabled = (userAnswers[currentQuestion] === undefined);
    }
  }

  // กดปุ่มย้อนกลับ ("ขอแก้มะกี้")
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
      }
    });
  }

  // กดปุ่มถัดไป ("ไปกันต่อ")
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
      } else {
        calculateAndShowResult();
      }
    });
  }

  // คำนวณคะแนนทั้ง 10 คน
  function calculateAndShowResult() {
    const scores = {
      almond: 0, blue: 0, cartoon: 0, chat: 0, dee: 0,
      gumby: 0, jun: 0, nop: 0, pang: 0, remy: 0
    };

    userAnswers.forEach((choiceIndex, qIndex) => {
      const earnedCharacters = quizData[qIndex].choices[choiceIndex].points;
      earnedCharacters.forEach(character => {
        scores[character] += 1;
      });
    });

    let winner = "almond";
    let highestScore = -1;

    for (const character in scores) {
      if (scores[character] >= highestScore) {
        highestScore = scores[character];
        winner = character;
      }
    }

    if (resultImg) resultImg.src = resultImages[winner];
    if (restartBtnImg) restartBtnImg.src = restartBtnImages[winner];

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
  }

  // กดปุ่มเล่นอีกรอบ
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      currentQuestion = 0;
      userAnswers = [];
      resultScreen.classList.add("hidden");
      startScreen.classList.remove("hidden");
    });
  }
});