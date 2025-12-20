const students = [
  { name: "Karthik", marks: 85 },
  { name: "Ninav", marks: 90 }
];

students.forEach(s => {
  console.log(s.name + " - " + s.marks);
});

const marksList = document.getElementById('marksList');
students.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `${s.name} - ${s.marks}`;
  marksList.appendChild(li);
});
