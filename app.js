const message = document.getElementById("message");
const submessage = document.getElementById("submessage");

function jarvisSay(text, subtext = "") {
    message.textContent = text;
    submessage.textContent = subtext;
}

setTimeout(() => {
    jarvisSay(
        "Good evening.",
        "JARVIS systems initialized."
    );
}, 500);

setTimeout(() => {
    jarvisSay(
        "How may I assist?",
        "Awaiting command."
    );
}, 3000);
