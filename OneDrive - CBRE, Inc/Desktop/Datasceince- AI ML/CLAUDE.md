# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a personal learning repository with two main areas:

- **`Complete-Data-Science-With-Machine-Learning-And-NLP-2024/`** — Udemy course materials by Krish Naik covering ML, NLP, and MLOps (215+ lectures). Organized into 27 numbered modules, each with `Practicals/`, `Projects/`, and `Handwritten Notes/` subdirectories.
- **`Practice/`** — Personal Python fundamentals notebooks (variables, data types, conditionals, etc.).

## Environment Setup

```powershell
# Activate virtual environment (Windows)
.\Practice\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r Practice\requirements.txt
```

## Running Notebooks

```powershell
# Launch JupyterLab
jupyter lab

# Launch classic Jupyter
jupyter notebook

# Run a notebook non-interactively
jupyter nbconvert --to notebook --execute "path\to\notebook.ipynb"
```

## Key Dependencies

| Category | Libraries |
|---|---|
| Core | numpy, pandas, scipy |
| ML | scikit-learn, xgboost, lightgbm |
| Deep Learning | torch, tensorflow/keras |
| Visualization | matplotlib, seaborn, plotly |
| MLOps | mlflow, bentoml, dvc |
| Utilities | tqdm, python-dotenv, sqlalchemy, pyarrow |

## Course Module Structure

Modules follow a consistent pattern — numbered folders under `Complete-Data-Science-With-Machine-Learning-And-NLP-2024/`:

- `2–9`: Supervised learning (regression, classification, SVM, Naive Bayes, KNN)
- `10–14`: Tree-based models (Decision Trees, Random Forest, AdaBoost, GBM, XGBoost)
- `15–21`: Unsupervised learning (PCA, K-Means, Hierarchical, DBSCAN, Anomaly Detection)
- `22–25`: MLOps (Docker, Git/GitHub, End-to-End Projects, MLflow/DVC/BentoML)
- `26`: NLP (tokenization, TF-IDF, Word2Vec; projects: Spam Classifier, Kindle Sentiment)
- `27`: Deep Learning bonus (CNNs, optimizers, activation functions)

## MLOps Tools (Module 25)

**MLflow** — experiment tracking:
```python
import mlflow
mlflow.set_experiment("experiment-name")
with mlflow.start_run():
    mlflow.log_param("key", value)
    mlflow.log_metric("accuracy", score)
    mlflow.sklearn.log_model(model, "model")
```

**BentoML** — model serving (see `25-.../Bentoml/Project/`):
```powershell
# Train and save model
python train.py
# Run service locally
bentoml serve service.py:svc --reload
# Run tests
python test.py
```

**DVC** — data versioning (module 25 DVC subdirectory):
```powershell
dvc init
dvc add data/dataset.csv
dvc push
```

## End-to-End Projects (Module 24)

Two deployment projects are included as zips:
- `AWS-CI-CD-Projects-main.zip` — AWS CI/CD pipeline with GitHub Actions
- `Student-Performance-Azure-deployment-main.zip` — Azure deployment example

Both follow the pattern: data ingestion → transformation → model training → Flask API → cloud deployment.

## Datasets

CSV datasets live alongside their respective module practicals. Common ones:
- Algerian Forest Fires, Height-Weight, Travel, Car Dekho, Healthcare (regression/classification)
- Kindle Reviews (NLP sentiment analysis)
