function formatText(command) {
    document.execCommand(command, false, null);
}

function changeTextColor(color) {
    document.execCommand("foreColor", false, color);
}

function changeFontSize(size) {
    document.execCommand("fontSize", false, size);
}

function saveText() {
    let text = document.getElementById("editor").innerText;
    let blob = new Blob([text], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "text-editor-output.txt";
    link.click();
}

function clearEditor() {
    document.getElementById("editor").innerText = "";
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}
