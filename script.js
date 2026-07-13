const text = [
  "NX CAD Designer",
  "Reverse Engineer",
  "Mould Designer",
  "3D Product Designer"
];

let index = 0;
let char = 0;
let current = "";
let isDeleting = false;

function type() {
  current = text[index];

  if (!isDeleting) {
    document.getElementById("typing").textContent =
      current.substring(0, char++);
  } else {
    document.getElementById("typing").textContent =
      current.substring(0, char--);
  }

  let speed = isDeleting ? 60 : 120;

  if (!isDeleting && char === current.length + 1) {
    speed = 1500;
    isDeleting = true;
  }

  if (isDeleting && char === 0) {
    isDeleting = false;
    index++;
    if (index === text.length) index = 0;
  }

  setTimeout(type, speed);
}

type();