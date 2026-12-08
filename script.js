    let donneesCompletJeu; // Cette variable va contenir toutes les données du jeu, telles que les paramètres, les joueurs, les résultats des tours, et les résultats finaux.
    let indiceDuTourEnCours = 0; // Cette variable garde la trace du tour actuel en cours, commence à 0 pour le premier tour.
    let scoresTotalDesJoueurs = [0, 0]; // Les scores des deux joueurs, initialement à zéro.
    let bonusJoueurs = [0, 0]; // Les bonus des joueurs, initialement à zéro.
    let styleDes = "Dés_clair"; // Dossier d'images utilisé pour les dés (clair, sombre, ou god-mod via le code secret).
    const sequenceCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a', 'Enter']; // Le code secret (Konami code) qui débloque les dés « god-mod ».
    let entreesUtilisateurActuelles = []; // Une liste qui conserve les touches que le joueur a appuyées pour vérifier la séquence entrée.

    // Noms lisibles des challenges enregistrés par le jeu.
    const nomsChallenges = {
        nombre1: "Nombre de 1", nombre2: "Nombre de 2", nombre3: "Nombre de 3",
        nombre4: "Nombre de 4", nombre5: "Nombre de 5", nombre6: "Nombre de 6",
        brelan: "Brelan", carre: "Carré", full: "Full", petite: "Petite suite",
        grande: "Grande suite", yams: "Yam's", chance: "Chance"
    };

    document.addEventListener("keydown", gererSaisieUtilisateur); // Écoute l'événement de pression d'une touche, pour appeler la fonction gererSaisieUtilisateur.

    // Échappe le texte venant du fichier (pseudos, etc.) avant de l'insérer dans la page.
    function echapperHTML(texte) {
        return String(texte)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }

    function nomChallenge(code) {
        return echapperHTML(nomsChallenges[code] || code);
    }

    function verifierCodeSecret(touche) {
        entreesUtilisateurActuelles.push(touche);
        entreesUtilisateurActuelles = entreesUtilisateurActuelles.slice(-sequenceCode.length);
        if (entreesUtilisateurActuelles.join(",") === sequenceCode.join(",")) {
            entreesUtilisateurActuelles = [];
            styleDes = "Dés_god-mod";
            const choix = document.getElementById("choixDes");
            if (choix) { choix.value = "Dés_god-mod"; choix.querySelector('option[value="Dés_god-mod"]').hidden = false; }
            alert("🎲 Mode god-mod débloqué !");
            if (document.getElementById("vueTour") && document.getElementById("vueTour").style.display === "flex") { afficherTourActuel(); }
        }
    }

    function changerStyleDes(valeur) {
        styleDes = valeur;
        if (donneesCompletJeu && document.getElementById("vueTour").style.display === "flex") { afficherTourActuel(); }
    }

    function gererSaisieUtilisateur(event) {
        verifierCodeSecret(event.key);

        // La navigation au clavier ne sert que sur la vue tour par tour, une fois une partie chargée.
        const vueTour = document.getElementById("vueTour");
        if (!donneesCompletJeu || !vueTour || vueTour.style.display !== "flex") { return; }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            afficherTourSuivant();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            afficherTourPrecedent();
        }
    }

    // Vérifie que le fichier a bien le format produit par le jeu (voir bdd_yams/exemple.json).
    function verifierFormat(d) {
        if (!d || typeof d !== "object") { return "le fichier ne contient pas un objet JSON."; }
        if (!d.parameters) { return "il manque la partie « parameters »."; }
        if (!Array.isArray(d.players) || d.players.length !== 2) { return "il faut exactement 2 joueurs dans « players »."; }
        if (!Array.isArray(d.rounds) || d.rounds.length !== 13) { return "il faut 13 tours dans « rounds »."; }
        if (!Array.isArray(d.final_result) || d.final_result.length !== 2) { return "il manque les résultats finaux (« final_result »)."; }
        for (const tour of d.rounds) {
            for (const joueur of d.players) {
                const res = (tour.results || []).find(r => r.id_player === joueur.id);
                if (!res || !Array.isArray(res.dice) || res.dice.length !== 5) {
                    return `le tour ${tour.id} est incomplet pour le joueur ${joueur.id}.`;
                }
            }
        }
        return null;
    }

    // Affiche une partie à partir d'un objet JSON déjà lu.
    function afficherPartie(donnees) {
        const erreur = verifierFormat(donnees);
        if (erreur) {
            alert("Ce fichier n'est pas une partie de Yam's valide : " + erreur);
            return;
        }
        reinitialiserJeu(false);
        donneesCompletJeu = donnees;
        document.getElementById('btnvueglobale').classList.remove("invisible");
        document.getElementById('btnvuetour').classList.remove("invisible");
        afficherVueDensembleDuJeu();
    }

    function chargerExemple() {
        // L'exemple est fourni en .js (et pas lu en .json) pour fonctionner aussi en ouvrant le site directement depuis le disque.
        afficherPartie(JSON.parse(JSON.stringify(EXEMPLE_PARTIE)));
    }

    function chargerDonneesJeu() {
        // Lit le fichier JSON choisi par l'utilisateur, directement dans le navigateur (aucun serveur nécessaire).
        const champ = document.getElementById("fichierJSON");
        const fichier = champ.files && champ.files[0];
        if (!fichier) {
            alert("Choisissez d'abord le fichier .json généré à la fin de votre partie.");
            return;
        }

        const lecteur = new FileReader();
        lecteur.onload = () => {
            let donnees;
            try {
                donnees = JSON.parse(lecteur.result);
            } catch (e) {
                alert("Impossible de lire ce fichier : ce n'est pas du JSON valide.");
                return;
            }
            afficherPartie(donnees);
        };
        lecteur.onerror = () => alert("Impossible de lire ce fichier.");
        lecteur.readAsText(fichier);
    }

    function afficherVueDensembleDuJeu() {
            // Affiche la vue globale du jeu (résumé) et cache la vue par tour.
            document.getElementById("vueGlobale").style.display = "flex";
            document.getElementById("vueTour").style.display = "none";
        
            const globalSummary = document.getElementById("resumeGlobal");
            const gameParameters = donneesCompletJeu.parameters;
        
            let tableauHTML = `
                <h3>Résumé de la partie</h3>
                <p><strong>Code de Jeu:</strong> ${echapperHTML(gameParameters.code)}</p>
                <p><strong>Date:</strong> ${echapperHTML(gameParameters.date)}</p>
                <table>
                    <thead>
                        <tr>
                            <th>Tour</th>
                            <th>Joueur 1 (${echapperHTML(donneesCompletJeu.players[0].pseudo)})</th>
                            <th>Score</th>
                            <th>Joueur 2 (${echapperHTML(donneesCompletJeu.players[1].pseudo)})</th>
                            <th>Score</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
        
            // Pour chaque tour du jeu, ajoute une ligne au tableau avec les résultats des joueurs.
            donneesCompletJeu.rounds.forEach((round, index) => {
                const joueur1Result = round.results.find(result => result.id_player === donneesCompletJeu.players[0].id);
                const joueur2Result = round.results.find(result => result.id_player === donneesCompletJeu.players[1].id);
        
                tableauHTML += `
                    <tr>
                        <td>${index + 1}</td>
                        <td><span class="challenge-tour">${nomChallenge(joueur1Result.challenge)}</span><br><span class="des-tour">${joueur1Result.dice.join(", ")}</span></td>
                        <td>${joueur1Result.score}</td>
                        <td><span class="challenge-tour">${nomChallenge(joueur2Result.challenge)}</span><br><span class="des-tour">${joueur2Result.dice.join(", ")}</span></td>
                        <td>${joueur2Result.score}</td>
                    </tr>
                `;
            });
        
            // Ajoute les résultats finaux des joueurs à la fin du tableau.
            const joueur1Final = donneesCompletJeu.final_result.find(res => res.id_player === donneesCompletJeu.players[0].id);
            const joueur2Final = donneesCompletJeu.final_result.find(res => res.id_player === donneesCompletJeu.players[1].id);
        
            tableauHTML += `
                    </tbody>
                    <tfoot>
                        <tr>
                            <td>Résultats finaux</td>
                            <td>Bonus : ${joueur1Final.bonus}</td>
                            <td>Score total : ${joueur1Final.score}</td>
                            <td>Bonus : ${joueur2Final.bonus}</td>
                            <td>Score total : ${joueur2Final.score}</td>
                        </tr>
                    </tfoot>
                </table>
            `;
        
            // Met à jour l'affichage du résumé global avec le tableau créé.
            globalSummary.innerHTML = tableauHTML;
    };
    
    function afficherVuePourChaqueTourDeJeu() {
        // Réinitialise l'index du tour à 0 pour commencer au premier tour.
        indiceDuTourEnCours = 0;
    
        // Cache la vue globale pour se concentrer uniquement sur la vue par tour.
        document.getElementById("vueGlobale").style.display = "none";
    
        // Affiche la vue par tour.
        document.getElementById("vueTour").style.display = "flex";
    
        // Appelle la fonction pour afficher le tour actuel du jeu.
        afficherTourActuel();
    }
    
    function actualiserImageResultats(joueur1Result, joueur2Result) {
        const turnDisplay = document.getElementById("tourActuel");
    
        // Affiche les images des dés pour chaque joueur, chaque dé est représenté par une image.
        // `map` est utilisé pour créer une liste d'images HTML à partir des résultats des dés de chaque joueur.
        const diceImages1 = joueur1Result.dice.map(dice => `<img src="./Images/${styleDes}/${Number(dice)}.png" height="30rem" width="30rem" alt="${dice}">`).join('');
        const diceImages2 = joueur2Result.dice.map(dice => `<img src="./Images/${styleDes}/${Number(dice)}.png" height="30rem" width="30rem" alt="${dice}">`).join('');
    
        // Met à jour l'affichage du tour actuel avec les images des dés et les scores des joueurs.
        turnDisplay.innerHTML = `
            <h3>Tour ${indiceDuTourEnCours + 1}</h3>
            <div class="players">
                <div class="player">
                    <h4>${echapperHTML(donneesCompletJeu.players[0].pseudo)} :</h4>
                    <div class="des">${diceImages1}</div>
                    <p> - Challenge : ${nomChallenge(joueur1Result.challenge)}</p>
                    <p> - Points : ${joueur1Result.score}</p>
                </div>
                <div class="player">
                    <h4>${echapperHTML(donneesCompletJeu.players[1].pseudo)} :</h4>
                    <div class="des">${diceImages2}</div>
                    <p> - Challenge : ${nomChallenge(joueur2Result.challenge)}</p>
                    <p> - Points : ${joueur2Result.score}</p>
                </div>
            </div>
        `;
    }
    

    function afficherTourPrecedent() {
        // Si on n'est pas déjà au premier tour, on revient au tour précédent.
        if (indiceDuTourEnCours > 0) {
            // Diminue l'index du tour pour afficher le tour précédent.
            indiceDuTourEnCours--;
    
            // Affiche le tour précédent.
            afficherTourActuel();
        }
    }
    

    function afficherTourActuel() {
    
        // Sélectionne tous les boutons de navigation présents sur la page.
        const navigationButtons = document.querySelectorAll('.navigation button');
        
        // Si on est déjà au premier tour, désactive le bouton de retour en arrière.
        navigationButtons[0].classList.toggle('disabled', indiceDuTourEnCours === 0);
        
        // Si on est déjà au dernier tour, désactive le bouton de navigation au tour suivant.
        navigationButtons[1].classList.toggle('disabled', indiceDuTourEnCours === donneesCompletJeu.rounds.length - 1);
        
        // Les joueurs du jeu.
        const joueur1 = donneesCompletJeu.players[0];
        const joueur2 = donneesCompletJeu.players[1];
        
        // Réinitialisation des scores à chaque tour pour éviter des accumulations erronées.
        scoresTotalDesJoueurs = [0, 0];
        
        // Calcule les scores cumulés des joueurs jusqu'au tour actuel.
        for (let i = 0; i <= indiceDuTourEnCours; i++) {
            const turn = donneesCompletJeu.rounds[i];
            const joueur1Result = turn.results.find(result => result.id_player === joueur1.id);
            const joueur2Result = turn.results.find(result => result.id_player === joueur2.id);
        
            scoresTotalDesJoueurs[0] += joueur1Result.score;
            scoresTotalDesJoueurs[1] += joueur2Result.score;
        }
        
        // Récupération des résultats du tour actuel.
        const currentTurn = donneesCompletJeu.rounds[indiceDuTourEnCours];
        const joueur1Result = currentTurn.results.find(result => result.id_player === joueur1.id);
        const joueur2Result = currentTurn.results.find(result => result.id_player === joueur2.id);
        
        // Actualisation des images des dés pour chaque joueur.
        actualiserImageResultats(joueur1Result, joueur2Result);
        
        // Affichage des scores actuels dans l'interface utilisateur.
        document.getElementById("scoreJoueur1").innerHTML = `${echapperHTML(joueur1.pseudo)} : ${scoresTotalDesJoueurs[0]}`;
        document.getElementById("scoreJoueur2").innerHTML = `${echapperHTML(joueur2.pseudo)} : ${scoresTotalDesJoueurs[1]}`;
        
        // Si on est au dernier tour, il est nécessaire de considérer les bonus pour calculer les scores finaux.
        if (indiceDuTourEnCours === donneesCompletJeu.rounds.length - 1) {
            const joueur1FinalResult = donneesCompletJeu.final_result.find(res => res.id_player === joueur1.id);
            const joueur2FinalResult = donneesCompletJeu.final_result.find(res => res.id_player === joueur2.id);
        
            const finalScore1 = scoresTotalDesJoueurs[0] + joueur1FinalResult.bonus;
            const finalScore2 = scoresTotalDesJoueurs[1] + joueur2FinalResult.bonus;
        
            document.getElementById("scoreJoueur1").innerHTML = `${echapperHTML(joueur1.pseudo)} : ${finalScore1} pts (dont ${joueur1FinalResult.bonus} pts bonus)`;
            document.getElementById("scoreJoueur2").innerHTML = `${echapperHTML(joueur2.pseudo)} : ${finalScore2} pts (dont ${joueur2FinalResult.bonus} pts bonus)`;
        }
    }
    
    
    function afficherTourSuivant() {
        // Vérifie si on n'est pas déjà au dernier tour.
        if (indiceDuTourEnCours < donneesCompletJeu.rounds.length - 1) {
            // Augmente l'index du tour pour passer au tour suivant.
            indiceDuTourEnCours++;
    
            // Appelle la fonction pour afficher le tour actuel.
            afficherTourActuel();
        }
    }

    function reinitialiserJeu(viderFichier = true) {
        // Réinitialise toutes les données du jeu.
        donneesCompletJeu = null; // Efface les données du jeu actuelles.
        indiceDuTourEnCours = 0; // Réinitialise l'index du tour à 0.
        scoresTotalDesJoueurs = [0, 0]; // Réinitialise les scores totaux des joueurs à zéro.
        bonusJoueurs = [0, 0]; // Réinitialise les bonus des joueurs à zéro.
        document.getElementById("resumeGlobal").innerHTML = ""; // Efface le résumé global de la page.
        document.getElementById("tourActuel").innerHTML = ""; // Efface les informations du tour actuel.
        document.getElementById("scoreJoueur1").innerHTML = ""; // Efface le score du joueur 1.
        document.getElementById("scoreJoueur2").innerHTML = ""; // Efface le score du joueur 2.
        document.getElementById("vueGlobale").style.display = "none"; // Cache la vue globale.
        document.getElementById("vueTour").style.display = "none"; // Cache la vue par tour.
        document.getElementById('btnvueglobale').classList.add("invisible"); // Masque le bouton pour afficher la vue globale.
        document.getElementById('btnvuetour').classList.add("invisible"); // Masque le bouton pour afficher la vue par tour.
        if (viderFichier) { document.getElementById("fichierJSON").value = ""; } // Vide le champ de fichier.
    }
    