# AquaVision: Deep Learning Fish Recognition & Care Recommendation System

AquaVision is a deep learning-based aquarium fish recognition and care
recommendation system. It identifies aquarium fish species from uploaded
images using transfer learning (**MobileNetV2 / EfficientNet**) and
provides tailored aquarium care instructions, including tank size, water
temperature, pH range, diet, and tank-mate compatibility.

This README explains how to set up the project, work with the team Git
branches, and run the backend and frontend locally.

------------------------------------------------------------------------

## Table of Contents

1.  [Project Folder Structure](#1-project-folder-structure)
2.  [Important Rules for Large
    Files](#2-important-rules-for-large-files)
3.  [Local Environment Setup](#3-local-environment-setup-first-time)
4.  [Running the Application](#4-running-the-application-locally)
5.  [Git Branching Structure & Team
    Roles](#5-git-branching-structure--team-roles)
6.  [Daily Git Workflow & Commands](#6-daily-git-workflow--commands)
7.  [Team Collaboration Guidelines](#7-team-collaboration-guidelines)
8.  [Project Development Workflow](#8-project-development-workflow)
9.  [Technology Stack](#9-technology-stack)
10. [Important Notes &
    Troubleshooting](#10-important-notes--troubleshooting)
11. [Project Goal](#11-project-goal)

------------------------------------------------------------------------

## 1. Project Folder Structure

``` text
aquavision/
├── .github/
│   └── workflows/                  # CI checks on pull requests
├── data/
│   ├── raw/                        # [Git Ignored] Original Kaggle dataset downloads
│   ├── processed/                  # [Git Ignored] Cleaned 80/20 train & val splits
│   └── fish_care.json              # Shared care database (keys must match model class_names)
├── notebooks/
│   ├── 01_data_exploration.ipynb
│   └── 02_model_training.ipynb     # Run on Google Colab (T4 GPU) to train & export .keras model
├── ml_pipeline/
│   ├── clean_dataset.py            # Removes corrupted/duplicate images & splits train/val
│   ├── train.py                    # Model training pipeline
│   └── evaluate.py                 # Validation accuracy & confusion matrix generator
├── models/
│   └── .gitkeep                    # Place trained aquavision_model.keras here locally
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI server (POST /predict endpoint)
│   │   ├── predictor.py             # Image preprocessing & model inference
│   │   └── schemas.py               # Request/response schemas
│   └── requirements.txt             # Python dependencies
└── frontend/
    ├── public/
    └── src/
        ├── components/             # ImageDropzone.jsx, CareRecommendationCard.jsx
        ├── App.jsx
        └── main.jsx
```

> **Note:** Run the backend and frontend commands from their respective
> directories. The commands are shown in Section 4.

------------------------------------------------------------------------

## 2. Important Rules for Large Files

**Never commit large datasets or trained model files to Git.**

The following files and directories must remain Git-ignored:

-   `data/raw/`
-   `data/processed/`
-   `*.keras`

Share the trained `aquavision_model.keras` file through Google Drive or
GitHub Releases. Each team member should download it and place it inside
the local `models/` directory.

Also avoid committing your virtual environment (`venv/`),
`node_modules/`, cache folders, or other generated files.

------------------------------------------------------------------------

## 3. Local Environment Setup (First-Time)

Follow these steps once on your computer after accepting the GitHub
collaborator invitation.

### Step 1: Clone the Repository

Open a terminal and run:

``` bash
git clone https://github.com/Poorna2241/aquavision.git
cd aquavision
```

### Step 2: Create a Python Virtual Environment

Run this from the project root (`aquavision/`):

``` bash
python -m venv venv
```

### Step 3: Activate the Virtual Environment

Choose the command for your terminal.

**Windows (Git Bash):**

``` bash
source venv/Scripts/activate
```

**Windows (PowerShell):**

``` powershell
.\venv\Scripts\Activate.ps1
```

**Ubuntu / Linux / macOS:**

``` bash
source venv/bin/activate
```

**Important:** Check that `(venv)` appears in your terminal prompt
before installing Python dependencies or starting the backend.

### Step 4: Install Python Dependencies

Run this from the project root (`aquavision/`):

``` bash
pip install -r backend/requirements.txt
```

### Step 5: Install Frontend Dependencies

Move into the frontend directory and install the Node.js packages:

``` bash
cd frontend
npm install
```

After installation, return to the project root when you need to run
root-level Git commands:

``` bash
cd ..
```

**Prerequisites:** Install Python and Node.js/npm on your computer
before following these steps.

### Step 6: Get the Trained Model File

Download `aquavision_model.keras` from the Google Drive or GitHub
Release location shared by the project team.

Place it here:

``` text
aquavision/
└── models/
    └── aquavision_model.keras
```

The model file is not stored in the Git repository because it is a large
file.

------------------------------------------------------------------------

## 4. Running the Application Locally

To run AquaVision, start the backend and frontend in **two separate
terminals**. Keep both terminals open while using the application.

### Terminal 1 --- Backend (FastAPI)

1.  Open the first terminal.
2.  Navigate to the backend directory from the project root:

``` bash
cd backend
```

3.  Make sure your Python virtual environment is activated.
4.  Start the FastAPI development server:

``` bash
uvicorn app.main:app --reload
```

Keep this terminal running. The `--reload` option automatically restarts
the server when backend code changes.

### Terminal 2 --- Frontend (Vite)

1.  Open a **second terminal**. Do not stop the backend terminal.
2.  Navigate to the frontend directory from the project root:

``` bash
cd frontend
```

3.  Start the Vite development server:

``` bash
npm run dev
```

Keep this terminal running while using the frontend.

### Important: Terminal Locations

Run each command from the correct directory:

  Terminal   Working directory        Command
  ---------- ------------------------ ---------------------------------
  Backend    `aquavision/backend/`    `uvicorn app.main:app --reload`
  Frontend   `aquavision/frontend/`   `npm run dev`

**Do not run both commands in the same terminal.** The backend and
frontend are separate development servers, so each needs its own
terminal window.

### Opening the Application

After both servers start successfully:

-   Open the local frontend URL printed by Vite in the frontend terminal
    (commonly `http://localhost:5173`).
-   The FastAPI server commonly runs at `http://127.0.0.1:8000`.
-   FastAPI's interactive API documentation is commonly available at
    `http://127.0.0.1:8000/docs`.

If your terminal displays a different URL or port, use the URL shown in
the terminal. The frontend must be configured to send API requests to
the correct backend address.

### Stopping the Servers

When you have finished testing, go to each terminal and press:

``` text
Ctrl + C
```

This stops the server running in that terminal. Stop both servers
separately.

------------------------------------------------------------------------

## 5. Git Branching Structure & Team Roles

We use a **3-tier branching workflow** so teammates can work
independently without overwriting each other's work.

### Branch Structure

``` text
main (Production - only tested, demo-ready code)
 └── develop (Integration - teammates merge finished features here first)
      ├── feat/data-pipeline   (Member 1: Dataset cleaning, splitting & fish_care.json)
      ├── feat/ml-model        (Member 2: Model training, fine-tuning & evaluation)
      ├── feat/backend-api     (Member 3: FastAPI server & prediction endpoint)
      └── feat/frontend-ui     (Member 4: React upload UI & care display cards)
```

### Branch Responsibilities

  -----------------------------------------------------------------------
  Branch                              Purpose
  ----------------------------------- -----------------------------------
  `main`                              Production branch for final demos
                                      and submissions

  `develop`                           Shared integration branch where
                                      completed features are merged and
                                      tested

  `feat/data-pipeline`                Member 1: Dataset cleaning,
                                      splitting, and fish care database

  `feat/ml-model`                     Member 2: Model training,
                                      fine-tuning, and evaluation

  `feat/backend-api`                  Member 3: FastAPI server and
                                      prediction endpoint

  `feat/frontend-ui`                  Member 4: React upload interface
                                      and care recommendation cards
  -----------------------------------------------------------------------

### Important Branch Rules

-   **`main`:** Reserved for final demos and submissions. Never push
    directly to `main`.
-   **`develop`:** Shared integration branch. Completed features must be
    merged and tested here first.
-   **`feat/*`:** Individual team workspaces. Commit and push your work
    only to your assigned feature branch.

------------------------------------------------------------------------

## 6. Daily Git Workflow & Commands

Follow these steps regularly to keep your feature branch synchronized
with the team's latest work.

### A. Switch to Your Assigned Feature Branch

After cloning the repository for the first time, fetch all remote
branches:

``` bash
git fetch origin
```

Switch to your assigned feature branch:

``` bash
git checkout feat/<your-branch-name>
```

Example:

``` bash
git checkout feat/ml-model
```

### B. Get the Latest Updates from `develop`

Run this before starting work each day and before opening a Pull
Request.

**Step 1: Save your current local changes.**

If you have changes to keep, commit them first:

``` bash
git add .
git commit -m "wip: save current progress"
```

If there are no changes to commit, skip this step.

**Step 2: Fetch the latest changes from GitHub.**

``` bash
git fetch origin
```

**Step 3: Merge the latest `develop` branch into your feature branch.**

Make sure you are currently on your own feature branch, then run:

``` bash
git merge origin/develop
```

**If a merge conflict occurs:**

1.  Open the conflicting files in VS Code.
2.  Review the conflicting sections carefully.
3.  Choose or combine the correct code.
4.  Save the resolved files.
5.  Stage and commit the resolved changes.

``` bash
git add .
git commit -m "chore: resolve merge conflicts with develop"
```

If you are unsure how to resolve a conflict, ask the teammate
responsible for that file before accepting or deleting changes.

### C. Get Latest Code from Another Teammate's Branch (If Needed)

For example, if you need `fish_care.json` from the data pipeline
teammate, fetch and merge their branch:

``` bash
git fetch origin
git merge origin/feat/data-pipeline
```

This merges that branch's changes into your **current branch**. Make
sure you are on the correct branch before running the command.

### D. Using VS Code's "Synchronize Changes" Button Properly

**Important:** Clicking **Synchronize Changes** in VS Code synchronizes
your current local branch with its own remote branch on GitHub.

Example:

``` text
feat/ml-model ↔ origin/feat/ml-model
```

It does **not** automatically bring in new code that teammates have
merged into `develop`.

To merge `develop` updates using the VS Code interface:

1.  Open the Source Control tab (`Ctrl + Shift + G`).
2.  Click `...` (More Actions).
3.  Select **Pull, Push** → **Fetch**.
4.  Click `...` again.
5.  Select **Branch** → **Merge...**.
6.  Select `origin/develop`.
7.  Wait for the merge to complete.
8.  Resolve any merge conflicts if necessary.
9.  Click **Synchronize Changes** to push the updated feature branch to
    its remote branch.

### E. Push Your Work & Open a Pull Request (PR)

When your feature or task is ready to share with the team, stage and
commit your changes:

``` bash
git add .
git commit -m "feat: clear summary of what you added"
```

Push your feature branch to GitHub:

``` bash
git push origin feat/<your-branch-name>
```

**Open a Pull Request on GitHub:**

1.  Open the AquaVision repository on GitHub.
2.  Navigate to the **Pull Requests** tab.
3.  Click **New pull request**.
4.  Set the base branch to `develop`.
5.  Set the compare branch to your feature branch.
6.  Add a short description explaining your changes.
7.  Request a review from a teammate.
8.  Merge the Pull Request into `develop` after approval.

**Example:**

``` text
base: develop
compare: feat/ml-model
```

### F. Switch Between Branches Without Losing Unfinished Work

If you have uncommitted work and need to temporarily check another
branch, use Git stash.

**Step 1: Temporarily save your uncommitted changes.**

``` bash
git stash
```

**Step 2: Switch to another branch.**

``` bash
git checkout feat/other-branch
```

**Step 3: Switch back to your original branch.**

``` bash
git checkout feat/<your-branch>
```

**Step 4: Restore your previously saved changes.**

``` bash
git stash pop
```

Your previously stashed changes will be restored to your working
directory. Check the result for conflicts before continuing.

------------------------------------------------------------------------

## 7. Team Collaboration Guidelines

To maintain a clean and organized development workflow, every team
member should follow these guidelines:

1.  Always work on your assigned feature branch.
2.  Never push directly to `main` or `develop`.
3.  Fetch and merge the latest `develop` changes regularly.
4.  Commit changes with clear and meaningful commit messages.
5.  Test your code before pushing it to GitHub.
6.  Resolve merge conflicts carefully without removing another
    teammate's work.
7.  Create Pull Requests targeting `develop`, not `main`.
8.  Request a teammate's review before merging.
9.  Never commit large datasets, trained models, virtual environments,
    or unnecessary generated files.
10. Communicate with the team before making changes that affect shared
    files or interfaces.
11. Keep the backend and frontend terminal commands and working
    directories as described in Section 4.
12. Do not commit `.env` files or secrets such as API keys and
    passwords.

------------------------------------------------------------------------

## 8. Project Development Workflow

The overall AquaVision development process follows this sequence:

``` text
Dataset Collection
       |
       v
Data Cleaning & Preprocessing
       |
       v
Exploratory Data Analysis
       |
       v
Model Training (MobileNetV2 / EfficientNet)
       |
       v
Model Evaluation & Validation
       |
       v
Trained Model Export (.keras)
       |
       v
FastAPI Backend Integration
       |
       v
React Frontend Integration
       |
       v
Fish Species Prediction
       |
       v
Personalized Aquarium Care Recommendations
```

------------------------------------------------------------------------

## 9. Technology Stack

  Component                    Technology
  ---------------------------- -----------------------------------
  Programming Language         Python
  Deep Learning                TensorFlow / Keras
  Transfer Learning            MobileNetV2 / EfficientNet
  Backend                      FastAPI
  Frontend                     React.js
  Data Processing              NumPy, Pandas, Pillow
  Model Evaluation             Scikit-learn, Matplotlib, Seaborn
  Dataset                      Kaggle
  Model Training Environment   Google Colab (T4 GPU)
  Version Control              Git & GitHub

------------------------------------------------------------------------

## 10. Important Notes & Troubleshooting

### Important Notes

-   Make sure your Python virtual environment is activated before
    installing dependencies or running backend scripts.
-   Run `uvicorn app.main:app --reload` from inside the `backend/`
    directory.
-   Run `npm run dev` from inside the `frontend/` directory.
-   Keep the backend and frontend running in separate terminals.
-   The `fish_care.json` keys must match the model's `class_names` to
    ensure correct care recommendations.
-   The trained model should be saved as `aquavision_model.keras` inside
    the local `models/` directory.
-   Use Google Colab with a T4 GPU for model training when local GPU
    resources are unavailable.
-   Keep the `main` branch stable and demo-ready.
-   Use `develop` as the integration branch for all completed features.

### Quick Troubleshooting

  -------------------------------------------------------------------------------
  Problem                             What to check
  ----------------------------------- -------------------------------------------
  `uvicorn` command is not found      Activate the Python virtual environment and
                                      confirm backend dependencies are installed.

  `No module named ...`               Confirm the virtual environment is active
                                      and run
                                      `pip install -r backend/requirements.txt`
                                      from the project root.

  `npm` command is not found          Install Node.js (which includes npm), then
                                      reopen the terminal.

  `npm run dev` fails                 Confirm you are inside `frontend/` and have
                                      run `npm install`.

  Model file cannot be found          Confirm `aquavision_model.keras` is in the
                                      local `models/` directory and the filename
                                      is correct.

  Frontend cannot reach the backend   Confirm both servers are running and check
                                      that the frontend API configuration points
                                      to the backend URL.

  Git reports a merge conflict        Resolve the affected files carefully, then
                                      stage and commit the resolution.
  -------------------------------------------------------------------------------

If a problem continues, share the full terminal error with the team
rather than deleting files or changing shared configuration without
checking.

------------------------------------------------------------------------

## 11. Project Goal

The goal of AquaVision is to make aquarium fish identification and
responsible fish care easier through artificial intelligence.

By combining deep learning-based image recognition with a structured
fish care database, AquaVision aims to help aquarium enthusiasts
identify fish species accurately and receive reliable, species-specific
aquarium care recommendations.

**AquaVision --- Smarter Fish Recognition, Better Aquarium Care.**
