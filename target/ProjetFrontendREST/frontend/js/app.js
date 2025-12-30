const API_URL = "http://localhost:8083/ProjetFrontendREST/api/persons";

async function loadPersons() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const persons = await response.json();
        displayPersons(persons);
    } catch (error) {
        console.error("Erreur:", error);
        document.getElementById("personTable").innerHTML = 
            '<tr><td colspan="4" class="text-danger">Erreur de connexion au serveur</td></tr>';
    }
}

function displayPersons(persons) {
    const table = document.getElementById("personTable");
    table.innerHTML = "";
    
    persons.forEach(person => {
        table.innerHTML += `
            <tr>
                <td>${person.id}</td>
                <td>${person.name}</td>
                <td>${person.age}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editPerson(${person.id})">Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="deletePerson(${person.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });
}

async function savePerson(event) {
    event.preventDefault();
    
    const id = document.getElementById("personId").value;
    const name = document.getElementById("name").value.trim();
    const age = parseInt(document.getElementById("age").value);
    
    if (!name || isNaN(age) || age <= 0) {
        alert("Veuillez entrer un nom valide et un âge > 0");
        return;
    }
    
    const person = { 
        name: name, 
        age: age 
    };
    
    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: { 
                "Content-Type": "application/json"
            },
            body: JSON.stringify(person)
        });
        
        if (!response.ok) throw new Error(`Erreur ${response.status}`);
        
        clearForm();
        loadPersons();
        alert(id ? "Personne modifiée" : "Personne ajoutée");
        
    } catch (error) {
        console.error("Erreur:", error);
        alert("Erreur lors de l'enregistrement");
    }
}

async function deletePerson(id) {
    if (!confirm("Supprimer cette personne ?")) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, { 
            method: "DELETE" 
        });
        
        if (!response.ok) throw new Error(`Erreur ${response.status}`);
        
        loadPersons();
        alert("Personne supprimée");
        
    } catch (error) {
        console.error("Erreur:", error);
        alert("Erreur lors de la suppression");
    }
}

async function editPerson(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error("Personne non trouvée");
        
        const person = await response.json();
        document.getElementById("personId").value = person.id;
        document.getElementById("name").value = person.name;
        document.getElementById("age").value = person.age;
        
    } catch (error) {
        console.error("Erreur:", error);
        alert("Erreur lors du chargement");
    }
}

async function searchPerson() {
    const name = document.getElementById("searchInput").value.trim();
    
    if (!name) {
        loadPersons();
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/search?name=${encodeURIComponent(name)}`);
        if (!response.ok) throw new Error("Erreur recherche");
        
        const persons = await response.json();
        displayPersons(persons);
        
    } catch (error) {
        console.error("Erreur:", error);
        alert("Erreur lors de la recherche");
    }
}

function clearForm() {
    document.getElementById("personId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
}

function init() {
    document.getElementById("personForm").addEventListener("submit", savePerson);
    
    document.getElementById("searchInput").addEventListener("keyup", function(event) {
        if (event.key === "Enter") searchPerson();
    });
    
    loadPersons();
}

document.addEventListener("DOMContentLoaded", init);