# AquaVision: Deep Learning Fish Recognition & Care Recommendation System

AquaVision is a deep learning-based aquarium fish recognition and care recommendation system. It identifies aquarium fish species from uploaded images using transfer learning (**MobileNetV2 / EfficientNet**) and provides tailored aquarium care instructions, including tank size, water temperature, pH range, diet, and tank-mate compatibility.

---

## 1. Project Folder Structure

```text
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

### Important Rule on Large Files

Never commit large datasets or trained model files to Git.

The following files and directories must remain Git-ignored:

- `data/raw/`
- `data/processed/`
- `*.keras`

Share the trained `aquavision_model.keras` file through Google Drive or GitHub Releases. Each team member should download it and place it inside the `models/` directory locally.

---

## 2. Local Environment Setup (First-Time Setup)

Follow these steps once on your computer after accepting the GitHub collaborator invitation.

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/Poorna2241/aquavision.git
cd aquavision
```

### Step 2: Create a Python Virtual Environment

```bash
python -m venv venv
```

### Step 3: Activate the Virtual Environment

**Windows (Git Bash):**

```bash
source venv/Scripts/activate
```

**Windows (PowerShell):**

```powershell
.\venv\Scripts\Activate.ps1
```

**Ubuntu / Linux / macOS:**

```bash
source venv/bin/activate
```

**Important:** Verify that `(venv)` appears in your terminal prompt before proceeding.

### Step 4: Install Python Dependencies

```bash
pip install -r backend/requirements.txt
```

### Step 5: Install Frontend Dependencies

If you are working on the `feat/frontend-ui` branch or need to run the frontend:

```bash
cd frontend
npm install
```

---

## 3. Git Branching Structure & Team Roles

We use a **3-tier branching workflow** to ensure teammates can work independently without overwriting each other's work.

### Branch Structure

```text
main (Production - only tested, demo-ready code)
 └── develop (Integration - teammates merge finished features here first)
      ├── feat/data-pipeline   (Member 1: Dataset cleaning, splitting & fish_care.json)
      ├── feat/ml-model        (Member 2: Model training, fine-tuning & evaluation)
      ├── feat/backend-api     (Member 3: FastAPI server & prediction endpoint)
      └── feat/frontend-ui     (Member 4: React upload UI & care display cards)
```

### Branch Responsibilities

| Branch | Purpose |
|---|---|
| `main` | Production branch for final demos and submissions |
| `develop` | Shared integration branch where completed features are merged and tested |
| `feat/data-pipeline` | Member 1: Dataset cleaning, splitting, and fish care database |
| `feat/ml-model` | Member 2: Model training, fine-tuning, and evaluation |
| `feat/backend-api` | Member 3: FastAPI server and prediction endpoint |
| `feat/frontend-ui` | Member 4: React upload interface and care recommendation cards |

### Important Branch Rules

