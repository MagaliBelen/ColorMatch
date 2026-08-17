const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const imageContainer = document.querySelector(".image-container");
const palette = document.getElementById("palette");
const paletteContainer = document.querySelector(".palette-container");
const garmentSelect = document.getElementById("garmentSelect");
const uploadContainer = document.getElementById("uploadContainer");
const combineContainer = document.getElementById("combineContainer");
const combineSelect = document.getElementById("combineSelect");
const recommendationsContainer =
    document.getElementById("recommendationsContainer");

const recommendations =
    document.getElementById("recommendations");
let colorPrincipalHsl = null;

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) {
        return;
    }

    const imageURL = URL.createObjectURL(file);

    previewImage.src = imageURL;

    imageContainer.style.display = "block";
    combineContainer.style.display = "block";

    recommendationsContainer.style.display = "none";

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
    const colorPrincipal = coloresPrincipales[0][0];

    const partesColor = colorPrincipal.split(",");

    const r = Number(partesColor[0]);
    const g = Number(partesColor[1]);
    const b = Number(partesColor[2]);

    const hsl = rgbToHsl(r, g, b);

    colorPrincipalHsl = hsl;

    console.log("Color principal:", colorPrincipal);
    console.log("HSL:", hsl);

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

function rgbToHsl(r, g, b) {

    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);

    let h;
    let s;
    let l = (max + min) / 2;

    if (max === min) {

        h = 0;
        s = 0;

    } else {

        const diferencia = max - min;

        s = l > 0.5
            ? diferencia / (2 - max - min)
            : diferencia / (max + min);

        switch (max) {

            case r:
                h = ((g - b) / diferencia) + (g < b ? 6 : 0);
                break;

            case g:
                h = ((b - r) / diferencia) + 2;
                break;

            case b:
                h = ((r - g) / diferencia) + 4;
                break;
        }

        h /= 6;
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

function generarCombinaciones(hsl) {

    const h = hsl.h;
    const s = hsl.s;
    const l = hsl.l;

    return {
        complementario: {
            h: (h + 180) % 360,
            s: s,
            l: l
        },

        analogico1: {
            h: (h + 30) % 360,
            s: s,
            l: l
        },

        analogico2: {
            h: (h - 30 + 360) % 360,
            s: s,
            l: l
        },

        triadico: {
            h: (h + 120) % 360,
            s: s,
            l: l
        }
    };
}

function ajustarColorParaVisualizacion(hsl) {

    let s = hsl.s;
    let l = hsl.l;

    // Si el color es casi gris, le damos un poco de saturación
    if (s < 20) {
        s = 40;
    }

    // Evitamos colores demasiado oscuros
    if (l < 25) {
        l = 35;
    }

    // Evitamos colores demasiado claros
    if (l > 80) {
        l = 65;
    }

    return {
        h: hsl.h,
        s: s,
        l: l
    };
}

garmentSelect.addEventListener("change", function () {

    const prendaSeleccionada = garmentSelect.value;

    if (prendaSeleccionada === "") {

        uploadContainer.style.display = "none";
        combineContainer.style.display = "none";

        return;
    }

    uploadContainer.style.display = "block";

    combineContainer.style.display = "none";

    combineSelect.innerHTML = `
        <option value="">Seleccioná una prenda</option>
    `;

    const opciones = prendasParaCombinar[prendaSeleccionada];

    opciones.forEach(function (prenda) {

        const option = document.createElement("option");

        option.value = prenda.toLowerCase();

        option.textContent = prenda;

        combineSelect.appendChild(option);
    });
});

combineSelect.addEventListener("change", function () {

    const prendaParaCombinar = combineSelect.value;

    if (prendaParaCombinar === "") {
        recommendationsContainer.style.display = "none";
        return;
    }

    if (!colorPrincipalHsl) {
        return;
    }

    console.log(
        "Combinando con:",
        prendaParaCombinar
    );

    const coloresBase =
        obtenerColoresBase(prendaParaCombinar);

    console.log(
        "Colores base:",
        coloresBase
    );

    const combinaciones =
        generarCombinaciones(colorPrincipalHsl);

    mostrarRecomendaciones(
        combinaciones,
        coloresBase
    );
});

function hslToHex(h, s, l) {

    s /= 100;
    l /= 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;

    let r;
    let g;
    let b;

    if (h < 60) {
        r = c;
        g = x;
        b = 0;
    } else if (h < 120) {
        r = x;
        g = c;
        b = 0;
    } else if (h < 180) {
        r = 0;
        g = c;
        b = x;
    } else if (h < 240) {
        r = 0;
        g = x;
        b = c;
    } else if (h < 300) {
        r = x;
        g = 0;
        b = c;
    } else {
        r = c;
        g = 0;
        b = x;
    }

    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);

    return rgbToHex(r, g, b);
}
function mostrarRecomendaciones(combinaciones, coloresBase) {

    recommendations.innerHTML = "";

    // Colores específicos de la prenda
    coloresBase.forEach(function (item) {

        const card = document.createElement("div");

        card.classList.add("recommendation-card");

        card.style.backgroundColor = item.hex;

        card.innerHTML = `
            <div class="recommendation-info">

                <div class="recommendation-name">
                    ${item.nombre}
                </div>

                <div class="recommendation-hex">
                    ${item.hex}
                </div>

            </div>
        `;

        recommendations.appendChild(card);
    });

    // Colores según teoría del color
    const tipos = [
        {
            nombre: "Complementario",
            color: combinaciones.complementario
        },
        {
            nombre: "Análogo +",
            color: combinaciones.analogico1
        },
        {
            nombre: "Análogo -",
            color: combinaciones.analogico2
        },
        {
            nombre: "Tríadico",
            color: combinaciones.triadico
        }
    ];
    tipos.forEach(function (item) {

        const color = ajustarColorParaVisualizacion(item.color);

        const hex = hslToHex(
            color.h,
            color.s,
            color.l
        );

        const card = document.createElement("div");

        card.classList.add("recommendation-card");

        card.style.backgroundColor =
            `hsl(${color.h}, ${color.s}%, ${color.l}%)`;

        card.innerHTML = `
            <div class="recommendation-info">

                <div class="recommendation-name">
                    ${item.nombre}
                </div>

                <div class="recommendation-hex">
                    ${hex}
                </div>
            </div>
        `;

        recommendations.appendChild(card);
    });

    recommendationsContainer.style.display = "block";
}

