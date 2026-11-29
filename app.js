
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

 recognition.onresult = async (event) => {
    const question =
        event.results[event.results.length - 1][0].transcript;

    questionText.textContent = question;
    statusText.textContent = "Getting AI answer...";
    answerText.textContent = "Please wait...";

    try {
        const response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question: question })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed");
        }

        const answer = data.answer;
        answerText.textContent = answer;
        statusText.textContent = "Answer received!";

        speakAnswer(answer);

    } catch (error) {
        console.error("AI Error:", error);

        answerText.textContent =
            "மன்னிக்கவும்! பதில் பெற முடியவில்லை. மீண்டும் முயற்சி செய்யுங்கள்.";

        statusText.textContent = "AI connection failed.";
    }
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


// IDENTIFY VEGETABLE FROM DATABASE

function getCrop(question) {
    if (typeof vegetables === "undefined") {
        return null;
    }

    const text = question.toLowerCase();

    const sortedVegetables = [...vegetables].sort((a, b) => {
        return Math.max(b.en.length, b.ta.length) -
               Math.max(a.en.length, a.ta.length);
    });

    for (const item of sortedVegetables) {
        const englishName = item.en.toLowerCase();
        const tamilName = item.ta.toLowerCase();

        if (
            text.includes(englishName) ||
            text.includes(tamilName)
        ) {
            return item;
        }
    }

    return null;
}


// IDENTIFY FARMING PROBLEM

function getSymptom(text) {
    if (
        text.includes("மஞ்சள்") ||
        text.includes("yellow") ||
        text.includes("யெல்லோ")
    ) {
        return "yellow";
    }

    if (
        text.includes("வாட") ||
        text.includes("காய்ந்து") ||
        text.includes("கருக") ||
        text.includes("dry") ||
        text.includes("wilting")
    ) {
        return "dry";
    }

    if (
        text.includes("புள்ளி") ||
        text.includes("தழும்பு") ||
        text.includes("spot") ||
        text.includes("பழுப்பு")
    ) {
        return "spots";
    }

    if (
        text.includes("பூச்சி") ||
        text.includes("புழு") ||
        text.includes("insect") ||
        text.includes("pest") ||
        text.includes("worm")
    ) {
        return "pest";
    }

    if (
        text.includes("வளர்ச்சி") ||
        text.includes("வளரவில்லை") ||
        text.includes("வளர") ||
        text.includes("growth")
    ) {
        return "growth";
    }

    if (
        text.includes("தண்ணீர்") ||
        text.includes("நீர்") ||
        text.includes("water")
    ) {
        return "water";
    }

    if (
        text.includes("பூ") ||
        text.includes("பூக்கள்") ||
        text.includes("flower")
    ) {
        return "flower";
    }

    if (
        text.includes("கனி") ||
        text.includes("காய்") ||
        text.includes("பழம்") ||
        text.includes("fruit")
    ) {
        return "fruit";
    }

    return null;
}


// GENERATE FARMING ANSWER

