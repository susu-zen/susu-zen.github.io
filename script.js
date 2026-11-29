'use strict';

const colors = [
  '#ffffff',
  '#fce4ec',
  '#e3f2fd',
  '#e8f5e9',
  '#fff3e0',
  '#ede7f6'
];

let i = 0;

const button = document.getElementById('color-button');

button.addEventListener('click', function() {
  i = (i + 1) % colors.length;
  document.body.style.backgroundColor = colors[i];
});
