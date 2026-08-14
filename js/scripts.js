const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const imageContainer = document.querySelector(".image-container");
const palette = document.getElementById("palette");
const paletteContainer = document.querySelector(".palette-container");

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) {
        return;
    }

    const imageURL = URL.createObjectURL(file);

    previewImage.src = imageURL;

    imageContainer.style.display = "block";

    previewImage.onload = function () {
        analizarImagen();
    };
});


function analizarImagen() {

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const tamaño = 100;

    canvas.width = tamaño;
    canvas.height = tamaño;

    ctx.drawImage(
        previewImage,
        0,
        0,
        tamaño,
        tamaño
    );

    const imageData = ctx.getImageData(
        0,
        0,
        tamaño,
        tamaño
    );

    const colores = {};

    // Contar colores
    for (let i = 0; i < imageData.data.length; i += 4) {

        const r = imageData.data[i];
        const g = imageData.data[i + 1];
        const b = imageData.data[i + 2];

        const color = `${r},${g},${b}`;

        if (colores[color]) {
            colores[color]++;
        } else {
            colores[color] = 1;
        }
    }

    // Convertir el objeto en un array
    const coloresOrdenados = Object.entries(colores);

    // Ordenar de mayor a menor cantidad
    coloresOrdenados.sort(function (a, b) {
        return b[1] - a[1];
    });

    // Obtener los primeros 5
    const coloresPrincipales = coloresOrdenados.slice(0, 5);

    palette.innerHTML = "";

coloresPrincipales.forEach(function (item) {

    const rgb = item[0];

    const partes = rgb.split(",");

    const r = Number(partes[0]);
    const g = Number(partes[1]);
    const b = Number(partes[2]);

    const hex = rgbToHex(r, g, b);

    const colorCard = document.createElement("div");

    colorCard.classList.add("color-card");

    colorCard.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    colorCard.innerHTML = `
        <div class="color-info">
            ${hex}
        </div>
    `;

    palette.appendChild(colorCard);
});

paletteContainer.style.display = "block";

    console.log("Colores principales:");
    console.log(coloresPrincipales);
}

function rgbToHex(r, g, b) {

    return "#" + [r, g, b]
        .map(function (valor) {
            return valor.toString(16).padStart(2, "0");
        })
        .join("");
}