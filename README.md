# 🎨 ColorMatch

ColorMatch es una aplicación web que analiza los colores de una imagen y genera una paleta de colores. Además, permite seleccionar una prenda y elegir con qué otra prenda se desea combinar para obtener recomendaciones de colores.

El proyecto comenzó como un generador de paletas y evolucionó hacia una herramienta de recomendación de colores aplicada a la vestimenta.

## ✨ Funcionalidades

- 📷 Subida de imágenes desde el dispositivo.
- 🎨 Extracción automática de los colores principales de una imagen.
- 🌈 Generación de una paleta de hasta 5 colores.
- 🔍 Identificación del color predominante.
- 🎯 Generación de armonías de color:
  - Complementario
  - Análogos
  - Tríadico
- 👕 Selección del tipo de prenda analizada.
- 👖 Selección de la prenda con la que se desea combinar.
- 🎨 Recomendaciones de colores según el tipo de prenda.
- 📱 Diseño responsive para desktop, tablet y dispositivos móviles.

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Canvas API
- Git
- GitHub

## 🧠 ¿Cómo funciona?

### 1. Selección de la prenda

El usuario selecciona qué tipo de prenda quiere analizar.

Ejemplos:

- Remera
- Camisa
- Sweater
- Campera
- Chaleco
- Pantalón
- Jean
- Falda
- Short
- Vestido
- Zapatillas

### 2. Subida de la imagen

El usuario carga una imagen desde su dispositivo.

La aplicación utiliza la imagen para obtener información sobre sus colores.

### 3. Extracción de colores

La imagen es procesada mediante la **Canvas API**.

Los píxeles son analizados y los colores se contabilizan según su frecuencia.

A partir de estos datos se obtienen los colores principales de la imagen.

### 4. Análisis del color predominante

El color más frecuente se convierte de RGB a HSL para poder trabajar con diferentes armonías cromáticas.

### 5. Generación de combinaciones

A partir del color predominante se generan diferentes relaciones cromáticas:

- Complementaria
- Análogas
- Tríadica

### 6. Selección de la combinación

El usuario puede seleccionar con qué tipo de prenda quiere combinar la prenda original.

Por ejemplo:

```text
👕 Remera
      ↓
📷 Imagen
      ↓
🎨 Paleta
      ↓
👖 Combinar con Jean
      ↓
🎨 Colores recomendados