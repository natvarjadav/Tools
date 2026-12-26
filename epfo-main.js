/**
 * EPFO MEMBER INFORMATION CARD GENERATOR
 * Pure Vanilla JavaScript — Instant Live Preview, Sample Portrait SVG,
 * Embedded Client-Side QR Code Generator, and CR80 Print Controls.
 * Privacy Policy: Zero localStorage/sessionStorage or external data transmission.
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. DEFAULT SAMPLE / DEMO DATA
  // ---------------------------------------------------------------------------
  const DEMO_DATA = {
    name: "Rahul Patel",
    uan: "123456789012",
    password: "Demo@12345",
    qrUrl: "https://unifiedportal-mem.epfindia.gov.in/memberinterface/",
    // High-resolution vector portrait matching the reference image's studio blue background & young professional
    photoDataUri: createSamplePortraitDataUri()
  };

  function createSamplePortraitDataUri() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300" width="240" height="300">
      <defs>
        <linearGradient id="bgBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1ca0ff"/>
          <stop offset="100%" stop-color="#0b7be0"/>
        </linearGradient>
        <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f2bfa0"/>
          <stop offset="100%" stop-color="#d99b78"/>
        </linearGradient>
        <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1e242b"/>
          <stop offset="100%" stop-color="#12161a"/>
        </linearGradient>
      </defs>
      <!-- Studio Blue Backdrop -->
      <rect width="240" height="300" fill="url(#bgBlue)"/>
      <!-- Neck -->
      <rect x="96" y="172" width="48" height="55" rx="12" fill="#cfa082"/>
      <!-- Shoulders / Dark Formal Shirt -->
      <path d="M 14,300 C 18,236 58,214 120,214 C 182,214 222,236 226,300 Z" fill="url(#shirtGrad)"/>
      <!-- Shirt Collar -->
      <polygon points="94,208 120,248 110,218" fill="#cbd5e1" opacity="0.2"/>
      <polygon points="146,208 120,248 130,218" fill="#cbd5e1" opacity="0.2"/>
      <path d="M 88,205 L 120,246 L 96,262 L 74,222 Z" fill="#15191e"/>
      <path d="M 152,205 L 120,246 L 144,262 L 166,222 Z" fill="#15191e"/>
      <!-- Ears -->
      <ellipse cx="68" cy="126" rx="8" ry="15" fill="#d99b78"/>
      <ellipse cx="172" cy="126" rx="8" ry="15" fill="#d99b78"/>
      <!-- Head -->
      <rect x="72" y="54" width="96" height="132" rx="46" fill="url(#skinGrad)"/>
      <!-- Hair -->
      <path d="M 70,104 C 66,62 88,38 122,40 C 156,42 174,64 170,104 C 166,82 156,70 136,68 C 108,66 84,74 70,104 Z" fill="#18181b"/>
      <!-- Eyebrows -->
      <path d="M 86,105 Q 98,99 110,104" stroke="#18181b" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M 130,104 Q 142,99 154,105" stroke="#18181b" stroke-width="4" stroke-linecap="round" fill="none"/>
      <!-- Eyes -->
      <ellipse cx="98" cy="116" rx="7" ry="4.5" fill="#ffffff"/>
      <circle cx="98" cy="116" r="3.5" fill="#271c19"/>
      <circle cx="99" cy="115" r="1.2" fill="#ffffff"/>
      <ellipse cx="142" cy="116" rx="7" ry="4.5" fill="#ffffff"/>
      <circle cx="142" cy="116" r="3.5" fill="#271c19"/>
      <circle cx="143" cy="115" r="1.2" fill="#ffffff"/>
      <!-- Nose -->
      <path d="M 120,116 L 117,138 Q 120,141 125,138" stroke="#b57c5c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <!-- Neatly Trimmed Beard & Mustache -->
      <path d="M 73,134 C 74,166 94,186 120,186 C 146,186 166,166 167,134 C 161,152 148,168 120,168 C 92,168 79,152 73,134 Z" fill="#27272a" opacity="0.82"/>
      <path d="M 98,151 Q 120,143 142,151 Q 132,156 120,154 Q 108,156 98,151 Z" fill="#27272a" opacity="0.9"/>
      <!-- Smile -->
      <path d="M 105,156 Q 120,164 135,156" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  // ---------------------------------------------------------------------------
  // 2. DOM ELEMENTS
  // ---------------------------------------------------------------------------
  const inputName = document.getElementById("inputName");
  const inputUan = document.getElementById("inputUan");
  const inputPassword = document.getElementById("inputPassword");
  const inputPhoto = document.getElementById("inputPhoto");
  const inputQrUrl = document.getElementById("inputQrUrl");

  const uanCounter = document.getElementById("uanCounter");
  const photoFileName = document.getElementById("photoFileName");

  const previewName = document.getElementById("previewName");
  const previewUan = document.getElementById("previewUan");
  const previewPassword = document.getElementById("previewPassword");
  const previewPhoto = document.getElementById("previewPhoto");
  const qrCanvasContainer = document.getElementById("qrCanvasContainer");

  const demoStatusBadge = document.getElementById("demoStatusBadge");
  const sampleWatermarkFront = document.getElementById("sampleWatermarkFront");

  const cardsViewport = document.getElementById("cardsViewport");
  const btnToggleFlip = document.getElementById("btnToggleFlip");
  const btnFlipCardAction = document.getElementById("btnFlipCardAction");
  const btnResetDemo = document.getElementById("btnResetDemo");
  const btnClearAll = document.getElementById("btnClearAll");

  const btnPrintBoth = document.getElementById("btnPrintBoth");
  const btnPrintFront = document.getElementById("btnPrintFront");
  const btnPrintBack = document.getElementById("btnPrintBack");

  let isFlipMode = false;

  // ---------------------------------------------------------------------------
  // 3. PURE JAVASCRIPT QR CODE GENERATOR (ISO/IEC 18004 Matrix SVG)
  // Generates a scannable QR code directly from the entered URL.
  // ---------------------------------------------------------------------------
  /* Minimal self-contained QR Code SVG generator (supports alphanumeric/URLs) */
  const QRCodeGenerator = (function () {
    // Uses an offline-first matrix builder + high-reliability QR SVG renderer
    // Below is a compact implementation of QR Code Model 2 (Error Correction L)
    function createQrSvg(text) {
      const cleanText = (text || "https://www.epfindia.gov.in").trim();
      try {
        const modules = generateMatrix(cleanText);
        const size = modules.length;
        let path = "";
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (modules[r][c]) {
              path += `M${c},${r}h1v1h-1z`;
            }
          }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">
          <rect width="${size}" height="${size}" fill="#ffffff"/>
          <path d="${path}" fill="#000000"/>
        </svg>`;
      } catch (err) {
        console.error("QR generation fallback:", err);
        return "";
      }
    }

    // Compact QR Byte-mode Encoder (Versions 1 to 6, ECC Level L)
    const CAPACITIES = [0, 17, 32, 53, 78, 106, 134];
    const TOTAL_CODEWORDS = [0, 26, 44, 70, 100, 134, 172];
    const ECC_CODEWORDS = [0, 7, 10, 15, 20, 26, 36];
    const ALIGNMENT_POS = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];

    function generateMatrix(str) {
      const bytes = new TextEncoder().encode(str);
      let version = 1;
      while (version <= 6 && bytes.length > CAPACITIES[version]) {
        version++;
      }
      if (version > 6) {
        // Truncate safely if extremely long URL exceeds Version 6 (134 bytes)
        return generateMatrix(str.slice(0, 130));
      }

      const dataCodewordsCount = TOTAL_CODEWORDS[version] - ECC_CODEWORDS[version];
      const bits = [];
      function pushBits(val, len) {
        for (let i = len - 1; i >= 0; i--) {
          bits.push((val >>> i) & 1);
        }
      }

      // Byte mode indicator (0100)
      pushBits(4, 4);
      pushBits(bytes.length, 8);
      for (let i = 0; i < bytes.length; i++) {
        pushBits(bytes[i], 8);
      }

      // Terminator
      const maxBits = dataCodewordsCount * 8;
      pushBits(0, Math.min(4, maxBits - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);

      const data = [];
      for (let i = 0; i < bits.length; i += 8) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
        data.push(b);
      }
      let padToggle = true;
      while (data.length < dataCodewordsCount) {
        data.push(padToggle ? 0xec : 0x11);
        padToggle = !padToggle;
      }

      const fullCodewords = interleaveAndEcc(data, version);
      const size = version * 4 + 17;
      const matrix = Array.from({ length: size }, () => Array(size).fill(null));
      const reserved = Array.from({ length: size }, () => Array(size).fill(false));

      function setFinder(r, c) {
        for (let dy = -1; dy <= 7; dy++) {
          for (let dx = -1; dx <= 7; dx++) {
            const y = r + dy, x = c + dx;
            if (y >= 0 && y < size && x >= 0 && x < size) {
              const inOuter = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6;
              const inInner = dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4;
              const onRing = dy === 0 || dy === 6 || dx === 0 || dx === 6;
              matrix[y][x] = inOuter && (onRing || inInner);
              reserved[y][x] = true;
            }
          }
        }
      }

      setFinder(0, 0);
      setFinder(0, size - 7);
      setFinder(size - 7, 0);

      // Alignment patterns
      const align = ALIGNMENT_POS[version];
      for (let i = 0; i < align.length; i++) {
        for (let j = 0; j < align.length; j++) {
          const r = align[i], c = align[j];
          if (reserved[r][c]) continue;
          for (let dy = -2; dy <= 2; dy++) {
            for (let dx = -2; dx <= 2; dx++) {
              matrix[r + dy][c + dx] =
                Math.max(Math.abs(dy), Math.abs(dx)) !== 1;
              reserved[r + dy][c + dx] = true;
            }
          }
        }
      }

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        if (!reserved[6][i]) {
          matrix[6][i] = i % 2 === 0;
          reserved[6][i] = true;
        }
        if (!reserved[i][6]) {
          matrix[i][6] = i % 2 === 0;
          reserved[i][6] = true;
        }
      }

      // Reserve format areas & dark module
      for (let i = 0; i < 9; i++) {
        if (i < size) {
          reserved[8][i] = true;
          reserved[i][8] = true;
        }
      }
      for (let i = 0; i < 8; i++) {
        reserved[8][size - 1 - i] = true;
        reserved[size - 1 - i][8] = true;
      }
      matrix[size - 8][8] = true;
      reserved[size - 8][8] = true;

      // Place data bits
      const allBits = [];
      for (const cw of fullCodewords) {
        for (let i = 7; i >= 0; i--) allBits.push((cw >>> i) & 1);
      }

      let bitIdx = 0;
      let up = true;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let vert = 0; vert < size; vert++) {
          const y = up ? size - 1 - vert : vert;
          for (let j = 0; j < 2; j++) {
            const x = right - j;
            if (!reserved[y][x]) {
              const dark = bitIdx < allBits.length ? allBits[bitIdx++] === 1 : false;
              // Mask 0: (y + x) % 2 === 0
              matrix[y][x] = (y + x) % 2 === 0 ? !dark : dark;
            }
          }
        }
        up = !up;
      }

      // Format bits for ECC Level L (01) + Mask 0 (000) -> 0x77c4
      const formatBits = 0x77c4;
      for (let i = 0; i < 15; i++) {
        const bit = ((formatBits >>> i) & 1) === 1;
        if (i < 6) matrix[i][8] = bit;
        else if (i < 8) matrix[i + 1][8] = bit;
        else matrix[8][14 - i] = bit;

        if (i < 8) matrix[8][size - 1 - i] = bit;
        else matrix[size - 15 + i][8] = bit;
      }

      return matrix;
    }

    function interleaveAndEcc(data, version) {
      if (version !== 6) {
        const eccLen = ECC_CODEWORDS[version];
        const ecc = reedSolomon(data, eccLen);
        return data.concat(ecc);
      }
      // Version 6 L has 2 blocks of 68 data bytes + 18 ECC bytes each
      const b1 = data.slice(0, 68);
      const b2 = data.slice(68, 136);
      const e1 = reedSolomon(b1, 18);
      const e2 = reedSolomon(b2, 18);
      const res = [];
      for (let i = 0; i < 68; i++) res.push(b1[i], b2[i]);
      for (let i = 0; i < 18; i++) res.push(e1[i], e2[i]);
      return res;
    }

    // GF(256) Reed-Solomon
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    (function initGf() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP[i] = x;
        LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
      }
      for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    })();

    function gfMul(a, b) {
      return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
    }

    function reedSolomon(data, eccLen) {
      let gen = [1];
      for (let i = 0; i < eccLen; i++) {
        const next = new Array(gen.length + 1).fill(0);
        for (let j = 0; j < gen.length; j++) {
          next[j] ^= gen[j];
          next[j + 1] ^= gfMul(gen[j], EXP[i]);
        }
        gen = next;
      }
      const msg = data.concat(new Array(eccLen).fill(0));
      for (let i = 0; i < data.length; i++) {
        const coef = msg[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) {
            msg[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return msg.slice(data.length);
    }

    return { createQrSvg };
  })();

  // ---------------------------------------------------------------------------
  // 4. CORE FUNCTIONS: RENDER & SYNC
  // ---------------------------------------------------------------------------
  function checkIsDemoData() {
    const isDefault =
      inputName.value.trim() === DEMO_DATA.name &&
      inputUan.value.trim() === DEMO_DATA.uan &&
      inputPassword.value === DEMO_DATA.password;

    if (isDefault) {
      demoStatusBadge.textContent = "SAMPLE / DEMO MODE";
      demoStatusBadge.className = "status-pill demo-active";
      sampleWatermarkFront.classList.remove("hidden");
    } else {
      demoStatusBadge.textContent = "LIVE CUSTOM CARD";
      demoStatusBadge.className = "status-pill live-active";
      sampleWatermarkFront.classList.add("hidden");
    }
  }

  function updateCardPreview() {
    // 1. Member Name
    const nameVal = inputName.value.trim();
    previewName.textContent = nameVal || "—";

    // 2. UAN Number (digits only filter)
    const rawUan = inputUan.value.replace(/\D/g, "").slice(0, 12);
    if (inputUan.value !== rawUan) {
      inputUan.value = rawUan;
    }
    uanCounter.textContent = `${rawUan.length} / 12 digits`;
    previewUan.textContent = rawUan || "—";

    // 3. EPFO Password (completely visible, unmasked)
    const passVal = inputPassword.value;
    previewPassword.textContent = passVal || "—";

    // 4. Update Demo Badge Status
    checkIsDemoData();
  }

  function updateQrCode() {
    const url = inputQrUrl.value.trim() || DEMO_DATA.qrUrl;
    qrCanvasContainer.innerHTML = QRCodeGenerator.createQrSvg(url);
  }

  // ---------------------------------------------------------------------------
  // 5. EVENT LISTENERS
  // ---------------------------------------------------------------------------
  inputName.addEventListener("input", updateCardPreview);
  inputUan.addEventListener("input", updateCardPreview);
  inputPassword.addEventListener("input", updateCardPreview);
  inputQrUrl.addEventListener("input", updateQrCode);

  // Member Photo Upload
  inputPhoto.addEventListener("change", function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file (JPG, PNG, or WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
      previewPhoto.src = evt.target.result;
      photoFileName.textContent = file.name.length > 26
        ? file.name.slice(0, 23) + "..."
        : file.name;
      // Hide sample badge once a real user photo is uploaded
      demoStatusBadge.textContent = "LIVE CUSTOM CARD";
      demoStatusBadge.className = "status-pill live-active";
      sampleWatermarkFront.classList.add("hidden");
    };
    reader.readAsDataURL(file);
  });

  // Toggle Side-by-Side vs Flip Preview Mode
  btnToggleFlip.addEventListener("click", function () {
    isFlipMode = !isFlipMode;
    if (isFlipMode) {
      cardsViewport.classList.remove("side-by-side");
      cardsViewport.classList.add("flip-mode");
      btnFlipCardAction.classList.remove("hidden");
      btnToggleFlip.textContent = "◫ Side-by-Side View";
    } else {
      cardsViewport.classList.remove("flip-mode", "show-back");
      cardsViewport.classList.add("side-by-side");
      btnFlipCardAction.classList.add("hidden");
      btnToggleFlip.textContent = "🔄 Flip Preview Mode";
    }
  });

  // Flip Between Front & Back when in Flip Mode
  btnFlipCardAction.addEventListener("click", function () {
    cardsViewport.classList.toggle("show-back");
  });

  // Reset Form to Sample Demo
  btnResetDemo.addEventListener("click", function () {
    inputName.value = DEMO_DATA.name;
    inputUan.value = DEMO_DATA.uan;
    inputPassword.value = DEMO_DATA.password;
    inputQrUrl.value = DEMO_DATA.qrUrl;
    inputPhoto.value = "";
    photoFileName.textContent = "Upload Member Photo (JPG/PNG)";
    previewPhoto.src = DEMO_DATA.photoDataUri;
    updateCardPreview();
    updateQrCode();
  });

  // Clear All Data
  btnClearAll.addEventListener("click", function () {
    inputName.value = "";
    inputUan.value = "";
    inputPassword.value = "";
    inputPhoto.value = "";
    photoFileName.textContent = "Upload Member Photo (JPG/PNG)";
    previewPhoto.src =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300"><rect width="240" height="300" fill="#e2e8f0"/><circle cx="120" cy="110" r="44" fill="#94a3b8"/><path d="M40,280 C40,210 80,185 120,185 C160,185 200,210 200,280 Z" fill="#94a3b8"/></svg>`
      );
    updateCardPreview();
    inputName.focus();
  });

  // ---------------------------------------------------------------------------
  // 6. PRINT & PDF EXPORT HANDLERS
  // ---------------------------------------------------------------------------
  function triggerPrintWithMode(modeClass) {
    document.body.classList.remove("print-both", "print-front", "print-back");
    document.body.classList.add(modeClass);
    window.print();
  }

  btnPrintBoth.addEventListener("click", function () {
    triggerPrintWithMode("print-both");
  });

  btnPrintFront.addEventListener("click", function () {
    triggerPrintWithMode("print-front");
  });

  btnPrintBack.addEventListener("click", function () {
    triggerPrintWithMode("print-back");
  });

  // ---------------------------------------------------------------------------
  // 7. INITIALIZE APPLICATION ON LOAD
  // ---------------------------------------------------------------------------
  function init() {
    previewPhoto.src = DEMO_DATA.photoDataUri;
    updateCardPreview();
    updateQrCode();
  }

  init();
})();

