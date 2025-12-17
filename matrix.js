const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

// Ajuste de resolução
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Caracteres estilo Matrix
const chars =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ" +
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const fontSize = 14;
const columns = canvas.width / fontSize;

// Posição Y de cada coluna
const drops = Array(Math.floor(columns)).fill(0);

function draw() {
  // Fundo com transparência para rastro
  ctx.fillStyle = "rgba(0, 0, 0, 0.03)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = chars.charAt(
      Math.floor(Math.random() * chars.length)
    );

    // Cabeça mais clara
    ctx.fillStyle = "#CCFFCC";
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    // Corpo da coluna
    ctx.fillStyle = "#00FF41";
    ctx.fillText(text, i * fontSize, drops[i] * fontSize + fontSize);

    // Reinício aleatório da coluna
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(draw, 25);

// Ajustar ao redimensionar
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
