let currentEditId = null;

function getTickets() {

    const data = localStorage.getItem("tickets");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}

function saveTickets(tickets) {

    const data = JSON.stringify(tickets);

    localStorage.setItem("tickets", data);
}

function displayTickets() {

    // 1. Récupérer le tbody
    const tbody = document.getElementById("ticketTableBody");

    // 2. Vider le tableau
    tbody.innerHTML = "";

    // 3. Récupérer les tickets
    const tickets = getTickets();

    // 4. Vérifier si aucun ticket n'existe
    if (tickets.length === 0) {

        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="6">Aucun ticket pour le moment.</td>
            </tr>
        `;

        return;
    }

    // 5. Parcourir les tickets
    tickets.forEach(ticket => {

        const ligne = `
    <tr>
        <td>${ticket.id.slice(0, 8)}</td>
        <td>${escapeHTML(ticket.title)}</td>
        <td>${escapeHTML(ticket.category)}</td>
        <td>${escapeHTML(ticket.priority)}</td>
        <td>${escapeHTML(ticket.status)}</td>
        <td>
            <button type="button"
                class="action action-edit"
                onclick="editTicket('${ticket.id}')">
                Éditer
            </button>

            <button type="button"
                class="action action-close"
                onclick="deleteTicket('${ticket.id}')">
                Supprimer
            </button>
        </td>
    </tr>
`;

tbody.insertAdjacentHTML("beforeend", ligne);
    });
}


function readTicketForm(){
    
    const title = document.getElementById("ticketTitle").value.trim();
    const description = document.getElementById("description").value.trim();
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const status = document.getElementById("status").value;
    return {
        title,
        description,
        category,
        priority,
        status
    };
}

function createTicket() {

    // 1. Lire les données du formulaire
    const values = readTicketForm();

    // 2. Vérifier les champs obligatoires
    if (!values.title || !values.description || !values.category) {

        alert("Veuillez remplir le titre, la description et la catégorie.");

        return;
    }

    // 3. Construire le nouvel objet ticket
    const ticket = {
        id: crypto.randomUUID(),
        title: values.title,
        description: values.description,
        category: values.category,
        priority: values.priority,
        status: values.status,
        createdAt: new Date().toISOString()
    };

    // 4. Récupérer les tickets existants
    const tickets = getTickets();

    // 5. Ajouter le nouveau ticket
    tickets.push(ticket);

    // 6. Enregistrer les tickets
    saveTickets(tickets);

    // 7. Afficher un message de succès
    alert("Ticket créé avec succès !");

    // 8. Réinitialiser le formulaire
    document.getElementById("ticketForm").reset();

    // 9. Actualiser le tableau
    displayTickets();
}
document.addEventListener("DOMContentLoaded", function () {
    // Afficher les tickets au chargement de la page
    displayTickets();

    // Récupérer le bouton de soumission
    const submitBtn = document.getElementById("submitBtn");

    // Ajouter un écouteur d'événement
    submitBtn.addEventListener("click", function (event) {
        // Empêcher le rechargement de la page
        event.preventDefault();
        // Créer le ticket
         createOrUpdateTicket();
    });
});

function editTicket(id) {
    // 1. Chercher le ticket correspondant à l'identifiant
    const tickets = getTickets();
    const ticket = tickets.find(t => t.id === id);
    // 2. Vérifier si le ticket existe
    if (!ticket) {
        alert("Ticket introuvable !");
        return;
    }
    // 3. Remplir les champs du formulaire
    document.getElementById("ticketTitle").value = ticket.title;
    document.getElementById("description").value = ticket.description;
    document.getElementById("category").value = ticket.category;
    document.getElementById("priority").value = ticket.priority;
    document.getElementById("status").value = ticket.status;
    // 4. Modifier le texte du bouton
    document.getElementById("submitBtn").textContent = "Mettre à jour";
    // 5. Mémoriser l'identifiant du ticket
    currentEditId = id;
     // 6. Faire défiler la page jusqu'au formulaire
    document.querySelector("form").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function resetTicketForm() {
    // Vider les champs du formulaire
    document.getElementById("ticketForm").reset();

    // Remettre le bouton dans son état initial
    document.getElementById("submitBtn").textContent = "Créer le ticket";

    // Quitter le mode modification
    currentEditId = null;
}

function createOrUpdateTicket() {

    // 1. Lire les données du formulaire
    const values = readTicketForm();

    // 2. Vérifier les champs obligatoires
    if (!values.title || !values.description || !values.category) {
        alert("Veuillez remplir le titre, la description et la catégorie.");
        return;
    }

    // 3. Récupérer les tickets existants
    const tickets = getTickets();

    // CAS 1 : création d'un nouveau ticket
    if (currentEditId === null) {

        const newTicket = {
            id: crypto.randomUUID(),
            title: values.title,
            description: values.description,
            category: values.category,
            priority: values.priority,
            status: values.status,
            createdAt: new Date().toISOString()
        };

        tickets.push(newTicket);

        alert("Ticket créé avec succès !");

    }

    // CAS 2 : modification d'un ticket existant
    else {

        // Chercher l'indice du ticket à modifier
        const index = tickets.findIndex(t => t.id === currentEditId);

        // Vérifier si le ticket existe toujours
        if (index === -1) {
            alert("Ticket introuvable !");
            resetTicketForm();
            return;
        }

        // Mettre à jour les cinq propriétés
        Object.assign(tickets[index], values);

        alert("Ticket mis à jour avec succès !");
    }

    // 4. Enregistrer les modifications
    saveTickets(tickets);

    // 5. Réinitialiser le formulaire
    resetTicketForm();

    // 6. Actualiser le tableau
    displayTickets();
}


function deleteTicket(id) {

    // 1. Demander une confirmation
    const confirmation = confirm(
        "Voulez-vous vraiment supprimer ce ticket ?"
    );

    if (!confirmation) {
        return;
    }

    // 2. Récupérer les tickets
    let tickets = getTickets();

    // 3. Garder uniquement les tickets dont l'ID est différent
    tickets = tickets.filter(t => t.id !== id);

    // 4. Enregistrer le nouveau tableau
    saveTickets(tickets);

    // 5. Vérifier si le ticket supprimé était en cours d'édition
    if (currentEditId === id) {
        resetTicketForm();
    }

    // 6. Afficher un message
    alert("Ticket supprimé");

    // 7. Actualiser le tableau
    displayTickets();
}

function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, function (character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}