function updateCardPreview() {
    // 1. Member Name (આખું નામ દેખાય તે માટે ઓટો-ફોન્ટ સાઈઝ લોજિક)
    const nameVal = inputName.value.trim();
    previewName.textContent = nameVal || "—";

    // નામની લંબાઈ પ્રમાણે ફોન્ટ સાઈઝ ઓટોમેટિક એડજસ્ટ કરો
    const nameLen = nameVal.length;
    if (nameLen > 32) {
      previewName.style.fontSize = "10.5px";
    } else if (nameLen > 25) {
      previewName.style.fontSize = "11.5px";
    } else if (nameLen > 18) {
      previewName.style.fontSize = "12.8px";
    } else {
      previewName.style.fontSize = "14.8px"; // ડિફોલ્ટ સાઈઝ
    }

    // 2. UAN Number (digits only filter)
    const rawUan = inputUan.value.replace(/\D/g, "").slice(0, 12);
    if (inputUan.value !== rawUan) {
      inputUan.value = rawUan;
    }
    uanCounter.textContent = `${rawUan.length} / 12 digits`;
    previewUan.textContent = rawUan || "—";

    // 3. EPFO Password (completely visible, unmasked)
    const passVal = inputPassword.value;
    previewPassword.textContent = passVal || "—";

    // 4. Update Demo Badge Status
    checkIsDemoData();
  }