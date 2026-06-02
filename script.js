let notes = JSON.parse(localStorage.getItem("notes")) || [
    {
        id: generateId(),
        heading: "Uber clone from youtube",
        img: "",
        description: "i have to make uber clone just the front end part as of now",
        datetime: "",
        category: "important"
    },
    {
        id: generateId(),
        heading: "Gym Workout Plan",
        img: "",
        description: "prepare a 5-day workout routine for muscle gain",
        datetime: "2026-04-22T07:00",
        category: "urgent"
    },
    {
        id: generateId(),
        heading: "Portfolio Website",
        img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        description: "create personal portfolio with projects and contact section",
        datetime: "",
        category: "important"
    },
    {
        id: generateId(),
        heading: "JavaScript Practice",
        img: "",
        description: "solve 5 problems daily from JS concepts",
        datetime: "2026-04-23T18:00",
        category: "No rush"
    },
    {
        id: generateId(),
        heading: "Buy Groceries",
        img: "",
        description: "milk, eggs, bread, peanut butter, fruits",
        datetime: "2026-04-21T20:00",
        category: "urgent"
    },
    {
        id: generateId(),
        heading: "Travel Planning",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        description: "plan a weekend trip with friends",
        datetime: "",
        category: "No rush"
    },
    {
        id: generateId(),
        heading: "Read Atomic Habits",
        img: "",
        description: "read at least 20 pages daily before sleep",
        datetime: "",
        category: "important"
    },
    {
        id: generateId(),
        heading: "Client Audit Work",
        img: "",
        description: "complete documentation and checklist for audit",
        datetime: "2026-04-24T10:30",
        category: "urgent"
    },
    {
        id: generateId(),
        heading: "Learn CSS Grid",
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
        description: "understand grid layout and build responsive UI",
        datetime: "",
        category: "important"
    },
    {
        id: generateId(),
        heading: "Watch React Tutorial",
        img: "https://img.youtube.com/vi/bMknfKXIFA8/maxresdefault.jpg",
        description: "complete React basics from YouTube",
        datetime: "2026-04-26T19:00",
        category: "No rush"
    }
];

function generateId() {
    return crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString() + Math.random().toString(16).slice(2);
}

//LocalStorage
function saveToLocal(){
    localStorage.setItem("notes", JSON.stringify(notes));
}


//for Theme
let toggle = document.querySelector("#toggle");
let body = document.querySelector("body")

function applyTheme(){
    let savedTheme = localStorage.getItem("theme");

    if(savedTheme === "light"){
        body.classList.add("light");
        toggle.checked = false;
    } 
    else if(savedTheme === "dark"){
        body.classList.remove("light");
        toggle.checked = true;
    } 
    else {
        // fallback to system
        if(window.matchMedia("(prefers-color-scheme: dark)").matches){
            body.classList.remove("light");
            toggle.checked = true;
        } else {
            body.classList.add("light");
            toggle.checked = false;
        }
    }
}
applyTheme();

toggle.addEventListener("change", function(){
    if(toggle.checked){
        body.classList.remove("light");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.add("light");
        localStorage.setItem("theme", "light");
    }
});


window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){
    if(!localStorage.getItem("theme")){
        applyTheme();
    }
});



//Edit function
let editIndex = null;
let currentEditIndex = null;
function edit(editIndex){
    currentEditIndex = editIndex;

    document.querySelector("#EditModal").classList.remove("hidden");
    // document.querySelector("#modalcontentHeading").textContent = "Edit This Note";    
        
    let note = notes[editIndex];
    
    document.querySelector(".modaltitleEdit").value = note.heading;
    document.querySelector(".modalImgEdit").value = note.img;
    document.querySelector(".modalDesEdit").value = note.description;
    document.querySelector(".modalDateEdit").value = note.datetime;

    let radios = document.querySelectorAll(".EditRadio");
    radios.forEach(radio => {
        radio.checked = (radio.value === note.category);
    });
}

