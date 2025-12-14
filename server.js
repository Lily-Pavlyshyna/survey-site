const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

// Головна сторінка з формою
app.get("/", (req, res) => {
  res.send(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Анкета опитування</title>
        </head>
        <body>
            <h2>Опитування студентів</h2>

            <form method="POST" action="/submit">
                <label>Ім’я:</label><br>
                <input type="text" name="name" required><br><br>

                <label>Email:</label><br>
                <input type="email" name="email" required><br><br>

                <label>1. Яку мову програмування ви вивчаєте?</label><br>
                <select name="q1">
                    <option value="JavaScript">JavaScript</option>
                    <option value="Python">Python</option>
                    <option value="PHP">PHP</option>
                </select><br><br>

                <label>2. Скільки годин на тиждень навчаєтесь?</label><br>
                <input type="radio" name="q2" value="1-3" required>1–3<br>
                <input type="radio" name="q2" value="4-6">4–6<br>
                <input type="radio" name="q2" value="7+">7+<br><br>

                <label>3. Що вам найбільше подобається в ІТ?</label><br>
                <textarea name="q3"></textarea><br><br>

                <button type="submit">Надіслати</button>
            </form>
        </body>
        </html>
    `);
});

// Обробка форми
app.post("/submit", (req, res) => {
  const now = new Date();

  const formattedDate = now.toLocaleString("uk-UA");

  const fileDate = now
    .toISOString()
    .replace(/T/, "_")
    .replace(/:/g, "-")
    .split(".")[0];

  const data = {
    name: req.body.name,
    email: req.body.email,
    question1: req.body.q1,
    question2: req.body.q2,
    question3: req.body.q3,
    submitted_at: formattedDate,
  };

  const filePath = path.join(__dirname, "survey", `survey_${fileDate}.json`);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");

  res.send(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Дякуємо</title>
        </head>
        <body>
            <h2>Дякуємо за заповнення анкети!</h2>
            <p>Дата та час заповнення: <strong>${formattedDate}</strong></p>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});
