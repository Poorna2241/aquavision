# 🐠 AquaVision – AI-Powered Aquarium Fish Identification

<p align="center">
  <img src="frontend/public/aquavision.png" alt="AquaVision Logo" width="160">
</p>

<h3 align="center">
  Identify Aquarium Fish. Understand Their Needs. Create a Healthier Aquarium.
</h3>

<p align="center">
  An AI-powered aquarium fish identification platform built with React, FastAPI, and TensorFlow.
</p>

<p align="center">
  <a href="https://aquavision-two.vercel.app/"><strong>🌐 Live Demo</strong></a>
  &nbsp; • &nbsp;
  <a href="https://github.com/Poorna2241/aquavision"><strong>💻 GitHub Repository</strong></a>
</p>

---

## 📖 Overview

**AquaVision** is a full-stack, AI-powered aquarium fish identification application designed to make fish identification and aquarium care more accessible.

Powered by a deep-learning image classification model built on **MobileNetV2**, AquaVision allows users to upload or drag and drop an aquarium fish image and receive an AI-generated species prediction along with relevant aquarium care recommendations.

Beyond identifying fish species, AquaVision provides essential care information to help aquarium enthusiasts better understand the environmental requirements and compatibility of their fish.

The application combines a modern React frontend, a FastAPI backend, and a TensorFlow/Keras machine-learning model to deliver an integrated fish identification experience.

**Explore AquaVision:** https://aquavision-two.vercel.app/

## ✨ Key Features

### 🐟 AI-Powered Fish Identification
- Identify aquarium fish from uploaded images.
- MobileNetV2-based deep-learning classification.
- Supports 12 different fish categories.
- Displays predicted species and confidence score.
- Confidence-based rejection of uncertain predictions.

### 🪸 Aquarium Care Recommendations
Get species-specific aquarium care information, including:

- Minimum recommended tank size.
- Ideal water temperature.
- Recommended pH range.
- Fish temperament and behavior.
- Dietary requirements.
- Compatible tank-mate recommendations.
- Additional aquarium care tips.

### 🖼️ Modern Image Upload Experience
- Image upload functionality.
- Drag-and-drop image support.
- User-friendly identification interface.
- Responsive React-based frontend.

### ⚙️ Backend and API
- FastAPI-powered REST API.
- Dedicated fish prediction endpoint.
- Backend health-check endpoint.
- Structured JSON responses.
- Image preprocessing and model inference.

### 🧠 Machine Learning Pipeline
- Dataset cleaning and preparation.
- Corrupted image detection.
- Duplicate and near-duplicate image removal.
- Training and validation dataset preparation.
- Transfer learning using MobileNetV2.
- Fine-tuning and model evaluation.

### 🔄 Development and Quality Checks
- GitHub Actions CI workflow.
- Python syntax validation.
- Model class and care-data consistency checks.
- Frontend linting and production build checks.

## 🐠 Supported Fish Species

AquaVision currently supports identification across 12 fish categories.

| No. | Species | Scientific Name |
|---|---|---|
| 01 | Angelfish | *Pterophyllum scalare* |
| 02 | Arowana | *Osteoglossum* spp. |
| 03 | Betta Fish | *Betta splendens* |
| 04 | Carp / Koi | *Cyprinus carpio* |
| 05 | Freshwater Crayfish | Various species |
| 06 | Discus | *Symphysodon* spp. |
| 07 | Flowerhorn Cichlid | Hybrid cichlid |
| 08 | Goldfish | *Carassius auratus* |
| 09 | Gourami | Various species |
| 10 | Guppy | *Poecilia reticulata* |
| 11 | Oscar Fish | *Astronotus ocellatus* |
| 12 | Snakehead | *Channa* spp. |

*Note: Some categories represent groups of species rather than a single scientifically distinct species.*

## 🛠️ Technology Stack

AquaVision uses a modern full-stack architecture combining frontend development, backend engineering, and deep-learning technologies.

| Component | Technologies |
|---|---|
| Frontend | React 19, Vite 8, JavaScript, CSS |
| Backend | Python, FastAPI, Uvicorn |
| Machine Learning | TensorFlow, Keras, MobileNetV2 |
| Image Processing | Pillow, NumPy |
| Model Evaluation | Scikit-learn |
| Deployment | Vercel, Python-compatible hosting |
| CI/CD | GitHub Actions |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

AquaVision follows a client-server architecture in which the React frontend communicates with the FastAPI backend to perform AI-powered image classification.

