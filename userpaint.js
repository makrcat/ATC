

const colors = [
  "#000000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080", "#808040", "#004040",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff", "#ffff80", "#00ff80"
];
const main = document.getElementById("primary");
const palette = document.getElementById("grid");

let currentColor = colors[0];

for (const color of colors) {
  const button = document.createElement("button");
  button.className = "swatch";
  button.style.backgroundColor = color;
  button.setAttribute("aria-label", color);

  button.onclick = () => {
    currentColor = color;
    main.style.backgroundColor = color;
    main.setAttribute("aria-label", color);
  };

  palette.appendChild(button);
}

