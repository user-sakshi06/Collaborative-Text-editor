// =======================================
// Get Room From URL
// =======================================

const params = new URLSearchParams(window.location.search);

const roomId = params.get("room");

// =======================================
// HTML Elements
// =======================================

const roomTitle = document.getElementById("roomTitle");
const userCount = document.getElementById("userCount");
const userList = document.getElementById("userList");
const backBtn = document.getElementById("backBtn");

// =======================================
// Show Room Name
// =======================================

roomTitle.textContent = roomId;

// =======================================
// Create Quill Editor
// =======================================

const quill = new Quill("#editor", {
    theme: "snow",
    modules: {
        toolbar: [
            [{ font: [] }],
            [{ size: ["small", false, "large", "huge"] }],

            [{ header: [1, 2, 3, false] }],

            ["bold", "italic", "underline", "strike"],

            [{ color: [] }, { background: [] }],

            [{ script: "sub" }, { script: "super" }],

            [{ list: "ordered" }, { list: "bullet" }],
            [{ indent: "-1" }, { indent: "+1" }],

            [{ align: [] }],

            ["blockquote", "code-block"],

            ["link", "image", "video"],

            ["clean"]
        ],

        history: {
            delay: 1000,
            maxStack: 500,
            userOnly: true
        }
    }
});

// =======================================
// Join Room
// =======================================

// Ask user for a name
let username = prompt("Enter your name");

if (!username || username.trim() === "") {

    username = "Guest";

}

joinDocument(roomId, username);
// =======================================
// Load Document
// =======================================

socket.on("load-document", (document) => {

    quill.setContents(document);

    quill.enable();

    quill.focus();

});

// =======================================
// User Types
// =======================================

quill.on("text-change", (delta, oldDelta, source) => {

    if (source !== "user") return;

    sendChange(delta);

});

// =======================================
// Receive Changes
// =======================================

socket.on("receive-change", (delta) => {

    quill.updateContents(delta);

});

// =======================================
// Document Saved
// =======================================

socket.on("document-saved", () => {

    console.log("Document Saved");

});

// =======================================
// User List
// =======================================

socket.on("users-updated", (users) => {

    renderUsers(users);

});

// =======================================
// Back Button
// =======================================

backBtn.addEventListener("click", () => {

    leaveDocument();

    window.location.href = "index.html";

});

// =======================================
// Render Users
// =======================================

function renderUsers(users) {

    userList.innerHTML = "";

    userCount.textContent = `Users Online : ${users.length}`;

    users.forEach(user => {

        const div = document.createElement("div");

        div.className = "user";

        div.textContent = `🟢 ${user.username}`;

        userList.appendChild(div);

    });

}
