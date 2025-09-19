const listenBtn = document.getElementById("listen");
const recordBtn = document.getElementById("record");
const textBox = document.getElementById("textBox");
const dummyBtn = document.querySelector(".dummy-btn");

// Text to Voice (Jo likha hai usse bolna)
let speech = new SpeechSynthesisUtterance();

listenBtn.addEventListener('click', () => {
    speech.text = textBox.value; // Text box ka text le lo
    speechSynthesis.speak(speech); // Usse bol do
});

// Voice to Text (Jo bolenge usse likhna)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN"; // Hindi ke liye "hi-IN" likho
    recognition.continuous = false;
    recognition.interimResults = false;

    // Jab "Record" button dabayein
    recordBtn.addEventListener('click', () => {
        dummyBtn.style.display = "inline-block"; // Loading dikhana
        recognition.start(); // Sunna shuru karo
    });

    // Jab sun ke result mil jaaye
    recognition.onresult = (event) => {
        const bolneWalaText = event.results[0][0].transcript;
        textBox.value = bolneWalaText; // Usse text box me dikhana
        dummyBtn.style.display = "none"; // Loading hata do
    };

    // Agar koi error aaye
    recognition.onerror = (event) => {
        alert("Error: " + event.error);
        dummyBtn.style.display = "none"; // Loading hata do
    };

    // Jab bolna band ho jaaye
    recognition.onend = () => {
        dummyBtn.style.display = "none"; // Loading hata do
    };

} else {
    alert("Aapka browser voice se likhne ka feature support nahi karta.");
}