function getFarmerAnswer(question) {
    const text = question.toLowerCase();

    const crop = getCrop(text);
    const symptom = getSymptom(text);

    if (
        text.includes("விலை") ||
        text.includes("மார்க்கெட்") ||
        text.includes("market price")
    ) {
        const cropName = crop ? crop.ta : "இந்தப் பயிர்";

        return cropName +
            " பயிரின் இன்றைய சந்தை விலையை அறிய அருகிலுள்ள உழவர் சந்தை அல்லது அதிகாரப்பூர்வ சந்தை விலை இணையதளத்தைப் பாருங்கள். விலைகள் இடம் மற்றும் நாளுக்கு ஏற்ப மாறுபடும்.";
    }

    if (!crop) {
        return "நீங்கள் எந்தக் காய்கறி அல்லது பயிரைப் பற்றிக் கேட்கிறீர்கள்? அதன் தமிழ் அல்லது ஆங்கிலப் பெயரைச் சொல்லுங்கள். உதாரணமாக தக்காளி, கேரட், வெங்காயம் அல்லது கத்திரிக்காய்.";
    }

    const name = crop.ta;

    if (symptom === "yellow") {
        return name + " பயிரின் இலைகள் மஞ்சளாக மாறுவதற்கு நீர் பற்றாக்குறை, அதிகப்படியான தண்ணீர், ஊட்டச்சத்து குறைபாடு அல்லது நோய் தாக்குதல் காரணமாக இருக்கலாம். மண்ணின் ஈரப்பதத்தையும் இலைகளின் இருபுறத்தையும் பரிசோதியுங்கள். சரியான காரணத்தைக் கண்டறிய பயிரின் புகைப்படத்தை வேளாண்மை நிபுணரிடம் காட்டுங்கள்.";
    }

    if (symptom === "dry") {
        return name + " பயிர் வாடுவதற்கு நீர் பற்றாக்குறை, வேர்ப் பாதிப்பு அல்லது நோய் தாக்குதல் காரணமாக இருக்கலாம். மண்ணின் ஈரப்பதத்தைப் பரிசோதியுங்கள். தண்ணீர் தேங்காமல் வடிகால் வசதி இருப்பதை உறுதி செய்யுங்கள்.";
    }

    if (symptom === "spots") {
        return name + " பயிரில் இலைப் புள்ளிகள் தோன்றுவதற்கு பூஞ்சை அல்லது பாக்டீரியா நோய், பூச்சி தாக்குதல் போன்றவை காரணமாக இருக்கலாம். பாதிக்கப்பட்ட இலைகளின் புகைப்படத்தை வேளாண்மை நிபுணரிடம் காட்டி ஆலோசனை பெறுங்கள்.";
    }

    if (symptom === "pest") {
        return name + " பயிரில் பூச்சி அல்லது புழு தாக்குதல் இருக்கலாம். இலைகளின் முன்புறம், பின்புறம் மற்றும் தண்டுப் பகுதிகளைப் பரிசோதியுங்கள். பூச்சியின் வகையை அடையாளம் கண்ட பிறகே சரியான கட்டுப்பாட்டு முறையைத் தேர்வு செய்யுங்கள்.";
    }

    if (symptom === "growth") {
        return name + " பயிரின் வளர்ச்சி குறைவதற்கு மண் வளம், தண்ணீர், சூரிய ஒளி அல்லது ஊட்டச்சத்து குறைபாடு காரணமாக இருக்கலாம். மண்ணின் நிலையைப் பரிசோதித்து வேளாண்மை நிபுணரிடம் ஆலோசனை பெறுங்கள்.";
    }

    if (symptom === "water") {
        return name + " பயிருக்குத் தேவையான தண்ணீரின் அளவு மண் வகை, வானிலை மற்றும் பயிரின் வளர்ச்சி நிலையைப் பொறுத்து மாறுபடும். மண்ணின் ஈரப்பதத்தைப் பார்த்து தண்ணீர் கொடுங்கள். நீர் தேங்குவதைத் தவிருங்கள்.";
    }

    if (symptom === "flower") {
        return name + " பயிரில் பூக்கள் உதிர்வதற்கு அதிக வெப்பம், தண்ணீர் பற்றாக்குறை, ஊட்டச்சத்து சமநிலையின்மை அல்லது பூச்சித் தாக்குதல் காரணமாக இருக்கலாம். பயிரின் நிலையைப் பரிசோதித்து வேளாண்மை நிபுணரிடம் ஆலோசனை பெறுங்கள்.";
    }

    if (symptom === "fruit") {
        return name + " பயிரில் காய்கள் அல்லது பழங்கள் உதிர்வதற்கு நீர் அழுத்தம், வெப்பநிலை மாற்றம், ஊட்டச்சத்து குறைபாடு அல்லது நோய் தாக்குதல் காரணமாக இருக்கலாம். பாதிக்கப்பட்ட காய்களையும் செடியையும் பரிசோதியுங்கள்.";
    }

    return name + " பயிரைப் பற்றிய உங்கள் கேள்விக்கு நன்றி! என்ன பிரச்சினை இருக்கிறது என்பதை இன்னும் கொஞ்சம் விளக்குங்கள். இலைகள் மஞ்சளாக மாறுகிறதா, பூச்சி தாக்குதல் உள்ளதா அல்லது வளர்ச்சி குறைவாக உள்ளதா?";
}


// VOICE ANSWER

function speakAnswer(answer) {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();

        const cleanAnswer = answer
            .replace(/\*\*/g, "")
            .replace(/\*/g, "")
            .replace(/#/g, "")
            .replace(/_/g, "")
            .replace(/`/g, "")
            .replace(/-/g, " ");

        const speech = new SpeechSynthesisUtterance(cleanAnswer);
        speech.lang = "ta-IN";
        speech.rate = 0.9;

        window.speechSynthesis.speak(speech);
    }
}
