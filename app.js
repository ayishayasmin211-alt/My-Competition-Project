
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
        try {
            window.speechSynthesis.cancel();
            statusText.textContent = "Listening... Speak now!";
            recognition.start();
        } catch (error) {
            statusText.textContent = "Please try again.";
        }
    });

    recognition.onresult = (event) => {
        const question =
            event.results[event.results.length - 1][0].transcript;

        questionText.textContent = question;
        statusText.textContent = "Question received!";

        const answer = getFarmerAnswer(question);
        answerText.textContent = answer;

        speakAnswer(answer);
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

// CROP IDENTIFICATION

function getCrop(text) {
    const crops = {
        tomato: [
            "தக்காளி", "tomato", "டொமேட்டோ", "தக்காளி செடி"
        ],
        potato: [
            "உருளைக்கிழங்கு", "உருளை", "potato", "பொட்டேட்டோ"
        ],
        onion: [
            "வெங்காயம்", "onion", "வெங்காய செடி"
        ],
        brinjal: [
            "கத்திரிக்காய்", "கத்தரிக்காய்", "brinjal",
            "eggplant", "கத்திரி"
        ],
        chilli: [
            "மிளகாய்", "chilli", "chili", "மிளகாய் செடி"
        ],
        paddy: [
            "நெல்", "அரிசி பயிர்", "paddy", "rice"
        ],
        banana: [
            "வாழை", "வாழைப்பழம்", "banana"
        ],
        cotton: [
            "பருத்தி", "cotton"
        ]
    };

    for (const crop in crops) {
        if (crops[crop].some(word => text.includes(word))) {
            return crop;
        }
    }

    return null;
}

// SYMPTOM IDENTIFICATION

function getSymptom(text) {
    if (
        text.includes("மஞ்சள்") ||
        text.includes("yellow") ||
        text.includes("யெல்லோ")
    ) {
        return "yellow";
    }

    if (
        text.includes("கருக") ||
        text.includes("காய்ந்து") ||
        text.includes("வாட") ||
        text.includes("உலர") ||
        text.includes("dry") ||
        text.includes("wilting")
    ) {
        return "dry";
    }

    if (
        text.includes("புள்ளி") ||
        text.includes("கரும்புள்ளி") ||
        text.includes("spot") ||
        text.includes("பழுப்பு")
    ) {
        return "spots";
    }

    if (
        text.includes("பூச்சி") ||
        text.includes("புழு") ||
        text.includes("worm") ||
        text.includes("insect")
    ) {
        return "pest";
    }

    if (
        text.includes("வளர") ||
        text.includes("வளர்ச்சி") ||
        text.includes("growth")
    ) {
        return "growth";
    }

    return null;
}

// FARMER ANSWERS

function getFarmerAnswer(question) {
    const text = question.toLowerCase();

    const crop = getCrop(text);
    const symptom = getSymptom(text);

    if (
        text.includes("விலை") ||
        text.includes("மார்க்கெட்") ||
        text.includes("market price")
    ) {
        return "பயிரின் இன்றைய சந்தை விலையை அறிய அருகிலுள்ள உழவர் சந்தை அல்லது அதிகாரப்பூர்வ வேளாண் சந்தை இணையதளத்தைப் பாருங்கள். விலைகள் இடத்திற்கு ஏற்ப மாறுபடும்.";
    }

    if (!crop) {
        return "நீங்கள் எந்தப் பயிரைப் பற்றிக் கேட்கிறீர்கள்? தக்காளி, உருளைக்கிழங்கு, வெங்காயம் அல்லது வேறு பயிரின் பெயரைச் சொல்லுங்கள். சரியான வழிகாட்டுதலை வழங்க முயற்சிக்கிறேன்.";
    }

    const cropNames = {
        tomato: "தக்காளி",
        potato: "உருளைக்கிழங்கு",
        onion: "வெங்காயம்",
        brinjal: "கத்திரிக்காய்",
        chilli: "மிளகாய்",
        paddy: "நெல்",
        banana: "வாழை",
        cotton: "பருத்தி"
    };

    const name = cropNames[crop];

    if (symptom === "yellow") {
        return name + " பயிரின் இலைகள் மஞ்சளாக மாறுவதற்கு அதிகப்படியான தண்ணீர், நீர் பற்றாக்குறை, ஊட்டச்சத்து குறைபாடு அல்லது நோய் தாக்குதல் காரணமாக இருக்கலாம். மண்ணின் ஈரப்பதத்தையும் இலைகளின் இருபுறத்தையும் பரிசோதியுங்கள். சரியான காரணத்தைக் கண்டறிய பயிரின் புகைப்படத்தை வேளாண்மை நிபுணரிடம் காட்டுங்கள்.";
    }

    if (symptom === "dry") {
        return name + " பயிர் வாடுவதற்கு நீர் பற்றாக்குறை, வேர்ப் பாதிப்பு அல்லது நோய் தாக்குதல் காரணமாக இருக்கலாம். மண்ணின் ஈரப்பதத்தைப் பாருங்கள். தண்ணீர் தேங்காமல் சரியான வடிகால் வசதி இருப்பதை உறுதி செய்யுங்கள். பாதிக்கப்பட்ட பயிரை நிபுணரிடம் காட்டுங்கள்.";
    }

    if (symptom === "spots") {
        return name + " பயிரில் இலைப் புள்ளிகள் தோன்றுவதற்கு பூஞ்சை அல்லது பாக்டீரியா நோய், பூச்சி தாக்குதல் போன்றவை காரணமாக இருக்கலாம். பாதிக்கப்பட்ட இலைகளைப் பரிசோதித்து, பயிரின் புகைப்படத்துடன் வேளாண்மை நிபுணரிடம் ஆலோசனை பெறுங்கள்.";
    }

    if (symptom === "pest") {
        return name + " பயிரில் பூச்சி அல்லது புழு தாக்குதல் இருக்கலாம். இலைகளின் முன்புறம், பின்புறம் மற்றும் தண்டுப் பகுதிகளைப் பரிசோதியுங்கள். பூச்சியின் வகையை அடையாளம் கண்ட பிறகே சரியான கட்டுப்பாட்டு முறையைத் தேர்வு செய்யுங்கள்.";
    }

    if (symptom === "growth") {
        return name + " பயிரின் வளர்ச்சி குறைவதற்கு மண் வளம், தண்ணீர், சூரிய ஒளி அல்லது ஊட்டச்சத்து குறைபாடு காரணமாக இருக்கலாம். மண்ணின் நிலை மற்றும் பயிரின் வளர்ச்சியைப் பரிசோதித்து வேளாண்மை நிபுணரிடம் ஆலோசனை பெறுங்கள்.";
    }

    return name + " பயிரைப் பற்றி உங்கள் கேள்விக்கு நன்றி! என்ன பிரச்சினை இருக்கிறது என்பதை இன்னும் கொஞ்சம் விளக்குங்கள். இலைகள் மஞ்சளாக மாறுகிறதா, பூச்சி தாக்குதல் உள்ளதா அல்லது வளர்ச்சி குறைவாக உள்ளதா?";
}

// VOICE ANSWER

function speakAnswer(answer) {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(answer);
        speech.lang = "ta-IN";
        speech.rate = 0.9;

        window.speechSynthesis.speak(speech);
    }
}

