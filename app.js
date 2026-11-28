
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
        text.includes("எல") ||
        text.includes("மஞ்சள்") ||
        text.includes("யெல்லோ") ||
        text.includes("yellow") ||
        text.includes("டொமேட்டோ") ||
        text.includes("tomato")
    ) {
        return "தக்காளி செடியின் இலை மஞ்சளாக மாறுவதற்கு அதிகப்படியான தண்ணீர், குறைவான ஊட்டச்சத்து அல்லது பூச்சி தாக்குதல் காரணமாக இருக்கலாம். மண்ணில் நீர் தேங்குகிறதா என்று பாருங்கள். இலைகளின் இரண்டு பக்கங்களையும் பூச்சிகளுக்காகச் சரிபாருங்கள். சரியான காரணத்தை அறிய செடியின் புகைப்படத்தை வேளாண்மை நிபுணரிடம் காட்டுங்கள்.";
    }

    return "உங்கள் கேள்விக்கு நன்றி! பயிரின் பெயர் மற்றும் அறிகுறிகளை இன்னும் கொஞ்சம் விளக்குங்கள். சரியான ஆலோசனைக்கு வேளாண்மை நிபுணரை அணுகுங்கள்.";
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