function obtenerColoresBase(prenda) {

    const colores = {

        jean: [
            {
                nombre: "Azul denim",
                hex: "#4F6D8A"
            },
            {
                nombre: "Azul oscuro",
                hex: "#263B52"
            },
            {
                nombre: "Celeste",
                hex: "#A9C4D8"
            },
            {
                nombre: "Blanco",
                hex: "#FFFFFF"
            }
        ],

        pantalon: [
            {
                nombre: "Beige",
                hex: "#D8C3A5"
            },
            {
                nombre: "Blanco",
                hex: "#FFFFFF"
            },
            {
                nombre: "Gris",
                hex: "#808080"
            },
            {
                nombre: "Negro",
                hex: "#222222"
            }
        ],

        falda: [
            {
                nombre: "Blanco",
                hex: "#FFFFFF"
            },
            {
                nombre: "Beige",
                hex: "#D8C3A5"
            },
            {
                nombre: "Gris",
                hex: "#808080"
            },
            {
                nombre: "Negro",
                hex: "#222222"
            }
        ],

        short: [
            {
                nombre: "Blanco",
                hex: "#FFFFFF"
            },
            {
                nombre: "Beige",
                hex: "#D8C3A5"
            },
            {
                nombre: "Denim",
                hex: "#4F6D8A"
            },
            {
                nombre: "Gris",
                hex: "#808080"
            }
        ],

        chaleco: [
            {
                nombre: "Beige",
                hex: "#D8C3A5"
            },
            {
                nombre: "Negro",
                hex: "#222222"
            },
            {
                nombre: "Gris",
                hex: "#808080"
            },
            {
                nombre: "Marrón",
                hex: "#795548"
            }
        ],

        campera: [
            {
                nombre: "Negro",
                hex: "#222222"
            },
            {
                nombre: "Beige",
                hex: "#D8C3A5"
            },
            {
                nombre: "Gris",
                hex: "#808080"
            },
            {
                nombre: "Blanco",
                hex: "#FFFFFF"
            }
        ]
    };

    return colores[prenda] || [];
}

const prendasParaCombinar = {

    remera: [
        "Pantalón",
        "Jean",
        "Falda",
        "Short",
        "Chaleco",
        "Campera",
        "Cualquier prenda"
    ],

    camisa: [
        "Pantalón",
        "Jean",
        "Falda",
        "Short",
        "Sweater",
        "Campera",
        "Cualquier prenda"
    ],

    sweater: [
        "Pantalón",
        "Jean",
        "Falda",
        "Campera",
        "Chaleco",
        "Cualquier prenda"
    ],

    campera: [
        "Remera",
        "Camisa",
        "Sweater",
        "Pantalón",
        "Jean",
        "Falda",
        "Cualquier prenda"
    ],

    chaleco: [
        "Remera",
        "Camisa",
        "Sweater",
        "Pantalón",
        "Jean",
        "Falda",
        "Cualquier prenda"
    ],

    pantalon: [
        "Remera",
        "Camisa",
        "Sweater",
        "Campera",
        "Chaleco",
        "Cualquier prenda"
    ],

    jean: [
        "Remera",
        "Camisa",
        "Sweater",
        "Campera",
        "Chaleco",
        "Cualquier prenda"
    ],

    falda: [
        "Remera",
        "Camisa",
        "Sweater",
        "Campera",
        "Chaleco",
        "Cualquier prenda"
    ],

    short: [
        "Remera",
        "Camisa",
        "Sweater",
        "Campera",
        "Cualquier prenda"
    ],

    vestido: [
        "Campera",
        "Chaleco",
        "Sweater",
        "Cualquier prenda"
    ],

    zapatillas: [
        "Remera",
        "Camisa",
        "Sweater",
        "Pantalón",
        "Jean",
        "Short",
        "Cualquier prenda"
    ],

    otro: [
        "Cualquier prenda"
    ]
};