let editForm = document.querySelector("#editForm");

editForm.addEventListener("submit", function(e){
    e.preventDefault();

    if(currentEditIndex !== null){
        let updatedNote = {
            id: notes[currentEditIndex].id,
            heading: editForm.title.value,
            img: editForm.img.value,
            description: editForm.description.value,
            datetime: editForm.datetime.value,
            category: editForm.category.value
        };

        // update in array
        notes[currentEditIndex] = updatedNote;
        saveToLocal();
        showCard(notes);

        editForm.reset();
        document.querySelector(".Editone").classList.add("hidden");

        currentEditIndex = null;
        }
    });

//To show cards
function showCard(arr){
    let container = document.querySelector("#cardContainer");
    container.innerHTML = "";

    arr.forEach(function(notes){
        let card = document.createElement("div");
        card.classList.add("card");
        card.dataset.id = notes.id;

        let heading = document.createElement("h2");
        heading.classList.add("heading");
        heading.textContent = notes.heading;

        let editBtn = document.createElement("button");
        editBtn.classList.add("editCard");
        editBtn.textContent = "Edit";

        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("deleteCard");
        deleteBtn.textContent = "Delete";

        // appending everything
        card.appendChild(heading);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);

        container.appendChild(card);
        });
}
saveToLocal();
showCard(notes)



//To search among cards
let search = document.querySelector(".search");
search.addEventListener("input", function(){
    let filteredNote = notes.filter((notes)=>{
         return notes.heading.toLowerCase().startsWith(search.value.toLowerCase());
    })


    showCard(filteredNote);
})


//To open the form
let newNoteBtn = document.querySelector("#newNote");
newNoteBtn.addEventListener("click", function(){
    document.querySelector("#noteModal").classList.remove("hidden");
})


//To close the form
let cancelBtn = document.querySelector("#cancelBtn");
cancelBtn.addEventListener("click", function(){
    const titleInput = document.querySelector('input[name="title"]');
    const imgInput = document.querySelector('input[name="img"]');
    const descriptionTextarea = document.querySelector('textarea[name="description"]');
    const datetimeInput = document.querySelector('input[name="datetime"]');
    const categoryRadios = document.querySelectorAll('input[name="category"]');

    titleInput.value = "";
    imgInput.value = "";
    descriptionTextarea.value = "";
    datetimeInput.value = "";
    categoryRadios.forEach(radio => radio.checked = false);
    document.querySelector("#noteModal").classList.add("hidden");
})



//To add card from the form
let noteForm = document.querySelector("#noteForm");
noteForm.addEventListener("submit", function(dets){
    dets.preventDefault();

    let newNote = {
        id: generateId(),
        heading: noteForm.title.value,
        img: noteForm.img.value,
        description: noteForm.description.value,
        datetime: noteForm.datetime.value,
        category: noteForm.category.value
    }


    notes.push(newNote);
    saveToLocal();
    showCard(notes)

    noteForm.reset();

    document.querySelector("#noteModal").classList.add("hidden");

})


