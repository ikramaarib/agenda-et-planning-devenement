// Sélection des éléments du DOM
const calendar = document.getElementById("calendar"); // Conteneur du calendrier
const form = document.getElementById("formEvent"); // Formulaire d'ajout/modification
const details = document.getElementById("detailsContent"); // Section des détails
const monthYearLabel = document.getElementById("monthYear"); // Affichage mois/année
const prevBtn = document.getElementById("prevMonth"); // Bouton mois précédent
const nextBtn = document.getElementById("nextMonth"); // Bouton mois suivant
const searchInput = document.getElementById("searchInput"); // Champ de recherche
const searchBtn = document.getElementById("searchBtn"); // Bouton recherche
const resetSearch = document.getElementById("resetSearch"); // Bouton réinitialisation
const prevYearBtn = document.getElementById("prevYear"); // Bouton année précédente
const nextYearBtn = document.getElementById("nextYear"); // Bouton année suivante

// Variables globales
let events = []; // Tableau pour stocker les événements
let currentDate = new Date(); // Date actuelle pour la navigation

// Fonction pour charger les événements depuis localStorage
function loadEvents() {
    const savedEvents = localStorage.getItem('calendarEvents');
    if (savedEvents) {
        events = JSON.parse(savedEvents); // Convertit la chaîne JSON en objet
    }
}

// Fonction pour sauvegarder les événements dans localStorage
function saveEvents() {
    localStorage.setItem('calendarEvents', JSON.stringify(events)); // Convertit en JSON
}

// Chargement initial des événements
loadEvents();

// Quand le DOM est complètement chargé
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM fully loaded and parsed");
    
    // Vérification du support des notifications
    if (!("Notification" in window)) {
        console.log("Ce navigateur ne supporte pas les notifications");
        return;
    }
    
    const notifInfo = document.getElementById("notification-info");
    
    // Gestion des permissions pour les notifications
    if (Notification.permission === "default") {
        notifInfo.style.display = "block"; // Affiche la demande si pas encore fait
    } else if (Notification.permission === "denied") {
        console.log("L'utilisateur a refusé les notifications");
        notifInfo.style.display = "none";
    } else {
        console.log("Notifications déjà autorisées");
        notifInfo.style.display = "none";
    }
});

// Fonction principale pour générer le calendrier
function generateCalendar(date = new Date()) {
    calendar.innerHTML = ""; // Vide le calendrier
    
    // Extraction des informations de date
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1); // Premier jour du mois
    const lastDay = new Date(year, month + 1, 0); // Dernier jour du mois
    const monthName = firstDay.toLocaleString("fr-FR", { month: "long" });

    // Mise à jour de l'affichage mois/année
    monthYearLabel.textContent = `${monthName} ${year}`;

    const startDay = firstDay.getDay(); // Jour de la semaine du 1er jour
    const daysOfWeek = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

    // Création des en-têtes des jours
    daysOfWeek.forEach(d => {
        const cell = document.createElement("div");
        cell.textContent = d;
        cell.style.fontWeight = "bold";
        calendar.appendChild(cell);
    });

    // Ajout des cellules vides pour les jours précédents
    for (let i = 0; i < (startDay === 0 ? 6 : startDay - 1); i++) {
        const empty = document.createElement("div");
        empty.className = "empty";
        calendar.appendChild(empty);
    }

    // Création des jours du mois
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const cell = document.createElement("div");
        cell.className = "day";
        cell.dataset.day = day; // Stocke les données dans des attributs
        cell.dataset.month = month;
        cell.dataset.year = year;
        cell.innerHTML = `<strong>${day}</strong>`;

        // Mise en évidence du jour actuel
        const today = new Date();
        if (year === today.getFullYear() && month === today.getMonth() && day === today.getDate()) {
            cell.classList.add('highlighted-day');
        }

        // Gestion du clic pour agrandir
        cell.onclick = function() {
            document.querySelectorAll('.day').forEach(d => {
                d.classList.remove('enlarged');
            });
            this.classList.add('enlarged');
        };

        // Formatage de la date pour la recherche
        const formattedDate = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
        const dayEvents = events.filter(e => e.date === formattedDate);

        // Ajout des événements à la cellule
        dayEvents.forEach(e => {
            const evt = document.createElement("div");
            evt.className = `event ${e.type || ''}`;
            evt.textContent = e.titre;
            evt.onclick = (event) => {
                event.stopPropagation(); // Empêche la propagation du clic
                showEventDetails(e); // Affiche les détails
            };
            cell.appendChild(evt);
        });

        calendar.appendChild(cell);
    }
}

// Affichage des détails d'un événement
function showEventDetails(event) {
    details.innerHTML = `
        <p><strong>${event.titre}</strong></p>
        <p>Date : ${event.date}</p>
        <p>Heure : ${event.heure}</p>
        <p>${event.description || ''}</p>
        <button class="edit" onclick="editEvent(${event.id})">Modifier</button>
        <button class="delete" onclick="deleteEvent(${event.id})">Supprimer</button>
    `;
}

