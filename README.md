<<<<<<< HEAD
# equipeThe-Organization-Trio-Agenda-et-Planning-d-v-nements
Application JavaScript en équipe
=======
# Calendrier d'Événements
DES Screen shots de resultat:
  c:\Users\HP\Downloads\calendrier.png
  c:\Users\HP\Downloads\calendrier 2.png

Notre calendrier d'événements est une application qui permet de planifier et d'organiser des événements, des rendez-vous et des activités à venir. Voici quelques fonctionnalités courantes d'un calendrier d'événements :

1. Création d'événements : Vous pouvez créer des événements avec des détails tels que la date, l'heure, le lieu et la description.
2. Gestion des événements : Vous pouvez modifier, supprimer ou annuler des événements existants.
3. Rappels : Vous pouvez définir des rappels pour vous avertir avant un événement.
4. Partage : Vous pouvez partager votre calendrier avec d'autres personnes, ce qui peut être utile pour planifier des événements avec des collègues, des amis ou de la famille.
5. Synchronisation : Certains calendriers d'événements peuvent se synchroniser avec d'autres appareils ou applications, ce qui permet d'accéder à vos événements depuis différents endroits.
6. Vue personnalisée : Vous pouvez souvent choisir la vue que vous préférez pour votre calendrier, par exemple, une vue mensuelle, hebdomadaire ou quotidienne.
  
  Ce qui important ici a retenir c'est que l'objectif principale de notre projet est 
      L'objectif principal est de centraliser.
      En plus organiser et gérer des événements ou tâches dans un calendrier interactif.
      En fin offrant aux utilisateurs une vue claire et personnalisable de leurs activités (professionnelles, personnelles ou partagées).


## 📝 Informations du Projet
- **Matière** : PROGRAMMATION WEB 
- **Enseignant** : PROF ABDELMOULA ABOUHILAL  
- **Groupe** : equipe The organization trio 
- **Étudiants** :
  - JADJIGUA BOUALI
  - IKRAM AARIB
  - AMINA BOULAGHMAN
  ##  Fonctionnalités Principales
- ✅ Ajout/modification/suppression d'événements
- ✅ Catégorisation (Travail/Personnel/Important)
- ✅ Rappels par notifications
- ✅ Recherche intelligente
- ✅ Stockage local des données

## Comment utiliser l'application ?

1. **Voir le calendrier** :
   - Les jours avec événements sont marqués par des pastilles colorées
   - Cliquez sur un jour pour voir ses événements

2. **Ajouter un événement** :
   - Remplissez le formulaire à droite
   - Choisissez un type (Travail, Personnel, Important)
   - Cliquez sur "Enregistrer"

3. **Rechercher un événement** :
   - Tapez dans la barre de recherche en haut
   - Cliquez sur "Afficher tout" pour tout réafficher
## Notifications

✅ Vous recevrez un rappel 30 minutes avant chaque événement

Première utilisation :
1. L'application demandera l'autorisation d'envoyer des notifications
2. Cliquez sur "Autoriser"

## Installation
Méthode simple :
1. Téléchargez tous les fichiers
2. Ouvrez `index.html` dans votre navigateur

Méthode recommandée (pour tout faire fonctionner) :
1. Installez [Visual Studio Code](https://code.visualstudio.com/)
2. Ajoutez l'extension "Live Server"
3. Ouvrez le dossier du projet dans VSCode
4. Cliquez sur "Go Live" en bas à droite

**Méthode avancée** :  
```bash
git clone https://github.com/aminaboulaghman/equipeThe-Organization-Trio-Agenda-et-Planning-d-v-nements.git
cd calendrier
# Ouvrir avec Live Server (VSCode)

## Besoin d'aide ?
Problèmes courants :
- Les notifications ne s'affichent pas ? Essayez avec Chrome ou Firefox
- Les données disparaissent ? Vérifiez que vous n'effacez pas l'historique du navigateur

Division des taches entre les membres d'equipe :

premiere partie : Amina boulaghman : Structure de Base 

        HTML (1/3)
•	En-tête (<header>) avec logo, titre et barre de recherche
•	Structure du calendrier (<section id="calendar">)
•	Navigation entre mois (<div class="month-navigation">)

        CSS (1/3)
•	Styles globaux (body, header, main)
•	Grille du calendrier (#calendar, .day, .empty)

       JavaScript (1/3)
•	Génération du calendrier (generateCalendar())
•	Gestion des clics sur les jours
•	Mise en évidence du jour actuel

Deuxieme partie : Ikram aarib : Gestion des Événements & Formulaire
      
      HTML (2/3)
•	Formulaire d’ajout/modification (<form id="formEvent">)
•	Section détails (<section id="event-details">)
•	Boutons CRUD (Modifier/Supprimer)

      CSS (2/3)
•	Style du formulaire (#event-form, form input, form button)
•	Apparence des événements (.event, .work, .personal, .important)
•	Détails de l’événement (#event-details)

     JavaScript (2/3)
•	Gestion du formulaire (form.onsubmit)
•	Sauvegarde/chargement (loadEvents(), saveEvents())


Troisiemme partie : JADJIGUA BOUALI : Recherche & Notifications de calendrier :
 
      HTML (3/3)
•	Barre de recherche (<div class="search-container">)
•	Résultats de recherche (<div class="search-result">)
•	Notification (<div id="notification-info">)

      CSS (3/3)
•	Style de la recherche (.search-container, .search-result)
•	Effets interactifs (hover, transition)
•	Notifications (#notification-info)
- Mise en forme des jours (.highlighted-day, .weekend)

      JavaScript (3/3)
•	Recherche (searchEvents())
•	Réinitialisation (resetSearch.onclick)
•	Notifications (requestNotificationPermission(), checkUpcomingEvents())
- Modification/suppression (editEvent(), deleteEvent())

Pour mon partie aussi je prend la partie de cree fichier  READEAM.md qui porte tous les informations generales de notre projet calendrier agenda.
Son rôle principal est de fournir une documentation claire, concise et accessible pour tout utilisateur ou collaborateur qui découvre le projet.

 Contact : j.bouali1351@uca.ac.ma (0681026988)
          i.aarib5301@uca.ac.ma (0720596534)
          a.boulaghman5616@uca.ac.ma (0653605322)
>>>>>>> 8384e5d (projet_JAVASCRIPT)
