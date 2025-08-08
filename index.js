import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js"
import { 
    getDatabase, 
    ref, 
    push, 
    onValue,
    remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js"

const firebaseConfig = {
    databaseURL: "https://leads-tracker-app-2fd02-default-rtdb.firebaseio.com/"
}

const app = initializeApp(firebaseConfig);
const database = getDatabase(app)
const referenceInDb = ref(database, "leads")

const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const deleteBtn = document.getElementById("delete-btn")
const ulEl = document.getElementById("ul-el")

function render(list) {
    let listItems = ""
    for (let i = 0; i < list.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${list[i]}'>
                    ${list[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}

onValue(referenceInDb, function(snapshot) {
    if (snapshot.exists()) {
        const snapshotValues = snapshot.val()
        const leads = Object.values(snapshotValues)
        render(leads)
    }
})

inputBtn.addEventListener("click", function() {
    push(referenceInDb, inputEl.value)
    inputEl.value = ""
})

deleteBtn.addEventListener("dblclick", function () {
    remove(referenceInDb)
    ulEl.innerHTML = ""
})
