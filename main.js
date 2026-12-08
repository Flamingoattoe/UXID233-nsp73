const RiceSign = [
    {
        id: 0,
        name: "Long Grain Rice",
        date: "Mar. 21 - Apr. 19",
        startMonth: 3,
        startDay: 21,
        endMonth: 4,
        endDay: 19,
        image: "images/long_grain_rice.jpg",
        sound: "sounds/long_grain_rice.mp3",
        text: "Long grain rice has a lower starch content than short grain rice, which gives it a fluffier texture when cooked. It is often used in pilafs and other dishes where a lighter, more separate grain is desired."
    },
    {
        id: 1,
        name: "Medium Grain Rice",
        date: "Apr. 20 - May 20",
        startMonth: 4,
        startDay: 20,
        endMonth: 5,
        endDay: 20,
        image: "images/medium_grain_rice.jpg",
        sound: "sounds/medium_grain_rice.mp3",
        text: "Medium grain rice has a moderate starch content, which gives it a balanced texture when cooked. It is often used in a variety of dishes and is a good all-around choice."
    },
    {
        id: 2,
        name: "Basmati Rice",
        date: "May 21 - Jun. 20",
        startMonth: 5,
        startDay: 21,
        endMonth: 6,
        endDay: 20,
        image: "images/basmati_rice.jpg",
        sound: "sounds/basmati_rice.mp3",
        text: "Basmati rice is a long-grain rice variety commonly used in Indian and Pakistani cuisine. It has a distinctive aroma and a light, fluffy texture when cooked. Basmati rice is known for its ability to remain separate and not clump together, making it ideal for biryanis, pilafs, and other aromatic dishes."
    },
    {
        id: 3,
        name: "Sushi Rice",
        date: "Jun. 21 - Jul. 22",
        startMonth: 6,
        startDay: 21,
        endMonth: 7,
        endDay: 22,
        image: "images/sushi_rice.jpg",
        sound: "sounds/sushi_rice.mp3",
        text: "Sushi rice, also known as shari or sumeshi, is a short-grain rice used in Japanese cuisine. It is typically seasoned with a mixture of vinegar, sugar, and salt, giving it a slightly sweet and tangy flavor. Sushi rice is sticky and holds together well, making it ideal for forming sushi rolls and nigiri. It is an essential component of sushi dishes and is often paired with fresh fish, vegetables, and other ingredients to create a variety of sushi options."
    },
    {
        id: 4,
        name: "Wild Rice",
        date: "Jul. 23 - Aug. 22",
        startMonth: 7,
        startDay: 23,
        endMonth: 8,
        endDay: 22,
        image: "images/wild_rice.jpg",
        sound: "sounds/wild_rice.mp3",
        text: "Wild rice is a type of grass seed that is native to North America. It has a distinctive nutty flavor and a chewy texture when cooked. Wild rice is often used in pilafs, salads, and as a side dish, and is known for its high protein and fiber content."
    },
    {
        id: 5,
        name: "Mochi Rice",
        date: "Aug. 23 - Sep. 22",
        startMonth: 8,
        startDay: 23,
        endMonth: 9,
        endDay: 22,
        image: "images/mochi_rice.jpg",
        sound: "sounds/mochi_rice.mp3",
        text: "Mochi rice is a short-grain rice variety commonly used in Japanese cuisine. It has a high starch content, which gives it a sticky texture when cooked. Mochi rice is often used in the preparation of mochi, a traditional Japanese dessert."
    },
    {
        id: 6,
        name: "Brown Rice",
        date: "Sep. 23 - Oct. 22",
        startMonth: 9,
        startDay: 23,
        endMonth: 10,
        endDay: 22,
        image: "images/brown_rice.jpg",
        sound: "sounds/brown_rice.mp3",
        text: "Brown rice is a whole grain rice that has been milled to remove the bran and germ, but still retains the endosperm. It has a nuttier flavor and chewier texture than white rice, and is higher in fiber, vitamins, and minerals."
    },
    {
        id: 7,
        name: "Red Rice",
        date: "Oct. 23 - Nov. 21",
        startMonth: 10,
        startDay: 23,
        endMonth: 11,
        endDay: 21,
        image: "images/red_rice.jpg",
        sound: "sounds/red_rice.mp3",
        text: "Red rice is a variety of rice that has a reddish color when cooked. It has a distinct, earthy flavor and a chewy texture when cooked. Red rice is often used in pilafs and as a side dish, and is known for its high protein and fiber content."
    },
    {
        id: 8,
        name: "Black Rice",
        date: "Nov. 22 - Dec. 21",
        startMonth: 11,
        startDay: 22,
        endMonth: 12,
        endDay: 21,
        image: "images/black_rice.jpg",
        sound: "sounds/black_rice.mp3",
        text: "Black rice is a variety of rice that has a dark purple color when cooked. It has a nuttier flavor and a chewier texture than white rice, and is higher in antioxidants and fiber."
    },
    {
        id: 9,
        name: "Sticky Rice",
        date: "Dec. 22 - Jan. 19",
        startMonth: 12,
        startDay: 22,
        endMonth: 1,
        endDay: 19,
        image: "images/sticky_rice.jpg",
        sound: "sounds/sticky_rice.mp3",
        text: "Sticky rice is a variety of rice that has a high starch content, which gives it a sticky texture when cooked. It is commonly used in Southeast Asian cuisine, particularly in dishes like Thai sticky rice and Vietnamese bánh chưng."
    },
    {
        id: 10,
        name: "Short Grain Rice",
        date: "Jan. 20 - Feb. 18",
        startMonth: 1,
        startDay: 20,
        endMonth: 2,
        endDay: 18,
        image: "images/short_grain_rice.jpg",
        sound: "sounds/short_grain_rice.mp3",
        text: "Short grain rice has a higher starch content than long grain rice, which gives it a softer texture when cooked. It is often used in risotto and other creamy dishes."
    },
    {
        id: 11,
        name: "Jasmine Rice",
        date: "Feb. 19 - Mar. 20",
        startMonth: 2,
        startDay: 19,
        endMonth: 3,
        endDay: 20,
        image: "images/jasmine_rice.jpg",
        sound: "sounds/jasmine_rice.mp3",
        text: "Jasmine rice is a long-grain rice variety that is popular in Thai and Vietnamese cuisine. It has a fragrant aroma and a light, fluffy texture when cooked."
    },
];

