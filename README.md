This is the web application of the Astro Lab, the Interactive Astro Practical Hub.

The Astro Lab consists of three repos:

- astro-front: this repository
- [astro-backend](https://github.com/08dhuh/astro-backend): the backend API
- [astro-data](https://github.com/08dhuh/astro-data): the source data and the database build

All three are needed to run the lab. This README aims to guide you through setting them up from scratch. 


## Requirements

- [git](https://git-scm.com/downloads)
- [Python](https://www.python.org/downloads/) >= 3.13
- [Poetry](https://python-poetry.org/docs/#installation) >= 2.0
- [Node.js](https://nodejs.org/) >= 22


To check installation, run the following commands in your terminal:

MacOS users:
```bash
git --version
python3 --version
poetry --version
node --version
```

Windows Users(use PowerShell):
```bash
git --version
python --version
poetry --version
node --version
```


## Setting up the lab

### 1. Get the three repos

```bash
mkdir astro-lab
cd astro-lab
git clone https://github.com/08dhuh/astro-data.git
git clone https://github.com/08dhuh/astro-backend.git
git clone https://github.com/08dhuh/astro-front.git
```

Ensure all three folders sit at the same level, with these names:

```
astro-lab/
    astro-data/
    astro-backend/
    astro-front/
```


### 2. Build the database

```bash
cd astro-data
poetry install
poetry run python init_db.py
```

If successful, the `Hubble redshift data population successful.` message will appear in your terminal.


### 3. Start the backend

```bash
cd ../astro-backend
poetry install
poetry run uvicorn app.main:app
```

You must leave this terminal open.


### 4. Start the frontend

Open a second terminal and go to the `astro-lab` folder again. Then:

```bash
cd astro-front
npm install
cp .env.example .env.local
npm run dev
```

Please check for the `Ready` message in your terminal, and leave this terminal open.

### 5. Open the lab

In your browser, go to the following address:

```
http://localhost:3000
```

Select an exercise from the dropdown to get started.

---

## Note

To stop the lab, press `Ctrl + C` in both terminals.

To start it again later, run the following commands in separate terminals:

```bash
cd astro-lab/astro-backend
poetry run uvicorn app.main:app
```

```bash
cd astro-lab/astro-front
npm run dev
```

To update, run `git pull` in each updated folder, then build the database again and restart: 


```bash
cd astro-lab/astro-data
poetry install
poetry run python init_db.py --fresh
```