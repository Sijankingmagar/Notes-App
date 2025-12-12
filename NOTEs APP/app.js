const notes = JSON.parse(localStorage.getItem("notes"))||[];

const titleInput= document.getElementById("title-input");
const TextInput = document.getElementById("note-input");
const addBtn = document.getElementById('addBtn');
const noteList = document.getElementById('notes-list');
const searchInput = document.getElementById("search-note");

function saveNotes(){
       localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(keyword=""){
    noteList.innerHTML = "";

     const filternotes = notes.filter(note=>
        note.title.toLowerCase().includes(keyword)||
        note.text.toLowerCase().includes(keyword)
    )

    filternotes.forEach((note, index)=>{
        const li = document.createElement("li");
        li.classList.add("note-item");

        const content = document.createElement("div");
        content .classList.add("note-content");
        content.innerHTML = `<h3>${note.title}</h3><p>${note.text}</p>`;
    
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent ="Delete";
        deleteBtn.classList.add("delete-btn");
        
        li.appendChild(content);
        li.appendChild(deleteBtn);
        li.appendChild(editBtn);
        noteList.appendChild(li);

        deleteBtn.addEventListener("click", ()=>{
            notes.splice(index,1);
            saveNotes();
            renderNotes();
        })

        editBtn.addEventListener("click", ()=>{
            titleInput.value = note.title;
            TextInput.value = note.text;
            notes.splice(index,1);
            saveNotes();
            renderNotes();

            addBtn.textContent = "Update";
            const updatedHandler = ()=>{
                const updatedTitle = titleInput.value.trim();
                const updatedText = TextInput.value.trim();

                if(updatedTitle ===''&& updatedText ===''){
                    alert("Please enter both title and note.")
                }else{
                    notes.push({title: updatedTitle, text: updatedText});
                    saveNotes();
                    renderNotes();
                    titleInput.value='';
                    TextInput.value='';
                    addBtn.textContent = "Add";
                    addBtn.removeEventListener("click", updatedHandler);
                }
            }

            addBtn.addEventListener("click", updatedHandler);

        })
    });
}

addBtn.addEventListener("click",()=>{
    const title = titleInput.value.trim();
    const text = TextInput.value.trim();

    if(title === ''&&text ===''){
        alert("Please enter both title and note.");
        return;
    }
    notes.push({title,text , important:false});
    saveNotes();
    renderNotes();
    titleInput.value='';
    TextInput.value='';
});

searchInput.addEventListener("input",()=>{
    const keyword = searchInput.value.trim().toLowerCase();
    renderNotes(keyword);
})

renderNotes();