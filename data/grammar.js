// 基礎文法小課程：每課 sections（說明）+ exercises（練習題，選擇題）
const GRAMMAR = [
  {
    id: 'gender',
    title: '名詞有性別：陰性與陽性',
    intro: '西文每個名詞都分陰陽性，這決定前面的冠詞和形容詞的樣子。',
    sections: [
      {
        heading: '基本規則',
        body: '大多數 -o 結尾是陽性（el libro 書），-a 結尾是陰性（la mesa 桌子）。這條規則能猜對八成的字。',
        examples: [
          { es: 'el libro', zh: '書（陽性）' },
          { es: 'la mesa', zh: '桌子（陰性）' },
          { es: 'el vino', zh: '葡萄酒（陽性）' },
          { es: 'la playa', zh: '海灘（陰性）' },
        ],
      },
      {
        heading: '常見例外',
        body: '有些字不照規則來，只能背：el día（天，陽性）、la mano（手，陰性）、el mapa（地圖，陽性）、el problema（問題，陽性）。',
        examples: [
          { es: 'el día', zh: '天（-a 結尾卻是陽性）' },
          { es: 'la mano', zh: '手（-o 結尾卻是陰性）' },
        ],
      },
    ],
    exercises: [
      { q: '「mesa（桌子）」是陰性還是陽性？', options: ['陰性', '陽性'], answer: 0 },
      { q: '「libro（書）」前面要放哪個冠詞？', options: ['el', 'la'], answer: 0 },
      { q: '「día（天）」是特例，它是？', options: ['陽性', '陰性'], answer: 0 },
      { q: '「playa（海灘）」前面要放哪個冠詞？', options: ['la', 'el'], answer: 0 },
    ],
  },
  {
    id: 'articles',
    title: '冠詞：el / la / un / una',
    intro: '西文的「the」和「a」會跟著名詞的陰陽性和單複數變化。',
    sections: [
      {
        heading: '定冠詞（the）',
        body: '陽性單數 el、陰性單數 la；複數變 los、las。「那本書」= el libro，「那些書」= los libros。',
        examples: [
          { es: 'el libro / los libros', zh: '那本書／那些書' },
          { es: 'la mesa / las mesas', zh: '那張桌子／那些桌子' },
        ],
      },
      {
        heading: '不定冠詞（a / an）',
        body: '陽性 un、陰性 una；複數 unos、unas（一些）。「一杯咖啡」= un café，「一杯啤酒」= una cerveza。',
        examples: [
          { es: 'un café', zh: '一杯咖啡' },
          { es: 'una cerveza', zh: '一杯啤酒' },
          { es: 'unas tapas', zh: '一些小菜' },
        ],
      },
    ],
    exercises: [
      { q: '「一杯啤酒」怎麼說？', options: ['una cerveza', 'un cerveza'], answer: 0 },
      { q: '「那些桌子」怎麼說？', options: ['las mesas', 'los mesas'], answer: 0 },
      { q: '點餐說「一份海鮮飯」：___ paella', options: ['una', 'un'], answer: 0 },
      { q: '「那本書」怎麼說？', options: ['el libro', 'la libro'], answer: 0 },
    ],
  },
  {
    id: 'conjugation',
    title: '現在式動詞變位：-ar / -er / -ir',
    intro: '西文動詞會隨「誰做這件事」變尾巴，所以常常連主詞都省略 —— 光看動詞就知道是誰。',
    sections: [
      {
        heading: '-ar 動詞（以 hablar 說話 為例）',
        body: '把 -ar 去掉換上各人稱的尾巴。',
        conjTable: {
          verb: 'hablar（說話）',
          rows: [
            ['yo（我）', 'hablo'],
            ['tú（你）', 'hablas'],
            ['él / ella（他/她）', 'habla'],
            ['nosotros（我們）', 'hablamos'],
            ['vosotros（你們）', 'habláis'],
            ['ellos（他們）', 'hablan'],
          ],
        },
        examples: [{ es: 'Hablo un poco de español', zh: '我會說一點西班牙文' }],
      },
      {
        heading: '-er 動詞（以 comer 吃 為例）',
        body: '尾巴換成 -o, -es, -e, -emos, -éis, -en。',
        conjTable: {
          verb: 'comer（吃）',
          rows: [
            ['yo', 'como'],
            ['tú', 'comes'],
            ['él / ella', 'come'],
            ['nosotros', 'comemos'],
            ['vosotros', 'coméis'],
            ['ellos', 'comen'],
          ],
        },
        examples: [{ es: '¿Dónde comemos hoy?', zh: '我們今天在哪吃？' }],
      },
      {
        heading: '-ir 動詞（以 vivir 住 為例）',
        body: '跟 -er 幾乎一樣，只有 nosotros/vosotros 不同：-imos, -ís。',
        conjTable: {
          verb: 'vivir（住）',
          rows: [
            ['yo', 'vivo'],
            ['tú', 'vives'],
            ['él / ella', 'vive'],
            ['nosotros', 'vivimos'],
            ['vosotros', 'vivís'],
            ['ellos', 'viven'],
          ],
        },
        examples: [{ es: 'Vivo en Inglaterra', zh: '我住在英國' }],
      },
    ],
    exercises: [
      { q: '「我說」（hablar）是？', options: ['hablo', 'habla', 'hablas'], answer: 0 },
      { q: '「你吃」（comer）是？', options: ['comes', 'como', 'come'], answer: 0 },
      { q: '「我們住」（vivir）是？', options: ['vivimos', 'vivemos', 'viven'], answer: 0 },
      { q: '「她說」（hablar）是？', options: ['habla', 'hablo', 'hablan'], answer: 0 },
      { q: '「他們吃」（comer）是？', options: ['comen', 'come', 'comemos'], answer: 0 },
    ],
  },
  {
    id: 'irregular',
    title: '四大不規則動詞：ser / estar / ir / tener',
    intro: '最常用的動詞偏偏最不規則，但用到的機率高到很快就會背起來。',
    sections: [
      {
        heading: 'ser（是）vs estar（是/在）',
        body: '兩個都是「是」：ser 講本質身分（我是學生），estar 講狀態位置（我很累、我在飯店）。',
        conjTable: {
          verb: 'ser / estar',
          rows: [
            ['yo', 'soy / estoy'],
            ['tú', 'eres / estás'],
            ['él / ella', 'es / está'],
            ['nosotros', 'somos / estamos'],
            ['ellos', 'son / están'],
          ],
        },
        examples: [
          { es: 'Soy estudiante', zh: '我是學生（身分 → ser）' },
          { es: 'Estoy cansada', zh: '我很累（狀態 → estar）' },
          { es: '¿Dónde está el baño?', zh: '廁所在哪？（位置 → estar）' },
        ],
      },
      {
        heading: 'ir（去）',
        body: 'ir 加 a 再加地點 =「去某地」；「ir a + 動詞原形」還能表達將要做某事。',
        conjTable: {
          verb: 'ir（去）',
          rows: [
            ['yo', 'voy'],
            ['tú', 'vas'],
            ['él / ella', 'va'],
            ['nosotros', 'vamos'],
            ['ellos', 'van'],
          ],
        },
        examples: [
          { es: 'Voy a la playa', zh: '我要去海灘' },
          { es: '¡Vamos!', zh: '走吧！' },
        ],
      },
      {
        heading: 'tener（有）',
        body: '除了「有」，很多中文用「很」的地方西文用 tener：tener hambre（餓）、tener sed（渴）、tener frío（冷）。',
        conjTable: {
          verb: 'tener（有）',
          rows: [
            ['yo', 'tengo'],
            ['tú', 'tienes'],
            ['él / ella', 'tiene'],
            ['nosotros', 'tenemos'],
            ['ellos', 'tienen'],
          ],
        },
        examples: [
          { es: 'Tengo una reserva', zh: '我有訂位' },
          { es: 'Tengo hambre', zh: '我餓了' },
        ],
      },
    ],
    exercises: [
      { q: '「我很累」要用哪個動詞？', options: ['estar（estoy cansada）', 'ser（soy cansada）'], answer: 0 },
      { q: '「我是學生」是？', options: ['Soy estudiante', 'Estoy estudiante'], answer: 0 },
      { q: '「我們去」（ir）是？', options: ['vamos', 'voy', 'van'], answer: 0 },
      { q: '「我有訂位」是？', options: ['Tengo una reserva', 'Tiene una reserva'], answer: 0 },
      { q: '「廁所在哪」用哪個動詞？', options: ['estar（está）', 'ser（es）'], answer: 0 },
    ],
  },
  {
    id: 'questions',
    title: '常用句構：疑問句與否定句',
    intro: '會問問題，旅行就成功一半。西文問句不用改語序，超友善。',
    sections: [
      {
        heading: '疑問詞家族',
        body: '¿Qué? 什麼、¿Dónde? 哪裡、¿Cuándo? 何時、¿Cuánto? 多少、¿Cómo? 如何、¿Quién? 誰、¿Por qué? 為什麼。注意問句前面有倒問號 ¿。',
        examples: [
          { es: '¿Dónde está la estación?', zh: '車站在哪裡？' },
          { es: '¿Cuánto cuesta?', zh: '多少錢？' },
          { es: '¿Qué es esto?', zh: '這是什麼？' },
        ],
      },
      {
        heading: '否定句：no 放動詞前面',
        body: '把 no 放在動詞前面就完成否定，就這麼簡單。',
        examples: [
          { es: 'No entiendo', zh: '我不懂' },
          { es: 'No como carne', zh: '我不吃肉' },
          { es: 'No hablo español muy bien', zh: '我西文說得不太好' },
        ],
      },
      {
        heading: '禮貌三寶',
        body: 'por favor（請）、gracias（謝謝）、perdona（不好意思，叫住別人用）。句尾加 por favor 什麼要求都變禮貌。',
        examples: [
          { es: 'La cuenta, por favor', zh: '請結帳' },
          { es: 'Perdona, ¿me puedes ayudar?', zh: '不好意思，可以幫我一下嗎？' },
        ],
      },
    ],
    exercises: [
      { q: '問「多少錢」用哪個疑問詞？', options: ['¿Cuánto?', '¿Cuándo?', '¿Cómo?'], answer: 0 },
      { q: '「我不懂」怎麼說？', options: ['No entiendo', 'Entiendo no'], answer: 0 },
      { q: '問「在哪裡」用？', options: ['¿Dónde?', '¿Qué?', '¿Quién?'], answer: 0 },
      { q: '叫住路人要說？', options: ['Perdona', 'Gracias'], answer: 0 },
    ],
  },
];
