// Severed Cotton — datos de las prendas.
// Para agregar o editar una prenda: copiá un bloque y cambiá los valores.
// stock: "ok" | "sin-stock" | "preventa"
// medidas: filas { talle, ancho, largo, nota? } — medidas en cm, prenda plana (ancho de axila a axila x largo).
// tienda: link directo al producto en empretienda.

const TIENDA = "https://severedcotton.empretienda.com.ar";
const IMG = "https://d22fxaf9t8d39k.cloudfront.net";

const PRODUCTS = [
  {
    id: "suffocation-preventa",
    title: "SUFFOCATION - AND JESUS WEPT",
    tag: "PREVENTA",
    category: "preventa",
    stock: "preventa",
    price: 24000,
    priceTransfer: 20400,
    images: [`${IMG}/796dec08210fb276be507e4befcfb6f2b01323f313e4e1fda729581dbd0c08d2470963.png`],
    description: [
      "Serigrafía en pecho y espalda. Remeras gruesas de 205g.",
      "Podés elegir moldería holgada o clásica. Como referencia: las remeras de Incantation, Morbid Angel y Dying Fetus son moldería clásica; Bolt Thrower, Slayer y Cannibal Corpse son moldería holgada.",
    ],
    measures: [
      {
        label: "Moldería holgada",
        rows: [
          { talle: "S", ancho: 56, largo: 73 },
          { talle: "M", ancho: 58, largo: 75 },
          { talle: "L", ancho: 60, largo: 78 },
          { talle: "XL", ancho: 63, largo: 80 },
          { talle: "XXL", ancho: 65, largo: 83 },
        ],
      },
      {
        label: "Moldería clásica",
        rows: [
          { talle: "S", ancho: 46, largo: 69 },
          { talle: "M", ancho: 48, largo: 72 },
          { talle: "L", ancho: 51, largo: 76 },
          { talle: "XL", ancho: 55, largo: 79 },
          { talle: "XXL", ancho: 59, largo: 82 },
        ],
      },
    ],
    notes: [
      "Entrega estimada: última semana de diciembre.",
      "Todas las preventas van con regalo.",
      "Podés reservar pagando la mitad o el monto completo.",
      "Al enviar, seleccioná \u201cacordar envío\u201d.",
    ],
    sizes: "Talles S a XXL, en moldería clásica u holgada",
    tienda: `${TIENDA}/remeras/suffocation-and-jesus-wept-preventa`,
  },
  {
    id: "slayer-reign-in-blood",
    title: "SLAYER - REIGN IN BLOOD TOUR 1986",
    tag: "Manga corta",
    category: "manga-corta",
    stock: "ok",
    price: 47000,
    priceTransfer: 39950,
    images: [
      `${IMG}/f720b84cd3d68400fdef79a3c7e70de75fca2bd57d15416a913d75acde5b4c2f470963.png`,
      `${IMG}/a0ff3a709c76edb8716d0ca73b58b1302dc83485f74d693a8fb62bc7fd228899470963.png`,
      `${IMG}/b2c49e397060b764073f5a9a044b70b1c36385ab8f93fab586f8590c60602dc0470963.jpg`,
      `${IMG}/f34057266c2a4efd62e33d392bc9d3aab58607a6bd752d020765a0082785d036470963.jpg`,
    ],
    description: [
      "100% algodón peinado grueso de 205g.",
      "Estampas en frente y espalda, serigrafía con tintas al agua.",
      "Tirada muy limitada.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "S", ancho: 56, largo: 73 },
          { talle: "M", ancho: 58, largo: 75 },
          { talle: "L", ancho: 60, largo: 78 },
          { talle: "XL", ancho: 63, largo: 80 },
          { talle: "XXL", ancho: 65, largo: 83 },
        ],
      },
    ],
    notes: [
      "Son talles amplios: si usás moldería regular, pedí un talle menos.",
      "Mismas remeras lisas que las usadas para Bolt Thrower.",
    ],
    sizes: "Disponibles: S, M, XL, XXL",
    tienda: `${TIENDA}/remeras/slayer-reign-in-blood-tour-1986`,
  },
  {
    id: "cannibal-corpse-tomb",
    title: "CANNIBAL CORPSE - TOMB OF THE MUTILATED 1993",
    tag: "Manga corta",
    category: "manga-corta",
    stock: "ok",
    price: 47000,
    priceTransfer: 39950,
    images: [
      `${IMG}/d224975f44f45513228d1bcd3124320622728cb4c5115d890db53e7cc116d679470963.png`,
      `${IMG}/46fff2af914666117341e356ad573fb21ac163b652b5042d1af34e97657bcd6a470963.png`,
      `${IMG}/b2c8d106b0db628c838af59434b83de04cc22634fb07047f4bd2b19984970531470963.jpg`,
      `${IMG}/0dafdbe0f7f14d864951a6b2abd80dc912cd201a5b3a1171c11cb88d2e0fafee470963.jpg`,
    ],
    description: [
      "100% algodón peinado grueso de 205g.",
      "Estampas en frente y espalda, serigrafía con tintas al agua.",
      "Tirada muy limitada.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "S", ancho: 56, largo: 73 },
          { talle: "M", ancho: 58, largo: 75 },
          { talle: "L", ancho: 60, largo: 78 },
          { talle: "XL", ancho: 63, largo: 80 },
          { talle: "XXL", ancho: 65, largo: 83 },
        ],
      },
    ],
    notes: [
      "Son talles amplios: si usás moldería regular, pedí un talle menos.",
      "Mismas remeras lisas que las usadas para Bolt Thrower.",
    ],
    sizes: "Disponibles: S, XL, XXL",
    tienda: `${TIENDA}/remeras/cannibal-corpse-tomb-of-the-mutilated-1993`,
  },
  {
    id: "bt-warmaster-larga",
    title: "BOLT THROWER - WARMASTER (MANGA LARGA)",
    tag: "Manga larga",
    category: "manga-larga",
    stock: "ok",
    price: 53000,
    priceTransfer: 45050,
    images: [
      `${IMG}/ed33310fb829eb12293c33818feed31c923adf421e0b79689d9269b43adcd854470963.png`,
      `${IMG}/64c0f91d9701f66466badb88184f2a353791e3582572e0287505ddf6bcc77fe9470963.png`,
      `${IMG}/1d71950291be810736f266673916640f6b4b8ef57b125dfba959ebad5b5c893c470963.jpg`,
      `${IMG}/1199e39c761afa997e7760f0f0cab8c25c86cc5f54d0fff4f7e0292c56199662470963.jpg`,
    ],
    description: [
      "Algodón 20.1 de 205gsm aprox. Cuerpo pesado con buena caída que mantiene su forma.",
      "Ribs en los puños.",
      "Doble estampa en frente, espalda y mangas: serigrafía de alto impacto con tintas al agua, de alta durabilidad.",
      "Tirada ultra limitada.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "S", ancho: 58, largo: 72, nota: "Manga: 64 cm" },
          { talle: "M", ancho: 60, largo: 71, nota: "Manga: 64 cm" },
          { talle: "L", ancho: 61, largo: 72, nota: "Manga: 65 cm" },
          { talle: "XL", ancho: 62, largo: 74, nota: "Manga: 65 cm" },
          { talle: "XXL", ancho: 63, largo: 76, nota: "Manga: 66 cm" },
        ],
      },
    ],
    notes: [
      "Son talles amplios, por eso las medidas son grandes.",
      "Las medidas pueden variar ±1-2 cm.",
    ],
    sizes: "Disponibles: L, XL",
    tienda: `${TIENDA}/remeras/bt-warmaster-manga-larga`,
  },
  {
    id: "bt-warmaster-corta",
    title: "BOLT THROWER - WARMASTER (MANGA CORTA)",
    tag: "Manga corta",
    category: "manga-corta",
    stock: "ok",
    price: 40000,
    priceTransfer: 34000,
    images: [
      `${IMG}/72006c3e83acbbd3f5b00c43a41e60e5e53d9b999ddf196d0f8ec430c1f39352470963.png`,
      `${IMG}/653fc9d115c143bc8ec88bde3f712d37ad3a998150e29d54e457792c5cdaa3db470963.png`,
      `${IMG}/6e7220f772b0d33c70b563f0411e043e68fe7ee43f4ef521ce7173f6f589df9e470963.jpg`,
      `${IMG}/8fee5926c2be5ff22807f49325df18f33ab2aa63c6cfc548c82fe299ab5c6c7c470963.jpg`,
    ],
    description: [
      "Algodón 20.1 de 205gsm aprox. Cuerpo pesado con buena caída que mantiene su forma.",
      "Doble estampa en frente y espalda: serigrafía de alto impacto con tintas al agua, de alta durabilidad.",
      "Tirada ultra limitada.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "S", ancho: 56, largo: 73 },
          { talle: "M", ancho: 58, largo: 75 },
          { talle: "L", ancho: 60, largo: 78 },
          { talle: "XL", ancho: 63, largo: 80 },
          { talle: "XXL", ancho: 65, largo: 83 },
        ],
      },
    ],
    notes: ["Son talles amplios, por eso las medidas son grandes."],
    sizes: "Disponibles: M, L, XL, XXL",
    tienda: `${TIENDA}/remeras/bt-warmaster-manga-corta`,
  },
  {
    id: "incantation-blasphemous",
    title: "INCANTATION - BLASPHEMOUS CREMATION",
    tag: "Manga corta",
    category: "manga-corta",
    stock: "ok",
    price: 35000,
    priceTransfer: 29750,
    images: [
      `${IMG}/5c975c4187d9e13be5c5a40e93cb729866ffc5325ccce2ba64c343154d7e6616470963.png`,
      `${IMG}/a46b2dc5e69a9b635908867ffb5f3bdd2c4a06b52afb16833ca950089f8be6fc470963.png`,
      `${IMG}/f11ffdc5f2c9db06d05dc09d7ea41752d32ce6e9a30ebb48024492be6b7e299b470963.jpg`,
      `${IMG}/45b14f95da48be5a125085b34c8bf7fffc185abe251959064ba81ec75a6fd473470963.jpg`,
    ],
    description: [
      "Doble estampa en serigrafía con tintas al agua.",
      "Algodón 20/1 de cuerpo pesado y suave al tacto.",
      "Solo 8 unidades por talle.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "L", ancho: 57, largo: 72 },
          { talle: "XXL", ancho: 60, largo: 75, nota: "Va perfecto como XL también" },
        ],
      },
    ],
    notes: ["Las medidas pueden variar ±1-2 cm."],
    sizes: "Disponibles: L, XXL",
    tienda: `${TIENDA}/remeras/incantation-blasphemous-cremation`,
  },
  {
    id: "dying-fetus-defiance",
    title: "DYING FETUS - ABSOLUTE DEFIANCE",
    tag: "Manga corta",
    category: "manga-corta",
    stock: "ok",
    price: 35000,
    priceTransfer: 29750,
    images: [
      `${IMG}/9624386e03493e1d98c814d0d4b5f17b4a22376990f1e7dc2458a34cc957a7a2470963.png`,
      `${IMG}/8db2227eb2cb13a4f947f36a8b0da0e3bd85a4bac20fcb7933671cd50989086b470963.png`,
      `${IMG}/665fec92d805ea7cbc6d757a8677b6240f8a6fffacfd76681e32526074b7351d470963.jpg`,
      `${IMG}/403fe20482e456175effe422d0907451c1523566d2225e3a31b8ef3a69004d89470963.jpg`,
    ],
    description: [
      "Doble estampa en serigrafía con tintas al agua.",
      "Algodón 20/1 de cuerpo pesado y suave al tacto.",
      "Solo 8 unidades por talle.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "L", ancho: 57, largo: 72 },
          { talle: "XL", ancho: 58, largo: 74 },
          { talle: "XXL", ancho: 60, largo: 75 },
        ],
      },
    ],
    notes: ["Las medidas pueden variar ±1-2 cm."],
    sizes: "Disponibles: L, XL, XXL",
    tienda: `${TIENDA}/remeras/dying-fetus-absolute-defiance`,
  },
  {
    id: "morbid-angel-abominations",
    title: "MORBID ANGEL - ABOMINATIONS OF DESOLATION",
    tag: "Manga corta",
    category: "manga-corta",
    stock: "ok",
    price: 35000,
    priceTransfer: 29750,
    images: [
      `${IMG}/58a016d14eb51aa6d49d31426851b521ae3153b4a2f7c587b8a921786ecfd9dd470963.png`,
      `${IMG}/05acd36a184039d26c5065e2841c7a9f1d2d4cd411f8c0943278670225c908c5470963.png`,
      `${IMG}/e7637cd4710ea3b2a3082802782e7e0647cc5a7937d0a8d9aa2ae773379aa8a3470963.jpg`,
      `${IMG}/742bf652b917130d518230026ec4a1fa3356e386a80dbcd1996219189b4eefd8470963.jpg`,
    ],
    description: [
      "Doble estampa en serigrafía con tintas al agua.",
      "Algodón 20/1 de cuerpo pesado y suave al tacto.",
      "Solo 8 unidades por talle.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "L", ancho: 57, largo: 72 },
          { talle: "XL", ancho: 58, largo: 74 },
          { talle: "XXL", ancho: 60, largo: 75 },
        ],
      },
    ],
    notes: ["Las medidas pueden variar ±1-2 cm."],
    sizes: "Disponibles: L, XL, XXL",
    tienda: `${TIENDA}/remeras/morbid-angel-abominations-of-desolation`,
  },
  {
    id: "darkthrone-blaze",
    title: "DARKTHRONE - A BLAZE IN THE NORTHERN SKY",
    tag: "Manga larga",
    category: "manga-larga",
    stock: "sin-stock",
    price: 40000,
    priceTransfer: 34000,
    images: [`${IMG}/c7414d8b354f9112e9be2cd0b4211a19114205941eeecabe5fa7edec95a5f1db470963.png`],
    description: [
      "Manga larga de algodón 20/1, 200g aprox, con ribs en puños.",
      "Doble estampa en serigrafía.",
      "Tirada ultra limitada: 10 unidades distribuidas en talles L/XL/XXL.",
    ],
    measures: [
      {
        label: "Medidas",
        rows: [
          { talle: "L", ancho: 57, largo: 72 },
          { talle: "XL", ancho: 58, largo: 74 },
          { talle: "XXL", ancho: 60, largo: 77 },
        ],
      },
    ],
    notes: ["Las medidas pueden variar ±1-2 cm."],
    sizes: "Agotada",
    tienda: `${TIENDA}/remeras/darkthrone-a-blaze-in-the-northern-sky`,
  },
  {
    id: "gorra-slayer",
    title: "GORRA SLAYER - DO YOU WANT TO DIE",
    tag: "Gorra",
    category: "gorras",
    stock: "ok",
    price: 23000,
    oldPrice: 32000,
    priceTransfer: 19550,
    images: [
      `${IMG}/97f6044a6e2dc92e78a1876054e678bc671dc4fec8302195c7323c4ca758dd4d470963.jpg`,
      `${IMG}/cd883d67f9190d2e1644acd7f1c80601e14e560b612d066e15b037a415a40fa0470963.jpg`,
      `${IMG}/2b0d240ccb8ab0a76e9bd6d7f2bf5dcacbff42b5c53f017fddb86816624f6fd3470963.jpg`,
      `${IMG}/dfd3689dd1ac2a20656986ca78c043221dcd9883c9fed0dc75505c695b74dd38470963.jpg`,
    ],
    description: [
      "Gorra de doble bordado: logo de la banda al frente, frase cabecera del disco Reign in Blood atrás.",
      "100% algodón, visera curva, regulable con hebilla metálica. Calidad duradera.",
      "Se hicieron solo 10 unidades: 8 negras y 2 marrones.",
    ],
    measures: null,
    notes: ["Envíos a todo el país y puntos de encuentro a coordinar."],
    sizes: "Disponible en negro",
    tienda: `${TIENDA}/gorras/gorra-slayer-do-you-want-to-die`,
  },
];