```text
                ┌─────────────────────────┐
                │          USER           │
                │                         │
                │    Upload Fish Image    │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │      REACT FRONTEND     │
                │                         │
                │   React + Vite + CSS    │
                └────────────┬────────────┘
                             │
                       HTTP Request
                       POST /predict
                             │
                             ▼
                ┌─────────────────────────┐
                │      FASTAPI BACKEND    │
                │                         │
                │   Image Preprocessing   │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │   MOBILENETV2 MODEL     │
                │                         │
                │  TensorFlow / Keras     │
                │  12-Class Prediction    │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │  CONFIDENCE VALIDATION  │
                │                         │
                │   Threshold: 65%        │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │   AQUARIUM CARE DATA    │
                │                         │
                │     fish_care.json      │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │     JSON RESPONSE       │
                │                         │
                │ Species + Confidence    │
                │ + Aquarium Care Guide   │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │    REACT FRONTEND       │
                │                         │
                │ Display Identification │
                │ and Care Recommendations│
                └─────────────────────────┘
```

## 🔬 How AquaVision Works

The fish identification process follows these steps:

1. **Image Upload:** The user uploads a fish image through the React application using the file upload or drag-and-drop functionality.
2. **API Communication:** The frontend sends the image to the FastAPI backend through the `POST /predict` endpoint using multipart form data.
3. **Image Preprocessing:** The backend processes the uploaded image by resizing it to `224 × 224` pixels and converting it into RGB format.
4. **AI Prediction:** The preprocessed image is passed to the trained MobileNetV2-based TensorFlow/Keras model, which generates prediction probabilities for the 12 supported fish categories.
5. **Confidence Validation:** The predicted result is checked against a confidence threshold of 65%. Predictions below this threshold are treated as uncertain rather than being presented as reliable identifications.
6. **Care Guide Retrieval:** For an accepted prediction, the corresponding aquarium care profile is retrieved from `data/fish_care.json`.
7. **Result Presentation:** The backend returns a structured JSON response containing the predicted fish species, confidence score, and relevant aquarium care information.

## 📂 Project Structure

```text
aquavision/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── frontend/
│   ├── public/
│   │   └── aquavision.png
│   │
│   └── src/
│       ├── components/
│       ├── App.jsx
│       └── App.css
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── predictor.py
│   │   └── schemas.py
│   │
│   └── requirements.txt
│
├── ml_pipeline/
│   ├── clean_dataset.py
│   ├── prepare_data.py
│   ├── train.py
│   └── evaluate.py
│
├── models/
│   ├── aquavision_model.keras
│   └── class_names.json
│
├── data/
│   └── fish_care.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run AquaVision locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or newer.
- Node.js 20 or newer.
- npm.
- Git.
- The trained model files required by the backend.

### 1. Clone the Repository

```bash
git clone https://github.com/Poorna2241/aquavision.git
cd aquavision
```

### 2. Set Up the Backend

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**Windows Git Bash / Linux / macOS:**

```bash
source .venv/bin/activate
```

Install backend dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

Navigate to the backend directory:

```bash
cd backend
```

Start the FastAPI development server:

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

- API Base URL: http://127.0.0.1:8000
- Interactive API Documentation: http://127.0.0.1:8000/docs
- API Health Check: http://127.0.0.1:8000/health

### 3. Set Up the Frontend

Open a new terminal from the project root.

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file inside the `frontend/` directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will normally be available at:

http://localhost:5173

You can now upload a fish image and test AquaVision locally.

## 🔌 API Documentation

AquaVision provides REST API endpoints through FastAPI.

### Health Check

**Endpoint:** `GET /health`

Checks whether the backend service is running.

Example response:

```json
{
  "status": "ok"
}
```

### Fish Identification

**Endpoint:** `POST /predict`

Accepts an image file through multipart form data and returns the predicted fish species and its aquarium care guide.

Example request:

```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -F "file=@path/to/fish.jpg"
```

Example successful response:

```json
{
  "identified": true,
  "species_key": "betta",
  "confidence": 96.42,
  "care_guide": {
    "common_name": "Betta Fish",
    "scientific_name": "Betta splendens",
    "temperament": "Aggressive (especially males)",
    "min_tank_liters": 19,
    "temperature_c": "24–27°C",
    "ph_range": "6.5–7.5",
    "diet": "Carnivore — betta pellets, frozen or freeze-dried bloodworms",
    "tank_mates": "Suitable compatible species",
    "care_tips": "Use gentle filtration and maintain stable warm water."
  }
}
```

### Uncertain Predictions

If the prediction confidence falls below the configured 65% threshold, the API marks the result as unidentified and returns a guidance message instead of providing an accepted species identification.

This helps reduce misleading predictions for images that the model cannot classify confidently.

## 🧠 Machine Learning Pipeline

AquaVision uses **MobileNetV2**, a lightweight convolutional neural network architecture, for image-based fish classification.

The model is developed using transfer learning and fine-tuning with ImageNet-pretrained weights.

### Training Workflow

The machine-learning pipeline includes:

1. Dataset cleaning and validation.
2. Detection and removal of corrupted images.
3. Duplicate and near-duplicate image removal.
4. Training and validation dataset preparation.
5. MobileNetV2 feature extraction and classifier-head training.
6. Fine-tuning of the model.
7. Model evaluation and performance analysis.

### Training the Model

Organize the original dataset into species-specific directories:

```text
data/
└── raw/
    ├── angelfish/
    ├── arowana/
    ├── betta/
    ├── carp_koi/
    ├── freshwater_crayfish/
    ├── discus/
    ├── flowerhorn/
    ├── goldfish/
    ├── gourami/
    ├── guppy/
    ├── oscar/
    └── snakehead/