//To delete without opening, opening and edit of cards
let container = document.querySelector("#cardContainer");
container.addEventListener("click", function(dets){

    //for deletion
    if(dets.target.classList.contains("deleteCard")){
        let card = dets.target.closest(".card");
        let id = card.dataset.id;
        // let headingText = card.querySelector(".heading").textContent;
        
        notes = notes.filter(note => note.id !== id);
        saveToLocal();
        showCard(notes);
    }

    //for opening
    if(dets.target.classList.contains("card") || dets.target.classList.contains("heading")){
        let viewModal = document.querySelector("#viewModal").classList.remove("hidden")
        let card = dets.target.closest(".card");
        let id = card.dataset.id;
        // let headingText = card.querySelector(".heading").textContent;

    
        function createModal(data){
            let viewModal = document.querySelector("#viewModal")
            viewModal.innerHTML = "";

            let modalContent = document.createElement("div");
            modalContent.classList.add("modal-content", "view-content");

            /* Title */
            let title = document.createElement("h2");
            title.id = "viewTitle";
            title.dataset.id = data.id;
            title.textContent = data.heading;

            /* Category */
            let category = document.createElement("p");
            category.classList.add("view-category");
            category.id = "viewCategory";
            category.textContent = "Category: "+ data.category;

            /* DateTime */
            let dateTime = document.createElement("p");
            dateTime.classList.add("view-datetime");
            dateTime.id = "viewDateTime";
            dateTime.textContent = data.datetime;

            /* URL wrapper */
            let urlWrapper = document.createElement("p");
            urlWrapper.classList.add("view-url");
            urlWrapper.id = "viewurl";

            /* Anchor tag */
            let link = document.createElement("a");
            link.href = data.img;
            link.target = "_blank";
            link.textContent = data.img;

            /* append link inside p */
            urlWrapper.appendChild(link);

            /* Description */
            let description = document.createElement("p");
            description.classList.add("view-description");
            description.id = "viewDescription";
            description.textContent = data.description;

            /* Actions container */
            let actions = document.createElement("div");
            actions.classList.add("modal-actions");

            /* Buttons */
            let closeBtn = document.createElement("button");
            closeBtn.id = "closeView";
            closeBtn.classList.add("closeBtn");
            closeBtn.textContent = "Close";

            let editBtn = document.createElement("button");
            editBtn.id = "editNote";
            editBtn.classList.add("editBtnOpen")
            editBtn.textContent = "Edit";

            let deleteBtn = document.createElement("button");
            deleteBtn.id = "deleteNote";
            deleteBtn.classList.add("deleteNoteOpen")
            deleteBtn.textContent = "Delete";

            /* Append buttons */
            actions.append(closeBtn, editBtn, deleteBtn);

            /* Append everything */
            modalContent.append(title, category, dateTime, urlWrapper, description, actions);

            viewModal.appendChild(modalContent);
        }

        notes.forEach((note)=>{
            if(note.id === id){
                createModal(note);
            }
        })
    }

    console.log(dets.target);

    //for edit
    if(dets.target.classList.contains("editCard")){
        let card = dets.target.closest(".card");
        let id = card.dataset.id;
        // let headingText = card.querySelector(".heading").textContent;
        editIndex = notes.findIndex(note => note.id === id);
        edit(editIndex)
    }

})


//to Close, Edit and Delete the view panel
let viewModal = document.querySelector("#viewModal")
viewModal.addEventListener("click", function(dets){

    //To close
    if(dets.target.classList.contains("closeBtn")){
        viewModal.classList.add("hidden")
    }

    //TO Edit
    if(dets.target.classList.contains("editBtnOpen")){
        // let headingText = document.querySelector("#viewTitle").textContent;
        let id = document.querySelector("#viewTitle").dataset.id;

        editIndex = notes.findIndex(note => note.id === id);
        edit(editIndex);

        viewModal.classList.add("hidden");
    }

    //To delete
    if(dets.target.classList.contains("deleteNoteOpen")){
        // let headingText = document.querySelector("#viewTitle").textContent;
        let id = document.querySelector("#viewTitle").dataset.id;

        notes = notes.filter(note => note.id !== id);
        saveToLocal();
        showCard(notes);
        viewModal.classList.add("hidden")

    }

})


//to cancel the edit form
let cancelEditBtn = document.querySelector("#cancelBtnEdit");
    cancelEditBtn.addEventListener("click", function(){
    document.querySelector("#EditModal").classList.add("hidden");
});






// saare cards show krwana                      Done
// filter krna cards ko hr baar input pr        Done
//create new card krna                          Done
//card delete krna                              Done
//card ko open krna                             Done
//card ko edit krna                             Done     
//local storage me card save krna               Done
// theme save krna local storage me             Done



