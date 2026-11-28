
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
        text.includes("இலை") ||
        text.includes("மஞ்சள்") ||
        text.includes("நோய்")
    ) {
        return "பயிரின் இலை மஞ்சளாக மாறுவதற்கு பல காரணங்கள் இருக்கலாம். நீர் அளவு, மண் ஊட்டச்சத்து மற்றும் பூச்சி தாக்குதலை சரிபார்க்கவும். சரியான நோயறிதலுக்கு விவசாய நிபுணரின் ஆலோசனையைப் பெறவும்.";
    }

    if (
        text.includes("தக்காளி") ||
        text.includes("விலை") ||
        text.includes("மார்க்கெட்")
    ) {
        return "தக்காளியின் இன்றைய சந்தை விலையை உறுதிப்படுத்த அருகிலுள்ள உழவர் சந்தை அல்லது அதிகாரப்பூர்வ சந்தை விலை இணையதளத்தைப் பார்க்கவும்.";
    }

    return "உங்கள் கேள்விக்கு நன்றி! பயிரின் பெயர், அறிகுறிகள் மற்றும் விவரங்களைச் சொல்லுங்கள். சரியான விவசாய ஆலோசனைக்கு வேளாண்மை நிபுணரை அணுகவும்.";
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
