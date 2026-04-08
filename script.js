let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

function saveData() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes(list = notes) {
    const notesDiv = document.getElementById("notes");
    notesDiv.innerHTML = "";

    list.forEach((note, index) => {
        notesDiv.innerHTML += `
            <div class="note">
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <button onclick="editNote(${index})">✏️</button>
                <button onclick="deleteNote(${index})">❌</button>
            </div>
        `;
    });
}

function addNote() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (!title || !content) return;

    if (editIndex !== null) {
        notes[editIndex] = { title, content };
        editIndex = null;
    } else {
        notes.push({ title, content });
    }

    saveData();
    displayNotes();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function editNote(index) {
    document.getElementById("title").value = notes[index].title;
    document.getElementById("content").value = notes[index].content;
    editIndex = index;
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveData();
    displayNotes();
}

function searchNotes() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(search) ||
        note.content.toLowerCase().includes(search)
    );

    displayNotes(filtered);
}

/* 🌙 Темна тема */
function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark"));
}

// загрузка теми
if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark");
}

displayNotes();