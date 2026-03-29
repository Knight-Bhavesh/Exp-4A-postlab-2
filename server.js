const express = require('express');
const path = require('path');
const { faker } = require('@faker-js/faker');

const app = express();
const port = process.env.PORT || 3000;

// Set the view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const students = Array.from({ length: 8 }, (_, index) => ({
  rollno: (1001 + index).toString(),
  name: faker.person.fullName(),
  branch: faker.helpers.arrayElement([
    'Computer Engineering',
    'Mechanical Engineering',
    'Electrical Engineering',
    'Civil Engineering'
  ]),
  year: faker.helpers.arrayElement(['FE', 'SE', 'TE', 'BE']),
  img: faker.image.avatar()
}));

app.get('/', (req, res) => {
  res.send(`Use /student/<rollno> with one of: ${students.map(s => s.rollno).join(', ')}`);
});

app.get('/student/:rollno', (req, res) => {
  const student = students.find(s => s.rollno === req.params.rollno);

  if (!student) {
    return res.status(404).send(`<h2>Student not found for roll no. ${req.params.rollno}</h2><p>Try one of: ${students.map(s => s.rollno).join(', ')}</p>`);
  }

  res.render('profile', { student });
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
