# 🎲 SAE11 - Yams

A project made for SAE 1.1, a first-year assignment of the BUT Informatique (French computer science degree).

**🌐 Live site: [nebuliris.github.io/yams-but-project](https://nebuliris.github.io/yams-but-project/)** · **📥 [Download the game](https://github.com/Nebuliris/yams-but-project/releases/latest)**

> The game and the website are in French.

## 📌 Description

This project is a complete implementation of **Yams (Yahtzee)** in **C#**, played directly in the terminal.

At the end of each game, a **JSON** file is generated. The website included in the project uses it to show a **detailed summary**.

## 🧩 What's inside

The project has two main parts:

### 🎮 1. Terminal game (C#)

* Source code: `yam_fini.cs` (project: `Yams.csproj`, .NET 8)
* Ready-to-use executables: [Releases](https://github.com/Nebuliris/yams-but-project/releases/latest) page (Windows, Linux, macOS)

Features:

* **2 players**, **13 rounds**
* Roll **5 dice**, up to **3 rolls per round**, choosing which dice to reroll
* All combinations: ones to sixes, three of a kind, four of a kind, full house, small and large straight, Yam's, chance
* Automatic scoring, including the **bonus** (+35 for 63 points or more on ones to sixes)
* A **JSON** file is written at the end of the game (`partie-<code>.json`, in the current folder)

### 🌐 2. Results website

Folder: `SiteWeb/`. It runs entirely in the browser, **with no server**.

Available online at **https://nebuliris.github.io/yams-but-project/** (or locally, by opening `SiteWeb/accueil.html`).

* **Import the game's JSON file** ("Fiche de Résultat" page)
* **"Voir un exemple"** ("see an example") button to try it without playing
* **Overview** (summary table) and **round-by-round view** (← → arrow keys)
* **Light** or **dark** dice graphics (and a hidden mode unlocked with the Konami code 😉)

## 📄 Data format

An example is available here: `SiteWeb/bdd_yams/exemple.json`

The JSON file contains:

* `parameters`: the game code and date
* `players`: the two players (`id`, `pseudo`)
* `rounds`: the 13 rounds, with each player's dice, chosen challenge and score
* `final_result`: each player's bonus and final score

## 🚀 Usage

### ▶️ Run the game

**With an executable** (nothing to install): download the file for your system from the [Releases](https://github.com/Nebuliris/yams-but-project/releases/latest) page.

| System | File | How to run |
|---|---|---|
| Windows | `Yams-windows-x64.exe` | double-click (if SmartScreen appears: *More info*, then *Run anyway*) |
| Linux | `Yams-linux-x64` / `Yams-linux-arm64` | `chmod +x ./Yams-linux-x64 && ./Yams-linux-x64` |
| macOS | `Yams-macos-arm64` / `Yams-macos-x64` | `xattr -d com.apple.quarantine ./Yams-macos-arm64; chmod +x ./Yams-macos-arm64 && ./Yams-macos-arm64` |

**From source** (requires the [.NET 8 SDK](https://dotnet.microsoft.com/download)):

```bash
dotnet run
```

### 🌐 Use the website

1. Play a game in the terminal
2. Open the site:
   * **online**: https://nebuliris.github.io/yams-but-project/
   * **or locally**: open `SiteWeb/accueil.html` in a browser (a double-click is enough)
3. Go to "[Fiche de Résultat](https://nebuliris.github.io/yams-but-project/resultat.html)" and pick the generated `partie-<code>.json` file (it stays on your computer, nothing is uploaded)
4. Switch between the overview and the round-by-round view

No game yet? The **"Voir un exemple"** button loads a demo game.

> The live site is published from the `gh-pages` branch, which holds a copy of the `SiteWeb/` folder.

### 📦 Build the executables

```bash
dotnet publish -c Release -r win-x64 --self-contained -p:PublishSingleFile=true -p:PublishTrimmed=true -o publish/win-x64
```

(replace `win-x64` with `linux-x64`, `linux-arm64`, `osx-x64` or `osx-arm64`)

## 📁 Project structure

```
.
├── yam_fini.cs           # Game source code
├── Yams.csproj           # .NET project
├── SiteWeb/
│   ├── accueil.html
│   ├── resultat.html
│   ├── telechargement.html
│   ├── script.js
│   ├── style.css
│   ├── Images/
│   └── bdd_yams/
│       ├── exemple.json  # Example game
│       └── exemple.js    # Same example, used by the "Voir un exemple" button
└── README.md
```

## 👤 Authors

* Iris (Nebuliris)
* Elisabeth
* Bastien

## 📄 License
Academic project, for educational use.
