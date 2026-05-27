function sendMessage() {

    let input = document.getElementById("userInput").value.toLowerCase();

    let chatbox = document.getElementById("chatbox");

    let userMessage = "<p><b>You:</b> " + input + "</p>";

    let botReply = "";

    if(input.includes("hello")) {
        botReply = "Hello! How can I help you?";
    }

    else if(input.includes("study")) {
        botReply = "Create a timetable and revise daily.";
    }

    else if(input.includes("exam")) {
        botReply = "Practice previous question papers.";
    }

    else if(input.includes("bye")) {
        botReply = "Goodbye! Have a great day.";
    }

    else {
        botReply = "I am still learning. Please ask another question.";
    }

    let botMessage = "<p><b>AI:</b> " + botReply + "</p>";

    chatbox.innerHTML += userMessage + botMessage;

    document.getElementById("userInput").value = "";
}