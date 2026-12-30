const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

function serveHtml(res, fileName, status = 200) {
  const filePath = path.join(__dirname, 'views', fileName);

  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Internal Server Error');
    }
    res.status(status).type('html').send(html);
  });
}

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => serveHtml(res, 'index.html'));
app.get('/about', (req, res) => serveHtml(res, 'about.html'));
app.get('/contact', (req, res) => serveHtml(res, 'contact.html'));

app.use((req, res) => serveHtml(res, '404.html', 404));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});