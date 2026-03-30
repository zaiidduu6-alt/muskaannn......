const lines = [
{ text: "Je tu thodi ghabraja", time: 0 },
{ text: "Meri yaad tanne aajye", time: 2000 },
{ text: "Tu de diye awaaz re main", time: 4000 },
{ text: "Aajyunga", time: 5500 },

{ text: "Todun duniya ki reet re ke", time: 7500 },
{ text: "Haar re ke jeet manne", time: 9500 },
{ text: "Chahiye teri preet", time: 11500 },
{ text: "Main nibha jayunga", time: 13000 },

{ text: "Dekh bawla bana gayi manne", time: 15000 },
{ text: "Likhna sikha gayi haye", time: 17000 },
{ text: "Noch-noch kha gayi", time: 19000 },
{ text: "Teri bairan judayi manne", time: 20500 },

{ text: "Geeta mein gayi kade", time: 22500 },
{ text: "Chhaati ke lagayi manne", time: 24500 },
{ text: "Jit bhi gaya re", time: 26500 },
{ text: "Teri yaad khadi payi manne", time: 28500 }
];

let output = document.getElementById("output");

async function typeLine(line) {
  for (let char of line) {
    output.innerHTML += char;
    await new Promise(r => setTimeout(r, 40));
  }
  output.innerHTML += "\n";
}

function startTyping() {
  output.innerHTML = ">>> Playing for Muskaann ❤️\n\n";

  lines.forEach(item => {
    setTimeout(() => {
      typeLine(item.text);
    }, item.time);
  });
}

function startAll() {
  let song = document.getElementById("mysong");
  song.play(); // 🎧 SONG PLAY

  startTyping(); // 💚 TEXT START
}