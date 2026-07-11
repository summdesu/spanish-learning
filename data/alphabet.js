// 西文字母（27 個）與發音規則
const ALPHABET = [
  { char: 'A', name: 'a', example: 'agua', exampleZh: '水' },
  { char: 'B', name: 'be', example: 'bueno', exampleZh: '好' },
  { char: 'C', name: 'ce', example: 'casa', exampleZh: '房子' },
  { char: 'D', name: 'de', example: 'día', exampleZh: '日子' },
  { char: 'E', name: 'e', example: 'España', exampleZh: '西班牙' },
  { char: 'F', name: 'efe', example: 'fiesta', exampleZh: '派對' },
  { char: 'G', name: 'ge', example: 'gato', exampleZh: '貓' },
  { char: 'H', name: 'hache', example: 'hola', exampleZh: '你好' },
  { char: 'I', name: 'i', example: 'isla', exampleZh: '島' },
  { char: 'J', name: 'jota', example: 'jamón', exampleZh: '火腿' },
  { char: 'K', name: 'ka', example: 'kilo', exampleZh: '公斤' },
  { char: 'L', name: 'ele', example: 'luna', exampleZh: '月亮' },
  { char: 'M', name: 'eme', example: 'mesa', exampleZh: '桌子' },
  { char: 'N', name: 'ene', example: 'noche', exampleZh: '夜晚' },
  { char: 'Ñ', name: 'eñe', example: 'España', exampleZh: '西班牙' },
  { char: 'O', name: 'o', example: 'ocho', exampleZh: '八' },
  { char: 'P', name: 'pe', example: 'playa', exampleZh: '海灘' },
  { char: 'Q', name: 'cu', example: 'queso', exampleZh: '起司' },
  { char: 'R', name: 'erre', example: 'rojo', exampleZh: '紅色' },
  { char: 'S', name: 'ese', example: 'sol', exampleZh: '太陽' },
  { char: 'T', name: 'te', example: 'tapas', exampleZh: '西班牙小菜' },
  { char: 'U', name: 'u', example: 'uno', exampleZh: '一' },
  { char: 'V', name: 'uve', example: 'vino', exampleZh: '葡萄酒' },
  { char: 'W', name: 'uve doble', example: 'wifi', exampleZh: '無線網路' },
  { char: 'X', name: 'equis', example: 'taxi', exampleZh: '計程車' },
  { char: 'Y', name: 'ye', example: 'yo', exampleZh: '我' },
  { char: 'Z', name: 'zeta', example: 'zapato', exampleZh: '鞋子' },
];

const PRONUNCIATION_RULES = [
  {
    title: 'H 永遠不發音',
    desc: 'h 完全是啞巴，hola 唸起來是「歐拉」不是「齁拉」。',
    examples: [
      { es: 'hola', zh: '你好' },
      { es: 'hotel', zh: '飯店' },
      { es: 'ahora', zh: '現在' },
    ],
  },
  {
    title: 'J 發像「喝」的氣音',
    desc: 'j 從喉嚨送氣，像用力呵氣的「喝」。jamón（火腿）唸「哈蒙」。',
    examples: [
      { es: 'jamón', zh: '火腿' },
      { es: 'julio', zh: '七月' },
      { es: 'trabajo', zh: '工作' },
    ],
  },
  {
    title: 'Ñ 是「尼呀」音',
    desc: 'ñ 唸 ny，像中文「妞」開頭的音。España 唸「欸斯巴尼亞」。',
    examples: [
      { es: 'España', zh: '西班牙' },
      { es: 'mañana', zh: '明天' },
      { es: 'niño', zh: '小孩' },
    ],
  },
  {
    title: 'RR 打舌滾音',
    desc: '單獨一個 r 在字中間輕彈一下舌頭；rr（或字首的 r）要連續彈舌。練不出來也沒關係，西班牙人聽得懂。',
    examples: [
      { es: 'perro', zh: '狗' },
      { es: 'arroz', zh: '米飯' },
      { es: 'rojo', zh: '紅色' },
    ],
  },
  {
    title: 'C 有軟硬兩種',
    desc: 'c 遇到 e、i 時發西班牙特有的咬舌音（像英文 think 的 th）；其他時候發 k。cena（晚餐）唸「些那」。',
    examples: [
      { es: 'cena', zh: '晚餐' },
      { es: 'gracias', zh: '謝謝' },
      { es: 'casa', zh: '房子' },
    ],
  },
  {
    title: 'G 也有軟硬兩種',
    desc: 'g 遇到 e、i 時發跟 j 一樣的「喝」氣音；其他時候是正常的 g。gente（人們）唸「痕特」。',
    examples: [
      { es: 'gente', zh: '人們' },
      { es: 'girasol', zh: '向日葵' },
      { es: 'gato', zh: '貓' },
    ],
  },
  {
    title: 'LL 唸像「呀」',
    desc: '兩個 l 在一起唸像英文的 y。paella 唸「巴欸呀」，llamar（打電話）唸「呀馬爾」。',
    examples: [
      { es: 'paella', zh: '西班牙海鮮飯' },
      { es: 'llave', zh: '鑰匙' },
      { es: 'calle', zh: '街道' },
    ],
  },
  {
    title: 'Z 也是咬舌音',
    desc: '在西班牙，z 一律發咬舌的 th 音（南美洲則發 s）。zapato 唸「tha 巴多」。',
    examples: [
      { es: 'zapato', zh: '鞋子' },
      { es: 'plaza', zh: '廣場' },
      { es: 'cerveza', zh: '啤酒' },
    ],
  },
  {
    title: 'QU 只發 k，u 不出聲',
    desc: 'que、qui 裡的 u 是裝飾品不發音。queso（起司）唸「給搜」。',
    examples: [
      { es: 'queso', zh: '起司' },
      { es: 'quiero', zh: '我想要' },
      { es: 'aquí', zh: '這裡' },
    ],
  },
  {
    title: '重音規則：母音或 n、s 結尾重音在倒數第二音節',
    desc: '其他子音結尾則重音在最後一個音節；有重音符號（á é í ó ú）就照符號唸。這就是為什麼 está 和 esta 唸起來不一樣。',
    examples: [
      { es: 'mañana', zh: '明天（重音在 ña）' },
      { es: 'hotel', zh: '飯店（重音在 tel）' },
      { es: 'está', zh: '在（重音在 tá）' },
    ],
  },
];