/*AI generated code to add zodiac signs and their corresponding rice types as an array*/
const zodiacSigns = [
    { name: "Aries", symbol: "♈", riceId: 0 },
    { name: "Taurus", symbol: "♉", riceId: 1 },
    { name: "Gemini", symbol: "♊", riceId: 2 },
    { name: "Cancer", symbol: "♋", riceId: 3 },
    { name: "Leo", symbol: "♌", riceId: 4 },
    { name: "Virgo", symbol: "♍", riceId: 5 },
    { name: "Libra", symbol: "♎", riceId: 6 },
    { name: "Scorpio", symbol: "♏", riceId: 7 },
    { name: "Sagittarius", symbol: "♐", riceId: 8 },
    { name: "Capricorn", symbol: "♑", riceId: 9 },
    { name: "Aquarius", symbol: "♒", riceId: 10 },
    { name: "Pisces", symbol: "♓", riceId: 11 }
];

const riceAudio = [];

RiceSign.forEach((rice) => {
    const audio = new Audio(rice.sound);

    /*How to lower audio*/
    audio.volume = 0.3;
    
    riceAudio.push(audio);
});

const enterSound = new Audio("sounds/star_enter.mp3");
let currentRiceAudio = null;

const pauseAudioButton = document.querySelector("#pauseAudio");
const showSignButton = document.querySelector("#ShowSign");
const dobInput = document.querySelector("#DOB");
const output = document.querySelector("#output");
function stop_all_sounds() {

    riceAudio.forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
    });

    currentRiceAudio = null;
}

