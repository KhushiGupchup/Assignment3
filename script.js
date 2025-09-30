// Handle box clicks
document.getElementById('redBox').addEventListener('click', function () {
  this.style.backgroundColor = 'red';
  this.style.color = 'white';
});

document.getElementById('blueBox').addEventListener('click', function () {
  this.style.backgroundColor = 'blue';
  this.style.color = 'white';
});

document.getElementById('greenBox').addEventListener('click', function () {
  this.style.backgroundColor = 'green';
  this.style.color = 'white';
});

document.getElementById('yellowBox').addEventListener('click', function () {
  this.style.backgroundColor = 'yellow';
  this.style.color = 'black';
});

// Handle greeting button
document.getElementById('greetButton').addEventListener('click', function () {
  const name = document.getElementById('nameInput').value.trim();
  const greetingElement = document.getElementById('greeting');
  
  if (name) {
    greetingElement.textContent = `Hello, ${name}`;
  } else {
    greetingElement.textContent = 'Hello';
  }
});
