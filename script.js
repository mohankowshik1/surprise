function calculateFLAMES(name1, name2) {
  name1 = name1.toLowerCase().replace(/\s/g, '');
  name2 = name2.toLowerCase().replace(/\s/g, '');

  let combined = name1 + name2;
  let count = 0;

  for (let char of name1) {
    const index = name2.indexOf(char);
    if (index !== -1) {
      name2 = name2.slice(0, index) + name2.slice(index + 1);
    } else {
      count++;
    }
  }

  count += name2.length;

  const flames = ['Friends', 'Love', 'Affection', 'Marriage', 'Enemies', 'Siblings'];
  let index = 0;

  while (flames.length > 1) {
    index = (index + count - 1) % flames.length;
    flames.splice(index, 1);
  }

  return flames[0];
}

window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const yourName = params.get('yourName');
  const partnerName = params.get('partnerName');

  const result = calculateFLAMES(yourName, partnerName);
  document.getElementById('resultTitle').innerText = `💖 ${yourName} + ${partnerName} 💖`;
  document.getElementById('resultText').innerText = `Your relationship is: ${result}! 💞`;
};
