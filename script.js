/* ==========================
   ARSHIA UNIVERSE
   INTERACTIVE JOURNEY
========================== */

const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

let stars = [];
let meteors = [];
let animationStarted = false;

// تنظیم اندازه آسمان
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createStars();
}

window.addEventListener("resize", resizeCanvas);

// ساخت ستاره ها
function createStars() {

    stars = [];

    for (let i = 0; i < 220; i++) {

        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.3,
            opacity: Math.random(),
            speed: Math.random() * 0.025 + 0.005
        });

    }
}

// ساخت شهاب
function createMeteor() {

    meteors.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,

        length: Math.random() * 100 + 50,
        speed: Math.random() * 7 + 5,

        opacity: 1

    });

}

// حرکت ستاره ها و شهاب ها
function animateSpace() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ستاره ها
    stars.forEach(star => {

        star.opacity += star.speed;

        if (star.opacity > 1 || star.opacity < 0.2) {
            star.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = 'rgba(220,230,255,${star.opacity})';

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#b5c5ff";

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    // شهاب ها
    meteors.forEach((meteor, index) => {

        ctx.beginPath();

        ctx.moveTo(meteor.x, meteor.y);

        ctx.lineTo(
            meteor.x - meteor.length,
            meteor.y + meteor.length * 0.55
        );

        const gradient = ctx.createLinearGradient(
            meteor.x,
            meteor.y,
            meteor.x - meteor.length,
            meteor.y + meteor.length * 0.55
        );

        gradient.addColorStop(0, "white");
        gradient.addColorStop(1, "transparent");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();

        meteor.x += meteor.speed;
        meteor.y -= meteor.speed * 0.55;
        meteor.opacity -= 0.012;

        if (
            meteor.opacity <= 0 ||
            meteor.x > canvas.width + 150 ||
            meteor.y < -150
        ) {
            meteors.splice(index, 1);
        }

    });

    requestAnimationFrame(animateSpace);
}

resizeCanvas();
animateSpace();

// شهاب های تصادفی
setInterval(() => {
    if (Math.random() > 0.35) {
        createMeteor();
    }
}, 1300);


// تغییر صفحه ها
function showScene(sceneId) {

    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    document.getElementById(sceneId).classList.add("active");

}


// دکمه ورود به جهان جادویی
const enterButton = document.getElementById("enter-btn");

enterButton.addEventListener("click", () => {

    showScene("galaxy");

    setTimeout(() => {

        document.getElementById("moon").classList.add("show");

        document.getElementById("moon-message")
            .classList.add("show");

    }, 1800);

});


// کلیک روی ماه
const moon = document.getElementById("moon");

moon.addEventListener("click", () => {

    showScene("birthday");

    startBirthday();

});


// روشن شدن شمع ها
function startBirthday() {

    const candles = document.querySelectorAll(".candle");
    const message = document.getElementById("candle-message");
    const hint = document.getElementById("candle-hint");
    const blowButton = document.getElementById("blow-btn");

    message.textContent = "این کیک مخصوص توئه، ارشیا... ❤️";

    hint.textContent = "شمع‌هات دارن روشن می‌شن...";

    // روشن شدن یکی یکی شمع ها
    candles.forEach((candle, index) => {

        setTimeout(() => {
            candle.querySelector(".flame").classList.add("lit");

        }, 1000 + index * 650);

    });

    // نمایش پیام فوت کردن
    setTimeout(() => {

        message.textContent =
            "حالا یه آرزو کن، بالشت من! 💜";

        hint.textContent =
            "روی شمع‌ها یا دکمه زیر کلیک کن تا خاموش بشن.";

        blowButton.classList.remove("hidden");

    }, 1000 + candles.length * 650 + 500);

}


// خاموش کردن شمع ها
let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    const candles = document.querySelectorAll(".candle");

    candlesBlown = true;

    candles.forEach((candle, index) => {

        setTimeout(() => {

            candle.classList.add("out");

        }, index * 180);

    });

    document.getElementById("candle-message")
        .textContent = "آرزوت رو کردی؟ 🥹";

    document.getElementById("candle-hint")
        .textContent = "امیدوارم تمام آرزوهات برآورده بشن...";

    document.getElementById("blow-btn")
        .classList.add("hidden");

    setTimeout(() => {

        document.getElementById("journey-next-btn")
            .classList.remove("hidden");

        document.getElementById("birthday-finish")
            .classList.remove("hidden");

    }, 1100);

}


// کلیک روی شمع ها
document.getElementById("candles")
    .addEventListener("click", blowCandles);


// کلیک روی دکمه فوت کردن
document.getElementById("blow-btn")
    .addEventListener("click", blowCandles);

/* ==========================
LOVE STORY CONNECTION
========================== */

const journeyButton = document.getElementById("journey-next-btn");

journeyButton.addEventListener("click", () => {
    showScene("love-story");

    // شروع از بالای صفحه
    document.getElementById("love-story").scrollTop = 0;

});
// فعال کردن سه راز ارشیا
document.querySelectorAll(".secret-card").forEach(card => {

    card.addEventListener("click", () => {

        const secretId = card.dataset.secret;

        document.querySelectorAll(".secret-message").forEach(message => {
            message.classList.add("hidden");
        });

        document.getElementById(secretId)
            .classList.remove("hidden");

    });

});

const coupleArt = document.getElementById("couple-art");
const coupleStart = document.getElementById("couple-start");
const coupleHug = document.getElementById("couple-hug");
const hugButton = document.getElementById("hug-btn");
const hugMessage = document.getElementById("birthday-hug-message");

function showHugSurprise() {

    if (!coupleHug.classList.contains("hidden")) {
        return;
    }

    // مخفی کردن تصویر اول
    coupleStart.classList.add("hidden");

    // نمایش انیمیشن بغل کردن
    coupleHug.classList.remove("hidden");

    // مخفی کردن دکمه
    hugButton.classList.add("hidden");

    // نمایش پیام تولد بعد از انیمیشن
    setTimeout(() => {
        hugMessage.classList.remove("hidden");
    }, 1600);

}

coupleArt.addEventListener("click", showHugSurprise);
hugButton.addEventListener("click", showHugSurprise);
// ورود به دنیای دونفره
document.getElementById("enter-world-btn")
    .addEventListener("click", () => {
        showScene("our-world");
        window.scrollTo(0, 0);
    });

// پیام‌های مخفی ستاره‌های آسمون
const starMessages = {
    1: "بین این همه آدم، قلب من تو رو انتخاب کرد... ❤️",
    2: "می‌دونی قشنگ‌ترین اتفاق زندگیم چیه؟ آشنایی با تو، شکلات من! 🍫",
    3: "حتی اگه میلیون‌ها کیلومتر بینمون فاصله باشه، دلم همیشه پیش توئه. 💜",
    4: "تو همون آدمی هستی که باهاش ساده‌ترین لحظه‌ها هم قشنگ می‌شن. 🥹",
    5: "اگه دوباره به دنیا بیام، باز هم دلم می‌خواد تو رو پیدا کنم، بالشت من! ❤️"
};

const secretStars = document.querySelectorAll(".secret-star");
const starMessage = document.getElementById("star-message");
const starMessageText = document.getElementById("star-message-text");
const allStarsMessage = document.getElementById("all-stars-message");

let foundStars = 0;

secretStars.forEach(star => {

    star.addEventListener("click", () => {

        // اگر ستاره قبلاً پیدا شده، کاری نکن
        if (star.classList.contains("found")) return;

        // علامت‌گذاری ستاره پیدا شده
        star.classList.add("found");

        // نمایش پیام مخصوص ستاره
        const starNumber = star.dataset.star;
        starMessageText.textContent = starMessages[starNumber];

        starMessage.classList.remove("hidden");

        foundStars++;

        // اگر هر پنج ستاره پیدا شدند
        if (foundStars === 5) {
            allStarsMessage.classList.remove("hidden");
        }

    });

});
// باز شدن نامه عاشقانه
const openLetterButton = document.getElementById("open-letter-btn");
const letterEnvelope = document.getElementById("letter-envelope");
const loveLetter = document.getElementById("love-letter");

openLetterButton.addEventListener("click", () => {

    letterEnvelope.classList.add("hidden");

    loveLetter.classList.remove("hidden");

    loveLetter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
// سورپرایز قطار
const sillyButton = document.getElementById("silly-btn");
const trainScene = document.getElementById("train-scene");
const train = document.getElementById("train");

sillyButton.addEventListener("click", () => {

    sillyButton.classList.add("hidden");

    trainScene.classList.remove("hidden");

    train.classList.remove("train-move");

    void train.offsetWidth;

    train.classList.add("train-move");

});
// بازی جمع کردن قلب ها

const gameArea = document.getElementById("game-area");
const heartBasket = document.getElementById("heart-basket");
const gameScore = document.getElementById("game-score");
const gameMessage = document.getElementById("game-message");

let collectedHearts = 0;
let gameStarted = false;
let gameFinished = false;
let fallingHearts = [];

const targetHearts = 10;

// حرکت سبد با انگشت
function moveBasket(event) {
    if (gameFinished) return;

    const areaRect = gameArea.getBoundingClientRect();

    let newX = event.clientX - areaRect.left;

    newX = Math.max(25, Math.min(areaRect.width - 25, newX));

    heartBasket.style.left = newX + "px";
}

gameArea.addEventListener("pointerdown", (event) => {
    moveBasket(event);
    gameArea.setPointerCapture(event.pointerId);
});

gameArea.addEventListener("pointermove", (event) => {
    if (event.buttons === 1 || event.pointerType === "touch") {
        moveBasket(event);
    }
});

// ساخت قلب های جدید
function createFallingHeart() {
    if (gameFinished) return;

    const heart = document.createElement("div");

    heart.className = "falling-heart";
    heart.textContent = "💜";

    const x = Math.random() * (gameArea.clientWidth - 35);

    heart.style.left = x + "px";
    heart.style.top = "-35px";

    gameArea.appendChild(heart);

    fallingHearts.push({
        element: heart,
        x: x,
        y: -35,
        speed: 2 + Math.random() * 2
    });
}

// بررسی برخورد قلب با سبد
function updateHearts() {

    const basketX = parseFloat(heartBasket.style.left) ||
        gameArea.clientWidth / 2;

    const basketY = gameArea.clientHeight - 55;

    fallingHearts.forEach((heart, index) => {

        heart.y += heart.speed;

        heart.element.style.top = heart.y + "px";

        const caught =
            heart.y > basketY - 15 &&
            heart.y < basketY + 35 &&
            heart.x > basketX - 40 &&
            heart.x < basketX + 40;

        if (caught) {

            heart.element.remove();
            fallingHearts.splice(index, 1);

            collectedHearts++;

            gameScore.textContent =
                "قلب ها: " + collectedHearts + " از 10";

            if (collectedHearts >= targetHearts) {
                finishHeartGame();
            }

        } else if (heart.y > gameArea.clientHeight) {

            heart.element.remove();
            fallingHearts.splice(index, 1);

        }

    });

    if (!gameFinished) {
        requestAnimationFrame(updateHearts);
    }
}

// پایان بازی
function finishHeartGame() {

    gameFinished = true;

    gameScore.textContent = "همه قلب ها جمع شدند!";

    fallingHearts.forEach(heart => {
        heart.element.remove();
    });

    fallingHearts = [];

    gameMessage.classList.remove("hidden");

    gameMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// شروع بازی وقتی صفحه دنیای دونفره باز شد
function startHeartGame() {

    if (gameStarted || gameArea.clientWidth === 0) return;

    gameStarted = true;

    setInterval(() => {
        if (!gameFinished) {
            createFallingHeart();
        }
    }, 850);

    requestAnimationFrame(updateHearts);
}

// منتظر نمایش صفحه بازی می مانیم
const gameStartChecker = setInterval(() => {

    if (gameArea.clientWidth > 0) {
        clearInterval(gameStartChecker);
        startHeartGame();
    }

}, 300);

