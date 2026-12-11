function makeBigger() {
    var textArea = document.getElementById("myText");

    textArea.style.fontSize = "24pt";
}
function changeStyle() {
    var textArea = document.getElementById("myText");
    var fancyButton = document.getElementById("fancyShmancy");

    if (fancyButton.checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function makeMoo() {
    var textArea = document.getElementById("myText");

    var text = textArea.value.toUpperCase();

    var sentences = text.split(".");
    var updatedSentences = [];

    for (var i = 0; i < sentences.length; i++) {
        var sentence = sentences[i];

        if (sentence.trim() !== "") {
            var words = sentence.split(" ");

            for (var j = words.length - 1; j >= 0; j--) {
                if (words[j] !== "") {
                    words[j] = words[j] + "-Moo";
                    break;
                }
            }

            sentence = words.join(" ");
        }

        updatedSentences.push(sentence);
    }

    textArea.value = updatedSentences.join(".");
}