- **main:** Locked for final demos and submissions. Never push directly to `main`.
- **develop:** Shared integration branch. All completed features must be merged and tested here first.
- **feat/*:** Individual team workspaces. Commit and push only to your assigned feature branch.

---

## 4. Daily Git Workflow & Commands

Follow these steps regularly to keep your feature branch synchronized with the team's latest work.

### A. Switch to Your Assigned Feature Branch

After cloning the repository for the first time, fetch all remote branches:

```bash
git fetch origin
```

Switch to your assigned feature branch:

```bash
git checkout feat/<your-branch-name>
```

Example:

```bash
git checkout feat/ml-model
```

### B. Get Latest Updates from develop into Your Feature Branch

Run this before starting work each day and before opening a Pull Request.

**Step 1: Save your current local changes.**

```bash
git add .
git commit -m "wip: save current progress"
```

If there are no changes to commit, skip this step.

**Step 2: Fetch the latest changes from GitHub.**

```bash
git fetch origin
```

**Step 3: Merge the latest develop branch into your feature branch.**

```bash
git merge origin/develop
```

**If a merge conflict occurs:**

1. Open the conflicting files in VS Code.
2. Review the conflicting sections.
3. Choose the correct code to keep.
4. Save the resolved files.
5. Stage and commit the resolved changes.

```bash
git add .
git commit -m "chore: resolve merge conflicts with develop"
```

### C. Get Latest Code from Another Teammate's Branch (If Needed)

For example, if you need `fish_care.json` from the data pipeline teammate:

```bash
git fetch origin
git merge origin/feat/data-pipeline
```

This brings the other branch's changes into your current branch.

### D. Using VS Code's "Synchronize Changes" Button Properly

**Important:** Clicking Synchronize Changes in VS Code only synchronizes your current branch with its own remote branch on GitHub.

Example:

```text
feat/ml-model ↔ origin/feat/ml-model
```

It does not automatically pull new code that teammates have merged into `develop`.

To pull `develop` updates using the VS Code interface:

1. Open the Source Control tab (`Ctrl + Shift + G`).
2. Click `...` (More Actions).
3. Select `Pull, Push` → `Fetch`.
4. Click `...` again.
5. Select `Branch` → `Merge...`.
6. Select `origin/develop`.
7. Wait for the merge to complete.
8. Resolve any merge conflicts if necessary.
9. Click **Synchronize Changes** to push the updated merge to your remote feature branch.

### E. Push Your Work & Open a Pull Request (PR)

When your feature or task is ready to share with the team, stage and commit your changes:

```bash
git add .
git commit -m "feat: clear summary of what you added"
```

Push your feature branch to GitHub:

```bash
git push origin feat/<your-branch-name>
```

**Open a Pull Request on GitHub:**

1. Open the AquaVision repository on GitHub.
2. Navigate to the **Pull Requests** tab.
3. Click **New pull request**.
4. Set the base branch to `develop`.
5. Set the compare branch to your feature branch.
6. Add a short description explaining your changes.
7. Request a review from a teammate.
8. Merge the Pull Request into `develop` after approval.

**Example:**

```text
base: develop
compare: feat/ml-model
```

### F. Switch Between Branches Without Losing Unfinished Work

If you have unfinished or uncommitted work on your current branch and need to temporarily check another branch, use Git stash.

**Step 1: Temporarily save your uncommitted changes.**

```bash
git stash
```

**Step 2: Switch to another branch.**

```bash
git checkout feat/other-branch
```

**Step 3: Switch back to your original branch.**

```bash
git checkout feat/<your-branch>
```

**Step 4: Restore your previously saved changes.**

```bash
git stash pop
```

Your previously stashed changes will be restored to your working directory.

---

## 5. Team Collaboration Guidelines

To maintain a clean and organized development workflow, every team member should follow these guidelines:

1. Always work on your assigned feature branch.
2. Never push directly to `main` or `develop`.
3. Fetch and merge the latest `develop` changes regularly.
4. Commit changes with clear and meaningful commit messages.
5. Test your code before pushing it to GitHub.
6. Resolve merge conflicts carefully without removing another teammate's work.
7. Create Pull Requests targeting `develop`, not `main`.
8. Request a teammate's review before merging.
9. Never commit large datasets, trained models, virtual environments, or unnecessary generated files.
10. Communicate with the team before making changes that affect shared files or interfaces.

---

## 6. Project Development Workflow

The overall AquaVision development process follows this sequence:

```text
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

---

## 7. Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Deep Learning | TensorFlow / Keras |
| Transfer Learning | MobileNetV2 / EfficientNet |
| Backend | FastAPI |
| Frontend | React.js |
| Data Processing | NumPy, Pandas, Pillow |
| Model Evaluation | Scikit-learn, Matplotlib, Seaborn |
| Dataset | Kaggle |
| Model Training Environment | Google Colab (T4 GPU) |
| Version Control | Git & GitHub |

---

## 8. Important Notes

- Make sure your Python virtual environment is activated before installing dependencies or running backend scripts.
- The `fish_care.json` keys must match the model's `class_names` to ensure correct care recommendations.
- The trained model should be saved as `aquavision_model.keras` inside the local `models/` directory.
- Use Google Colab with a T4 GPU for model training when local GPU resources are unavailable.
- Keep the `main` branch stable and demo-ready.
- Use `develop` as the integration branch for all completed features.

---

## 9. Project Goal

The goal of AquaVision is to make aquarium fish identification and responsible fish care easier through artificial intelligence.

By combining deep learning-based image recognition with a structured fish care database, AquaVision aims to help aquarium enthusiasts identify fish species accurately and receive reliable, species-specific aquarium care recommendations.

**AquaVision — Smarter Fish Recognition, Better Aquarium Care.**

ndeje
jedwjk