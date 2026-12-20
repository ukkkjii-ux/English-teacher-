
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server ishlamoqda');
});

app.listen(port, () => {
  console.log(`Server ${port}-portda ishga tushdi.`);
});
