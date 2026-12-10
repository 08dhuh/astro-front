# LUMOS

This is the web application of LUMOS (Lab for University of Melbourne Observational Simulations), a hub for undergraduate astronomy lab practicals.

LUMOS consists of three repos:

- astro-front: this repository
- [astro-backend](https://github.com/08dhuh/astro-backend): the backend API
- [astro-data](https://github.com/08dhuh/astro-data): the source data and the database build

All three are needed to run the lab. This README aims to guide you through setting them up from scratch on your local machine. Deploying them on an external server will require extra steps. 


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
```

Run one of these lines in the same terminal. It creates the `.env.local` file that tells the frontend where the backend is:

MacOS/Linux users:
```bash
echo "NEXT_PUBLIC_BACKEND_API_URL=http://127.0.0.1:8000" > .env.local
```

Windows Users(use PowerShell):
```bash
Set-Content .env.local "NEXT_PUBLIC_BACKEND_API_URL=http://127.0.0.1:8000"
```

If you're having trouble with this step, open Notepad, paste the line below, and save it in the `astro-front` folder as `.env.local`. Make sure the extension is not `.txt`.

```
NEXT_PUBLIC_BACKEND_API_URL=http://127.0.0.1:8000
```

Then start the frontend:

```bash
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

## Credits

LUMOS was developed by Doran Huh, Clare Kenyon, and Rachel Webster,, supported by a University of Melbourne Learning and Teaching Initiative (LTI) grant. Inspired by the classic Project CLEA / VIREO astronomy lab exercises.