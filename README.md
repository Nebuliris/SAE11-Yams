# 🎲 SAE11 - Yams

Projet réalisé dans le cadre de la SAE 1.1.

**🌐 Site en ligne : [nebuliris.github.io/yams-but-project](https://nebuliris.github.io/yams-but-project/)** · **📥 [Télécharger le jeu](https://github.com/Nebuliris/yams-but-project/releases/latest)**

## 📌 Description

Ce projet propose une implémentation complète du jeu **Yams (Yahtzee)** en **C#**, jouable directement dans le terminal.

À la fin de chaque partie, un fichier **JSON** est généré, permettant d’afficher un **résumé détaillé** grâce à un site web intégré au projet.

## 🧩 Contenu du projet

Le projet se compose de deux parties principales :

### 🎮 1. Jeu en terminal (C#)

* Code source : `yam_fini.cs` (projet : `Yams.csproj`, .NET 8)
* Exécutables prêts à l'emploi : page [Releases](https://github.com/Nebuliris/yams-but-project/releases/latest) (Windows, Linux, macOS)

Fonctionnalités :

* Partie à **2 joueurs**, en **13 tours**
* Lancer de **5 dés**, jusqu'à **3 lancers par tour**, choix des dés à relancer
* Gestion des combinaisons : nombres de 1 à 6, brelan, carré, full, petite et grande suite, Yam's, chance
* Calcul automatique des scores et du **bonus** (+35 si 63 points ou plus sur les nombres)
* Génération d'un fichier **JSON** en fin de partie (`partie-<code>.json`, dans le dossier courant)

### 🌐 2. Site web de visualisation

Dossier : `SiteWeb/` — fonctionne entièrement dans le navigateur, **sans serveur**.

Disponible en ligne : **https://nebuliris.github.io/yams-but-project/** (ou en local, en ouvrant `SiteWeb/accueil.html`).

* **Import du fichier JSON** de la partie (page « Fiche de Résultat »)
* Bouton **« Voir un exemple »** pour tester sans avoir joué
* **Vue globale** (tableau récapitulatif) et **vue tour par tour** (flèches ← → du clavier)
* Dés graphiques **clairs** ou **sombres** (et un mode caché à débloquer avec le Konami code 😉)

## 📄 Format des données

Un exemple est disponible ici : `SiteWeb/bdd_yams/exemple.json`

Le fichier JSON contient :

* `parameters` : le code et la date de la partie
* `players` : les deux joueurs (`id`, `pseudo`)
* `rounds` : les 13 tours, avec pour chaque joueur les dés, le challenge choisi et le score
* `final_result` : le bonus et le score final de chaque joueur

## 🚀 Utilisation

### ▶️ Lancer le jeu

**Avec un exécutable** (aucune installation) : téléchargez le fichier correspondant à votre système sur la page [Releases](https://github.com/Nebuliris/yams-but-project/releases/latest).

| Système | Fichier | Lancement |
|---|---|---|
| Windows | `Yams-windows-x64.exe` | double-clic (si SmartScreen s'affiche : *Informations complémentaires* → *Exécuter quand même*) |
| Linux | `Yams-linux-x64` / `Yams-linux-arm64` | `chmod +x ./Yams-linux-x64 && ./Yams-linux-x64` |
| macOS | `Yams-macos-arm64` / `Yams-macos-x64` | `xattr -d com.apple.quarantine ./Yams-macos-arm64; chmod +x ./Yams-macos-arm64 && ./Yams-macos-arm64` |

**Depuis le code source** (nécessite le [SDK .NET 8](https://dotnet.microsoft.com/download)) :

```bash
dotnet run
```

### 🌐 Utiliser le site web

1. Jouer une partie dans le terminal
2. Ouvrir le site :
   * **en ligne** : https://nebuliris.github.io/yams-but-project/
   * **ou en local** : ouvrir `SiteWeb/accueil.html` dans un navigateur (double-clic suffit)
3. Aller sur « [Fiche de Résultat](https://nebuliris.github.io/yams-but-project/resultat.html) » et choisir le fichier `partie-<code>.json` généré (le fichier reste sur votre ordinateur, rien n'est envoyé)
4. Naviguer entre la vue globale et la vue tour par tour

Pas encore de partie ? Le bouton **« Voir un exemple »** affiche une partie de démonstration.

> Le site en ligne est publié depuis la branche `gh-pages`, qui contient une copie du dossier `SiteWeb/`.

### 📦 Générer les exécutables

```bash
dotnet publish -c Release -r win-x64 --self-contained -p:PublishSingleFile=true -p:PublishTrimmed=true -o publish/win-x64
```

(remplacer `win-x64` par `linux-x64`, `linux-arm64`, `osx-x64` ou `osx-arm64`)

## 📁 Structure du projet

```
.
├── yam_fini.cs           # Code source du jeu
├── Yams.csproj           # Projet .NET
├── SiteWeb/
│   ├── accueil.html
│   ├── resultat.html
│   ├── telechargement.html
│   ├── script.js
│   ├── style.css
│   ├── Images/
│   └── bdd_yams/
│       ├── exemple.json  # Exemple de partie
│       └── exemple.js    # Même exemple, utilisé par le bouton « Voir un exemple »
└── README.md
```

## 👤 Auteurs

* Iris (Nebuliris)
* Elisabeth
* Bastien

## 📄 Licence
Projet académique – utilisation à des fins pédagogiques.