function playRiceSound(riceId) {
    stop_all_sounds();

    currentRiceAudio = riceAudio[riceId];

    if (currentRiceAudio) {
        currentRiceAudio.currentTime = 0;
        currentRiceAudio.loop = true;

        if (pauseAudioButton) {
            pauseAudioButton.hidden = false;
            pauseAudioButton.textContent = "Pause Audio";
        }

        currentRiceAudio.play().catch((error) => {
            console.error("Audio playback failed:", error);
        });
    }
}

if (pauseAudioButton) {
    pauseAudioButton.addEventListener("click", () => {

        if (!currentRiceAudio) {
            return;
        }

        if (currentRiceAudio.paused) {
            currentRiceAudio.play().then(() => {
                pauseAudioButton.textContent = "Pause Audio";
            }).catch((error) => {
                console.error("Audio playback failed:", error);
            });

        } else {
            currentRiceAudio.pause();
            pauseAudioButton.textContent = "Resume Audio";
        }
    });
}

function findRiceSign(month, day) {

    for (let i = 0; i < RiceSign.length; i++) {

        const rice = RiceSign[i];

        if (rice.startMonth < rice.endMonth) {

            if (
                (month === rice.startMonth && day >= rice.startDay) ||
                (month === rice.endMonth && day <= rice.endDay) ||
                (month > rice.startMonth && month < rice.endMonth)
            ) {
                return rice;
            }

        } else {
            if (
                (month === rice.startMonth && day >= rice.startDay) ||
                (month === rice.endMonth && day <= rice.endDay) ||
                month > rice.startMonth ||
                month < rice.endMonth
            ) {
                return rice;
            }
        }
    }
    return null;
}

function displaySign(sign) {

    if (!sign) {
        return;
    }
    const riceName = document.querySelector("#name");
    const riceDate = document.querySelector("#date");
    const riceImage = document.querySelector("#image");
    const riceText = document.querySelector("#text");

    riceName.textContent = sign.name;
    riceDate.textContent = sign.date;
    riceText.textContent = sign.text;
    riceImage.src = sign.image;
    riceImage.alt = sign.name;
    riceImage.hidden = false;
    output.hidden = false;
    playRiceSound(sign.id);
    
    /*How to have a jump to the results after the date has been entered or button pressed*/
    output.scrollIntoView({
    behavior: "smooth",
    block: "start"
});
}

function resetResults() {
    stop_all_sounds();
    output.hidden = true;

    const riceImage = document.querySelector("#image");
    riceImage.hidden = true;

    if (pauseAudioButton) {
        pauseAudioButton.hidden = true;
        pauseAudioButton.textContent = "Pause Audio";
    }
}

showSignButton.addEventListener("click", (event) => {
    event.preventDefault();
    resetResults();
    if (!dobInput.value) {
        alert("Please enter your date of birth.");
        return;
    }

    enterSound.currentTime = 0;
    enterSound.play().catch((error) => {
        console.error("Enter sound playback failed:", error);
    });

    const birthday = new Date(dobInput.value);
    const month = birthday.getMonth() + 1;
    const day = birthday.getDate();
    const result = findRiceSign(month, day);
    if (result) {
        displaySign(result);
        console.log("Your rice type is:", result.name);
    } else {
        alert("Unable to find your rice type.");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches("button")) {
        event.preventDefault();
        event.target.click();
    }
});

/*How to combine prevous code with new code to allow for an "enter" key press on the tabbed zodiac buttons*/
const zodiacGrid = document.querySelector("#zodiacGrid");
zodiacSigns.forEach((zodiac) => {
    const button = document.createElement("button");
    button.classList.add("zodiac-button");
    button.type = "button";
    button.innerHTML = `
        <span class="zodiac-symbol">${zodiac.symbol}</span>
        <span class="zodiac-name">${zodiac.name}</span>
    `;

    button.addEventListener("click", () => {
        resetResults();
        displaySign(RiceSign[zodiac.riceId]);
    });

    zodiacGrid.appendChild(button);
});
