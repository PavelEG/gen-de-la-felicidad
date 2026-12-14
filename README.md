# 🧬 El Gen de la Felicidad (*SLC6A4*) — Página Interactiva de Divulgación

Página web educativa **mobile-first** pensada para estudiantes de secundaria que arman una maqueta física de ADN y escanean un **código QR** desde su celular para descubrir qué gen construyeron y cómo funciona dentro de la célula.

## ✨ ¿Qué incluye?

1. **Doble hélice animada** con la secuencia inicial real del gen humano ***SLC6A4*** (RefSeq `NM_001045` / UniProt `P31645`, cromosoma 17q11.2).
2. **Explorador interactivo de ADN y Laboratorio de Mutaciones**:
   - Al tocar cada par de bases se muestran sus **puentes de hidrógeno** (2 para A–T, 3 para G–C), el codón de ADN, el codón de ARNm y el aminoácido resultante.
   - Los estudiantes pueden **mutar cualquier base** y comprobar en vivo si ocurre una mutación silenciosa, de cambio de sentido o un codón `STOP` prematuro.
   - Incluye el mini-juego **"Empareja el ADN"** basado en la regla de Chargaff.
3. **Viaje celular interactivo (4 etapas)**:
   - **Paso 1 — Núcleo**: el ADN protegido en el cromosoma 17.
   - **Paso 2 — Transcripción**: animación base por base de la ARN polimerasa copiando el ARNm (mostrando el cambio de `T` por `U`).
   - **Paso 3 — Traducción**: el ribosoma leyendo de 3 en 3 letras mientras los ARNt ensamblan la cadena de aminoácidos.
   - **Paso 4 — Sinapsis neuronal**: simulación interactiva de la proteína **SERT** reciclando moléculas de **serotonina**, con un deslizador para cambiar la velocidad de recaptura.
4. **Edición genética con CRISPR/Cas9**:
   - Animación paso a paso donde **Cas9 + ARN guía (sgRNA)** localizan el sitio PAM en *SLC6A4*, realizan un **corte en ambas cadenas (DSB)** y activan la reparación de emergencia (**NHEJ**).
   - Cada clic genera una **mutación aleatoria distinta** (inserciones o deleciones / *indels*, corrimientos del marco de lectura o codones `STOP` prematuros) y compara visualmente la proteína canónica **SERT** frente a la proteína truncada o mal plegada.
5. **Ciencia sin mitos**: explicación clara y rigurosa sobre por qué no existe un único gen de la felicidad y cómo interactúan los genes con el entorno.
6. **Quiz interactivo** (5 preguntas) con retroalimentación inmediata e insignia digital.
7. **Modo Divulgador (⚙️ al pie de página)**: permite personalizar la secuencia (también mediante `?seq=ATGGAGACG...` en la URL) y generar el **código QR** listo para imprimir.

## 🚀 Cómo publicarla en tu GitHub Pages

1. Sube los archivos `index.html`, `styles.css` y `app.js` a un repositorio de GitHub (por ejemplo `gen-de-la-felicidad` o una subcarpeta dentro de tu sitio `tu-usuario.github.io/gen-felicidad/`).
2. En GitHub, ve a **Settings → Pages** y activa GitHub Pages desde la rama `main` (carpeta `/ (root)`).
3. Abre tu URL pública (por ejemplo `https://tu-usuario.github.io/gen-de-la-felicidad/`), haz clic en **⚙️ Modo Divulgador** al final de la página y guarda el **código QR** para imprimirlo junto a tu actividad.

## 🧪 Personalizar con la secuencia exacta de tu maqueta

Si tu maqueta física de ADN usa una secuencia específica, puedes:
- Cambiar `DEFAULT_SEQUENCE` al inicio de `app.js`, **o**
- Agregar `?seq=TU_SECUENCIA` al final de la URL del código QR (por ejemplo: `?seq=ATGGAGACGACGCCCTTG`). La página ajustará automáticamente la hélice, la traducción y las animaciones celulares.
