
const micButton = document.getElementById("micButton");
const statusText = document.getElementById("status");
const questionText = document.getElementById("question");
const answerText = document.getElementById("answer");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.lang = "ta-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    micButton.addEventListener("click", () => {
        statusText.textContent = "Listening... Speak now!";
        recognition.start();
    });

    recognition.onresult = (event) => {
        const question = event.results[0][0].transcript;

        questionText.textContent = question;
        statusText.textContent = "Question received!";

        answerText.textContent = getFarmerAnswer(question);

        speakAnswer(answerText.textContent);
    };

    recognition.onerror = () => {
        statusText.textContent =
            "Voice recognition failed. Please try again.";
    };

    recognition.onend = () => {
        if (statusText.textContent === "Listening... Speak now!") {
            statusText.textContent = "Press microphone to try again.";
        }
    };

} else {
    statusText.textContent =
        "Please use Google Chrome for voice support.";
}

function getFarmerAnswer(question) {
    const text = question.toLowerCase();

    if (
        text.includes("மஞ்சள்") ||
        text.includes("யெல்லோ") ||
        text.includes("yellow") ||
        text.includes("நிறம்") ||
        text.includes("கலர்") ||
        text.includes("மாறுது") ||
        text.includes("மாறுகிறது") ||
        text.includes("இலை") ||
        text.includes("எல")
    ) {
        return "தக்காளி செடியின் இலை அல்லது நிறம் மாறுவதற்கு நீர் பற்றாக்குறை, அதிகப்படியான தண்ணீர், ஊட்டச்சத்து குறைபாடு அல்லது பூச்சி தாக்குதல் காரணமாக இருக்கலாம். மண்ணில் நீர் தேங்காமல் பார்த்துக்கொள்ளுங்கள். இலைகளின் இருபுறமும் பூச்சிகள் உள்ளனவா என்று பாருங்கள். சரியான காரணத்தை அறிய செடியின் புகைப்படத்தை வேளாண்மை நிபுணரிடம் காட்டுங்கள்.";
    }

    if (
        text.includes("விலை") ||
        text.includes("மார்க்கெட்")
    ) {
        return "தக்காளியின் இன்றைய சந்தை விலையை அறிய அருகிலுள்ள உழவர் சந்தை அல்லது அதிகாரப்பூர்வ சந்தை விலை இணையதளத்தைப் பாருங்கள்.";
    }

    return "உங்கள் கேள்விக்கு நன்றி! பயிரின் பெயர் மற்றும் அறிகுறிகளை இன்னும் கொஞ்சம் விளக்குங்கள்.";
}

function speakAnswer(answer) {
    if ("speechSynthesis" in window) {
        const speech = new SpeechSynthesisUtterance(answer);
        speech.lang = "ta-IN";
        speech.rate = 0.9;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    }
}