// Fonction de recherche
function searchEvents() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (!searchTerm) {
        generateCalendar(currentDate); // Si vide, réaffiche tout
        return;
    }

    // Filtrage des événements
    const filteredEvents = events.filter(event =>
        event.titre.toLowerCase().includes(searchTerm) ||
        event.date.includes(searchTerm)
    );

    // Affichage des résultats
    calendar.innerHTML = "";
    if (filteredEvents.length === 0) {
        calendar.innerHTML = "<p>Aucun événement trouvé</p>";
        return;
    }

    // Création des éléments de résultat
    filteredEvents.forEach(event => {
        const eventElement = document.createElement("div");
        eventElement.className = "search-result";
        eventElement.innerHTML = `
            <h3>${event.titre}</h3>
            <p>Date: ${event.date} à ${event.heure}</p>
            <p>${event.description}</p>
            <button onclick="editEvent(${event.id})">Modifier</button>
        `;
        calendar.appendChild(eventElement);
    });
}

// Gestion de la soumission du formulaire
form.onsubmit = function (e) {
    e.preventDefault(); // Empêche le rechargement

    // Récupération des valeurs
    const id = document.getElementById("eventId").value;
    const titre = document.getElementById("eventTitle").value.trim();
    const date = document.getElementById("eventDate").value;
    const heure = document.getElementById("eventTime").value;
    const description = document.getElementById("eventDescription").value.trim();
    const type = document.getElementById("eventType").value;

    // Validations
    if (!titre) {
        alert("Veuillez entrer un titre pour l'événement");
        return;
    }

    if (!date) {
        alert("Veuillez sélectionner une date");
        return;
    }

    if (!heure) {
        alert("Veuillez sélectionner une heure");
        return;
    }

    // Vérification si date passée
    const eventDateTime = new Date(`${date}T${heure}`);
    if (eventDateTime < new Date()) {
        if (!confirm("Vous créez un événement dans le passé. Continuer ?")) {
            return;
        }
    }

    // Modification ou création
    if (id) {
        // Modification existant
        const evt = events.find(ev => ev.id == id);
        Object.assign(evt, {
            titre,
            date,
            heure,
            description,
            type
        });
    } else {
        // Nouvel événement
        events.push({
            id: Date.now(), // ID unique
            titre,
            date,
            heure,
            description,
            type
        });
    }

    saveEvents(); // Sauvegarde
    form.reset(); // Réinitialisation
    generateCalendar(currentDate); // Regénération
    details.innerHTML = ""; // Vide les détails
};

// Édition d'un événement
function editEvent(id) {
    const evt = events.find(e => e.id === id);
    // Remplissage du formulaire
    document.getElementById("eventId").value = evt.id;
    document.getElementById("eventTitle").value = evt.titre;
    document.getElementById("eventDate").value = evt.date;
    document.getElementById("eventTime").value = evt.heure;
    document.getElementById("eventDescription").value = evt.description || '';
    document.getElementById("eventType").value = evt.type || 'work';
}

// Suppression d'un événement
function deleteEvent(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
        events = events.filter(e => e.id !== id); // Filtrage
        saveEvents();
        generateCalendar(currentDate);
        details.innerHTML = "";
    }
}

// Événements des boutons
searchBtn.onclick = searchEvents;
resetSearch.onclick = () => {
    searchInput.value = "";
    generateCalendar(currentDate);
};

prevBtn.onclick = () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    generateCalendar(currentDate);
};

nextBtn.onclick = () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    generateCalendar(currentDate);
};

prevYearBtn.onclick = () => {
    currentDate.setFullYear(currentDate.getFullYear() - 1);
    generateCalendar(currentDate);
};

nextYearBtn.onclick = () => {
    currentDate.setFullYear(currentDate.getFullYear() + 1);
    generateCalendar(currentDate);
};

// Initialisation
generateCalendar(currentDate);

// Vérification des événements à venir pour notifications
function checkUpcomingEvents() {
    const now = new Date();
    events.forEach(event => {
        const eventDateTime = new Date(`${event.date}T${event.heure}`);
        const timeDiff = eventDateTime - now;

        // Notification 30 minutes avant dans les 24h
        if (timeDiff > 0 && timeDiff <= 24 * 60 * 60 * 1000) {
            const notificationTime = new Date(eventDateTime - 30 * 60 * 1000);
            if (now >= notificationTime) {
                showNotification(event);
            }
        }
    });
}

// Affichage d'une notification
function showNotification(event) {
    if (Notification.permission === "granted") {
        const notification = new Notification("Rappel d'événement", {
            body: `Événement: ${event.titre} à ${event.heure}`,
            icon: "/assets/logo.png"
        });

        notification.onclick = function() {
            window.focus();
            showEventDetails(event);
        };
    }
}

// Demande de permission pour les notifications
function requestNotificationPermission() {
    const infoDiv = document.getElementById("notification-info");
    
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            console.log("Permission accordée");
            infoDiv.style.display = "none";
            alert("Merci d'avoir autorisé les notifications !");
        } else {
            console.log("Permission refusée");
            infoDiv.style.display = "none";
        }
    });
}