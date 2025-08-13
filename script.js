const keyboardLayout = [
  ['Esc','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'],
  ['`','1','2','3','4','5','6','7','8','9','0','-','=','Backspace'],
  ['Tab','Q','W','E','R','T','Y','U','I','O','P','[',']','\\'],
  ['Caps Lock','A','S','D','F','G','H','J','K','L',';',"'",'Enter'],
  ['Shift','Z','X','C','V','B','N','M',',','.','/','Shift'],
  ['Ctrl','Win','Alt','Space','Alt','Win','Menu','Ctrl']
];

const keyboard = document.querySelector('.keyboard');
const input = document.getElementById('textInput');

keyboardLayout.forEach(row => {
  const rowDiv = document.createElement('div');
  rowDiv.classList.add('row');

  row.forEach(key => {
    const keyDiv = document.createElement('div');
    keyDiv.classList.add('key');

    // Add class for wide keys
    if (key === 'Backspace' || key === 'Tab' || key === 'Caps Lock' || key === 'Enter' || key === 'Shift') {
      keyDiv.classList.add('wide');
    }
    if (key === 'Space') {
      keyDiv.classList.add('space');
    }

    keyDiv.textContent = key;

    keyDiv.addEventListener('click', () => handleKey(key));
    rowDiv.appendChild(keyDiv);
  });

  keyboard.appendChild(rowDiv);
});

function handleKey(key) {
  if (key === 'Backspace') {
    input.value = input.value.slice(0, -1);
  } else if (key === 'Tab') {
    input.value += '\t';
  } else if (key === 'Enter') {
    input.value += '\n';
  } else if (key === 'Space') {
    input.value += ' ';
  } else if (['Shift', 'Caps Lock', 'Ctrl', 'Alt', 'Win', 'Menu'].includes(key)) {
    // Do nothing or implement later
  } else {
    input.value += key;
  }

}