```

Install the machine-learning dependencies:

```bash
python -m pip install tensorflow-cpu pillow numpy imagehash scikit-learn
```

Run the training pipeline from the project root:

```bash
python ml_pipeline/clean_dataset.py
python ml_pipeline/train.py
python ml_pipeline/evaluate.py
```

The training process generates:

```text
models/
├── aquavision_model.keras
└── class_names.json
```

**Note:** Model training can be computationally intensive. A GPU-enabled environment or cloud notebook may be useful for faster training. Ensure that the TensorFlow/Keras versions used during training and inference are compatible.

## 🌐 Deployment

AquaVision uses a separate frontend and backend deployment architecture.

### Frontend Deployment – Vercel

The React application is deployed using Vercel.

**Live Application:** https://aquavision-two.vercel.app/

To deploy your own frontend:

1. Push the project to GitHub.
2. Sign in to Vercel.
3. Import the AquaVision repository.
4. Select Vite as the framework preset.
5. Set the root directory to `frontend`.
6. Configure the build command as `npm run build`.
7. Set the output directory to `dist`.
8. Configure the `VITE_API_URL` environment variable with your deployed backend URL.
9. Deploy the application.

### Backend Deployment

The FastAPI backend must be deployed separately on a Python-compatible hosting platform.

Possible hosting options include:

- Render
- Railway
- Azure
- A dedicated Python server

Configure the deployed backend's CORS settings to allow requests from your frontend domain.

**Important:** The frontend deployment does not automatically deploy the FastAPI backend. TensorFlow model loading, memory consumption, cold starts, and hosting-provider execution limits should also be considered when choosing a backend hosting environment.

## 🔄 Continuous Integration

AquaVision includes a GitHub Actions workflow to perform automated project checks.

The CI workflow validates:

- Python source-code syntax.
- Consistency between model class names and aquarium care-data keys.
- Frontend dependencies and production build.

These checks help identify common issues before changes are integrated into the main branch.

## 🔐 Configuration and Security

For development and deployment:

- Keep environment variables and private credentials out of Git.
- Use `.env.local` for local frontend configuration.
- Configure the production API URL through Vercel environment variables.
- Restrict backend CORS origins to trusted frontend domains.
- Validate uploaded image files on the backend.
- Avoid exposing sensitive server configuration in frontend code.

Remember that Vite environment variables prefixed with `VITE_` are exposed in the browser bundle and must never contain private secrets.

## ⚠️ Limitations and Disclaimer

- Fish identification results are predictions generated by a machine-learning model and may not always be accurate.
- The classifier is limited to its 12 supported categories.
- The confidence threshold does not guarantee that an accepted prediction is correct.
- Aquarium care recommendations are provided for educational purposes.
- Actual fish-care requirements may vary depending on the specific species, age, health, water conditions, and aquarium environment.
- Always verify important animal-care decisions using reliable aquarium-care resources.

AquaVision should be considered an educational identification and care-support tool, not a substitute for expert aquarium or veterinary advice.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

If you would like to contribute:

1. Fork this repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Implement your changes.
4. Test your changes locally.
5. Commit your changes:

   ```bash
   git commit -m "Add: your feature description"
   ```

6. Push your branch:

   ```bash
   git push origin feature/your-feature
   ```

7. Open a Pull Request against the `main` branch.

---

<p align="center">
  <strong>🐠 AquaVision – Making Aquarium Fish Identification Smarter.</strong>
  <br>
  Built with ❤️ using React, FastAPI, and TensorFlow.
</p>
