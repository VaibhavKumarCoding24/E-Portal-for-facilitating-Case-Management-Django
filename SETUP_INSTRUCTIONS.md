# QUICK SETUP GUIDE - Case Management e-Portal

Follow these steps EXACTLY to get the project running on your local machine.

## Step 1: Extract the Project
Extract the downloaded ZIP file to a folder on your computer.

## Step 2: Open Terminal/Command Prompt
- **Windows**: Open Command Prompt or PowerShell in the project folder
- **Mac/Linux**: Open Terminal in the project folder

## Step 3: Create Virtual Environment
Run this command:
\`\`\`bash
python -m venv venv
\`\`\`

If that doesn't work, try:
\`\`\`bash
python3 -m venv venv
\`\`\`

## Step 4: Activate Virtual Environment

**Windows (Command Prompt):**
\`\`\`bash
venv\Scripts\activate
\`\`\`

**Windows (PowerShell):**
\`\`\`bash
venv\Scripts\Activate.ps1
\`\`\`

**Mac/Linux:**
\`\`\`bash
source venv/bin/activate
\`\`\`

You should see `(venv)` appear at the start of your command line.

## Step 5: Install Dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

## Step 6: Create Database Tables (IMPORTANT!)
This is the step that fixes the "no such table" error:

\`\`\`bash
python manage.py migrate
\`\`\`

You should see output like:
\`\`\`
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  Applying cases.0001_initial... OK
  ...
\`\`\`

## Step 7: Create Demo Users (Recommended)
Run this command to create test accounts:

\`\`\`bash
python manage_demo_data.py
\`\`\`

This creates these accounts:
- client@test.com / password123
- lawyer@test.com / password123
- judge@test.com / password123
- staff@test.com / password123
- admin@test.com / password123

## Step 8: Start the Server
\`\`\`bash
python manage.py runserver
\`\`\`

## Step 9: Open in Browser
Go to: http://localhost:8000

Login with any of the demo accounts above.

---

## Troubleshooting

### Problem: "no such table: cases_userprofile"
**Solution:** You skipped Step 6. Run:
\`\`\`bash
python manage.py migrate
\`\`\`

### Problem: "python is not recognized"
**Solution:** Install Python from python.org or use `python3` instead of `python`

### Problem: "pip is not recognized"
**Solution:** After installing Python, run:
\`\`\`bash
python -m pip install -r requirements.txt
\`\`\`

### Problem: Registration not working
**Solution:** Make sure you ran Step 6 (migrate) before trying to register

### Problem: Port 8000 is already in use
**Solution:** Use a different port:
\`\`\`bash
python manage.py runserver 8080
\`\`\`
Then visit: http://localhost:8080

### Problem: Permission denied on Mac/Linux
**Solution:** Add sudo:
\`\`\`bash
sudo python manage.py runserver
\`\`\`

---

## Need to Reset Everything?

If something goes wrong, delete these and start over from Step 6:
\`\`\`bash
rm db.sqlite3  # Mac/Linux
del db.sqlite3  # Windows

python manage.py migrate
python manage_demo_data.py
\`\`\`

---

## Summary of Commands (All Steps)

\`\`\`bash
# Step 1-2: Navigate to project folder
cd path/to/case-portal

# Step 3: Create virtual environment
python -m venv venv

# Step 4: Activate virtual environment
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Step 5: Install dependencies
pip install -r requirements.txt

# Step 6: Create database (CRITICAL!)
python manage.py migrate

# Step 7: Create demo users
python manage_demo_data.py

# Step 8: Start server
python manage.py runserver
\`\`\`

Now go to http://localhost:8000 and login!
