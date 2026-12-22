# MT2-LABEXAM – Campus Canteen Ordering Application

Full Stack Development Lab Examination, Set B.

## Technology
- Node.js
- Express.js
- MongoDB (mongosh or MongoDB Compass)

## Project files
- `expressApp.js` – Part A: Express REST API (Q1–Q4), using a JavaScript array.
- `canteen.mongodb.js` – Part B: MongoDB setup and queries (Q5–Q9).
- `screenshots/` – Save screenshots of testing and query outputs here.

## Part A: Run the Express API

1. Open this project folder in VS Code.
2. Open the terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:5000/` in a browser.

The terminal should show:

```text
Express Server running at http://localhost:5000
```

### Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/` | Canteen welcome HTML |
| GET | `/timings` | Canteen serving hours HTML |
| GET | `/dishes` | All dishes as JSON |
| GET | `/dishes?category=Snacks` | Filter dishes by category |
| GET | `/dishes/:id` | Get one dish |
| POST | `/dishes` | Add a dish |
| PUT | `/dishes/:id` | Update a dish without changing its ID |
| DELETE | `/dishes/:id` | Delete a dish |

Use Postman for POST, PUT and DELETE. For POST/PUT, choose **Body → raw → JSON**.

Sample POST body:

```json
{
  "id": 7,
  "name": "Veg Sandwich",
  "cuisine": "Western",
  "category": "Snacks",
  "price": 65,
  "quantityAvailable": 30
}
```

Note: Part A stores data in memory. Restarting the server resets the dishes to the three initial records.

## Part B: Run MongoDB queries

1. Start MongoDB, if using a local MongoDB installation.
2. Open `mongosh` or MongoDB Compass.
3. Run the commands in `canteen.mongodb.js` in order.
4. Run the initial `insertMany()` setup only once in a fresh database. Re-running it adds duplicate documents.
5. Capture the output of Q5, Q6, Q7, Q8 and Q9.

Part B runs independently from the Express API. Do not connect the Express app to MongoDB for this examination.

## Screenshots to submit

Save screenshots in the `screenshots/` folder:
- Running server in terminal
- `/` and `/timings` HTML pages
- Postman GET all dishes and GET by ID
- Postman POST, PUT and DELETE
- One error response (for example, unknown route or invalid JSON)
- MongoDB output for each query Q5–Q9

## GitHub submission

Create a GitHub repository named `MT2-LABEXAM`, then run:

```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"

git add expressApp.js
git commit -m "Add Express canteen API"

git add canteen.mongodb.js
git commit -m "Add MongoDB queries"

git add README.md screenshots
git commit -m "Add documentation and screenshots"

git branch -M main
git remote add origin https://github.com/USERNAME/MT2-LABEXAM.git
git push -u origin main
```

Replace `USERNAME` with your GitHub username.
