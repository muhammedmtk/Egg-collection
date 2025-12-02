// --- 1. إعداد عناصر الواجهة (UI Setup) ---
let StartButtom = document.createElement("button");
StartButtom.innerText = "Start";
document.body.append(StartButtom);

let StopButtom = document.createElement("button");
StopButtom.innerText = "Stop";
document.body.append(StopButtom);

let scoreDiv = document.createElement("div");
let count = 0;
scoreDiv.innerText = `Score:${count}`;
scoreDiv.style.width = "200px";
scoreDiv.style.position = "absolute";
scoreDiv.style.top = "10px";
scoreDiv.style.left = "800px";
scoreDiv.style.fontSize = "30px";
scoreDiv.style.fontWeight = "bold";
document.body.append(scoreDiv);

let timer = 60;
let timerDiv = document.createElement("div");
timerDiv.innerText = `timer: ${timer}`;
timerDiv.style.position = "absolute";
timerDiv.style.top = "10px";
timerDiv.style.right = "10px";
timerDiv.style.fontSize = "30px";
timerDiv.style.fontWeight = "bold";
timerDiv.style.color = "red";
document.body.append(timerDiv);


// --- 2. تعريف الكلاسات (Classes) ---
class egg {
    constructor() {
        this.img = document.createElement("img");
        this.img.src = "images/egg.png";
        this.img.style.width = "200px";
        this.img.style.position = "absolute";
        this.img.style.left = "100px";
        document.body.append(this.img);
        this.img.style.left = Math.floor(Math.random() * (window.innerWidth - parseInt(this.img.style.width))) + "px";
        this.bottom = 700;
        this.left = 0;
        this.img.style.bottom = this.bottom + "px";
    }
    fall() {
        this.bottom -= 20;
        this.left = parseInt(this.img.style.left);
        if (this.bottom >= 100) {
            this.img.style.visibility = "visible";
            this.img.style.bottom = this.bottom + "px";
            this.img.src = "images/egg.png";
        } else if (this.bottom == 60) {
            this.img.src = "images/egg2.png";
            setTimeout(() => {
                this.bottom = 800;
                this.img.style.left = Math.floor(Math.random() * (window.innerWidth - parseInt(this.img.style.width))) + "px";
            }, 200)
        }
    }
}

class basket {
    constructor() {
        this.basketshape = document.createElement("img");
        this.basketshape.src = "images/egg3.png";
        this.basketshape.style.width = "200px";
        this.basketshape.style.position = "absolute";
        this.basketshape.style.bottom = "0px";
        document.body.append(this.basketshape);

        this.bottom = 0;
        this.left = 0;
        this.basketshape.style.left = this.left + "px";
        document.addEventListener("keydown", (e) => {
            if (e.code === "ArrowRight" && this.left < window.innerWidth - parseInt(this.basketshape.style.width) - 10) {
                this.left += 30;
                this.basketshape.style.left = this.left + "px";
            } else if (e.code === "ArrowLeft" && this.left > 0) {
                this.left -= 30;
                this.basketshape.style.left = this.left + "px";
            }
        })
    }
}

// --- 3. المتغيرات العامة (Global Variables) ---
let eggShape = new egg();
let basketshape = new basket();
let allEgg = [];
allEgg.push(eggShape);

let id = null;  // Level 1 Interval
let id2 = null; // Level 2 Interval
let id4 = null; // Timer Interval
let isGameRunning = false;
let level2Reached = false; // Flag to prevent infinite level up


// --- 4. دالة منطق اللعبة (Game Logic Helper) ---
function runGameLogic(eggArray) {
    eggArray.forEach((currentEgg) => {
        currentEgg.fall();
        // الكشف عن التصادم
        if (currentEgg.bottom <= 100 && currentEgg.bottom > 60 &&
            currentEgg.left >= basketshape.left - 130 &&
            currentEgg.left <= basketshape.left + 100) {
            
            if (currentEgg.img.style.visibility != "hidden") {
                count++;
                currentEgg.img.style.visibility = "hidden";
                scoreDiv.innerText = `Score:${count}`;
            }
        }
    });
}


// --- 5. زر البداية (Start Button) ---
StartButtom.onclick = function () {
    // منع التكرار
    if (isGameRunning === true) return;
    isGameRunning = true;
    
    // إعادة تعيين القيم عند بدء لعبة جديدة (اختياري)
    if(timer <= 0 || count >= 100) {
        timer = 60;
        count = 0;
        scoreDiv.innerText = `Score:${count}`;
        level2Reached = false;
        // إعادة التايمر للشاشة
        timerDiv.innerText = `time: ${timer}`;
    }

    // تشغيل التايمر
    id4 = setInterval(() => {
        if (timer > 0) {
            timer--;
            timerDiv.innerText = `time: ${timer}`;
        } else {
            // الخسارة
            stopAll();
            alert("Game Over");
        }
    }, 1000);

    // تشغيل المستوى الأول (Level 1)
    id = setInterval(() => {
        runGameLogic(allEgg); // تحريك البيض وحساب النقاط

        // شرط الانتقال للمستوى الثاني
        if (count >= 10 && !level2Reached) {
            level2Reached = true; // عشان ميدخلش هنا تاني
            clearInterval(id);    // وقف المستوى الأول
            startLevel2();        // ابدأ المستوى الثاني
        }
        
        // شرط الفوز
        if (count >= 100) {
            stopAll();
            setTimeout(()=> alert("You Win!"), 10);
        }

    }, 30); // سرعة عادية
};


// دالة تشغيل المستوى الثاني (مفصولة للتنظيم)8
function startLevel2() {
    // إضافة بيضة جديدة
    let newEgg = new egg();
    allEgg.push(newEgg);

    // تشغيل اللوب بسرعة أعلى
    id2 = setInterval(() => {
        runGameLogic(allEgg);
        
        // شرط الفوز (مكرر هنا للأمان)
        if (count >= 100) {
            stopAll();
            setTimeout(()=> alert("You Win!"), 10);
        }
    }, 20); // سرعة أعلى
}


// --- 6. زر التوقف ودالة الإيقاف (Stop Logic) ---
function stopAll() {
    isGameRunning = false;
    clearInterval(id);
    clearInterval(id2);
    clearInterval(id4);
}

StopButtom.onclick = function () {
    stopAll();
};