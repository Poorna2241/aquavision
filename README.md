# AquaVision

**AquaVision** is a full-stack aquarium fish identification application powered by a TensorFlow deep-learning model. Upload or drag a fish photo into the React interface, and the FastAPI backend identifies the species and returns aquarium care guidance.

<p align="center">
  <img src="frontend/public/aquavision.png" alt="AquaVision" width="180">
</p>

## Features

- Image upload and drag-and-drop support
- MobileNetV2-based 12-class fish species classifier
- Confidence threshold to reject uncertain predictions
- Tank size, temperature, pH, temperament, diet, and tank-mate recommendations
- Responsive React and Vite interface
- FastAPI health and prediction endpoints
- Reusable ML pipeline for cleaning, training, and evaluation
- GitHub Actions checks for Python syntax, care-data consistency, and frontend builds

## Supported Species

Angelfish, Arowana, Betta Fish, Carp/Koi, Freshwater Crayfish, Discus, Flowerhorn Cichlid, Goldfish, Gourami, Guppy, Oscar Fish, and Snakehead.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 8, JavaScript, CSS |
| Backend | Python, FastAPI, Uvicorn |
| ML | TensorFlow/Keras, MobileNetV2 |
| Image processing | Pillow, NumPy |
| Deployment | Vercel frontend; FastAPI backend on a Python-compatible host |
| CI | GitHub Actions |

## How It Works

1. The user uploads an image in the React application.
2. The frontend sends the image to `POST /predict` as multipart form data.
3. FastAPI resizes the image to `224 x 224` pixels and converts it to RGB.
4. The Keras model generates probabilities for the 12 species.
5. Predictions below the `65%` confidence threshold are marked as uncertain.
6. The UI displays the matched care profile from `data/fish_care.json`.

## Project Structure

```text
aquavision/
├── frontend/
│   ├── public/                  # Images and public assets
│   └── src/
│       ├── components/          # Upload and care recommendation components
│       ├── App.jsx
│       └── App.css
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application
│   │   ├── predictor.py         # Model loading and image inference
│   │   └── schemas.py           # API response schemas
│   └── requirements.txt
├── ml_pipeline/
│   ├── clean_dataset.py         # Corruption and duplicate cleanup
│   ├── prepare_data.py
│   ├── train.py                 # MobileNetV2 training and fine-tuning
│   └── evaluate.py
├── models/
│   ├── aquavision_model.keras
│   └── class_names.json
├── data/
│   └── fish_care.json
└── .github/workflows/ci.yml
```

## Local Setup

### Prerequisites

- Python 3.10 or newer
- Node.js 20 or newer
- npm
- The trained model files in `models/`

### 1. Clone the Repository

```bash
git clone https://github.com/Poorna2241/aquavision.git
cd aquavision
```

### 2. Start the Backend

```bash
python -m venv .venv
```

Activate the environment:

**Windows PowerShell**

```powershell
.venv\Scripts\Activate.ps1
```

**Windows Git Bash or Linux/macOS**

```bash
source .venv/bin/activate
```

Install dependencies and start FastAPI:

```bash
python -m pip install -r backend/requirements.txt
cd backend
uvicorn app.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

- API documentation: `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/health`

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will normally start the application at `http://localhost:5173`.

## Frontend Configuration

The frontend uses this environment variable:

```env
VITE_API_URL=https://your-backend-domain.com
```

For local development, create `frontend/.env.local`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

If `VITE_API_URL` is omitted, the frontend defaults to `http://127.0.0.1:8000`.
Do not include a trailing `/` in the configured URL.

## API

### `GET /health`

```json
{
  "status": "ok"
}
```

### `POST /predict`

Send a multipart request with an image file:

```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -F "file=@path/to/fish.jpg"
```

Successful response:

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

Low-confidence responses set `identified` to `false` and include a guidance message.

## Train the Model

Place the original, organized images in `data/raw/<species>/`. Then run:

```bash
python -m pip install tensorflow-cpu pillow numpy imagehash scikit-learn
python ml_pipeline/clean_dataset.py
python ml_pipeline/train.py
python ml_pipeline/evaluate.py
```

Training writes:

- `models/aquavision_model.keras`
- `models/class_names.json`

The cleaning script creates an 80/20 train-validation split and removes corrupted and near-duplicate images. Model training uses MobileNetV2 ImageNet weights, classifier-head training, and fine-tuning.

> Training may require TensorFlow GPU support or a cloud notebook for faster results. The final `.keras` model must remain compatible with the Keras version used by the backend.

## Deploy the Frontend to Vercel

1. Push the project to GitHub.
2. Sign in to Vercel and choose **Add New > Project**.
3. Import the AquaVision GitHub repository.
4. Configure the project:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Add `VITE_API_URL` in **Project Settings > Environment Variables**.
6. Deploy.

Set `VITE_API_URL` to the public HTTPS URL of the deployed FastAPI service. Vite variables are embedded in the browser bundle and must be configured again for preview and production environments.

The backend is not connected to this Vercel frontend by default. Deploy FastAPI separately on a Python-compatible platform such as Render, Railway, Azure, or a dedicated server. If you deploy it on Vercel, you must configure a suitable Python/serverless entry point and account for TensorFlow cold starts and the hosting provider's file, memory, and timeout limits.

For a Vercel deployment, configure CORS on FastAPI to allow the Vercel frontend domain instead of using wildcard origins in production.

## Production Checks

Before deploying changes:

```bash
python -m compileall -q ml_pipeline backend/app

python -c "import json; classes=json.load(open('models/class_names.json')); care=json.load(open('data/fish_care.json')); missing=[c for c in classes if c not in care]; assert not missing, missing"

cd frontend
npm install
npm run lint
npm run build
```

The GitHub Actions workflow in `.github/workflows/ci.yml` performs Python syntax, model/care-data key consistency, and frontend build checks.

## Contributing

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Make and test your changes.
4. Commit with a clear message.
5. Open a pull request against `main`.

## Important Notes

- Predictions are educational and may be incorrect.
- Care values should be verified against aquarium-specific guidance.
- Some aquarium animals have specialized environmental needs.
- Keep API keys and private credentials out of Git.
- Data directories and generated assets may be large or ignored by Git.

## Author

Maintained by [Poorna2241](https://github.com/Poorna2241).
