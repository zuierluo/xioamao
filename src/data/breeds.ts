export interface CatBreed {
  id: string;
  name: string;
  nameEn: string;
  origin: string;
  nickname: string;
  temperament: string[];
  description: string;
  color: string;
  emoji: string;
}

export const catBreeds: CatBreed[] = [
  {
    id: 'lihua',
    name: '狸花猫',
    nameEn: 'Dragon Li / Li Hua',
    origin: '中国（原生品种）',
    nickname: '中华狸花虎斑猫',
    temperament: ['聪明', '独立', '敏捷', '忠诚'],
    description: '中国唯一被CFA（国际爱猫联合会）认证的本土品种。毛色为棕色/金色虎斑纹，体格健壮，肌肉发达。狸花猫非常聪明，善于捕猎，性格独立但对主人忠诚。它们有很强的领地意识和适应能力。',
    color: '#C49A6C',
    emoji: '🐅',
  },
  {
    id: 'orange',
    name: '橘猫',
    nameEn: 'Orange Tabby',
    origin: '中国（田园猫）',
    nickname: '橘座、金渐层',
    temperament: ['贪吃', '温顺', '懒洋洋', '亲人'],
    description: '中国最受欢迎的田园猫类型！橘猫以橘色/黄色被毛为特征，十只橘猫九只公。它们以"大橘为重"著称——特别爱吃，容易长胖，性格温顺亲人。橘猫的食欲和体型常常成反比，让人又爱又笑。',
    color: '#F4A340',
    emoji: '🍊',
  },
  {
    id: 'cow',
    name: '奶牛猫',
    nameEn: 'Cow Cat / Bicolor',
    origin: '中国（田园猫）',
    nickname: '黑白警长',
    temperament: ['活泼', '搞笑', '精力旺盛', '话多'],
    description: '黑白双色相间的猫咪，因配色像奶牛而得名。奶牛猫性格极其活泼，精力充沛，常常做出各种搞笑的动作和表情。它们很聪明但也很多动，被网友称为"猫中二哈"——拆家能力不输狗狗。',
    color: '#2C2C2C',
    emoji: '🐄',
  },
  {
    id: 'calico',
    name: '三花猫',
    nameEn: 'Calico Cat',
    origin: '中国（田园猫）',
    nickname: '三色猫、玳瑁',
    temperament: ['温柔', '优雅', '独立', '细腻'],
    description: '身上同时有黑、橘、白三种颜色的猫咪，几乎全是母猫（基因决定）。三花猫性格通常比较温柔细腻，有些害羞但对熟悉的人很亲近。在日本，三花猫被视为招财猫的原型，象征好运。',
    color: '#D4A574',
    emoji: '🌸',
  },
  {
    id: 'black',
    name: '玄猫',
    nameEn: 'Black Cat',
    origin: '中国（田园猫）',
    nickname: '黑猫、玄猫',
    temperament: ['神秘', '聪慧', '优雅', '敏锐'],
    description: '通体乌黑的中华田园猫。在中国古代，玄猫被视为吉祥之物，有"玄猫，辟邪之物"的说法。黑猫的毛发在阳光下会呈现神秘的暗红色光泽。它们通常非常聪明敏锐，捕猎能力极强。',
    color: '#1A1A1A',
    emoji: '⬛',
  },
  {
    id: 'lion',
    name: '狮子猫',
    nameEn: 'Chinese Lion Cat',
    origin: '山东临清',
    nickname: '临清狮子猫',
    temperament: ['优雅', '温顺', '安静', '高贵'],
    description: '源自山东临清的长毛猫品种，因毛发蓬松如狮子而得名。最名贵的是"鸳鸯眼"（一蓝一黄）白毛狮子猫。它们性格温顺安静，举止优雅，是中国本土最漂亮的猫品种之一。历史上曾是宫廷贵族宠物。',
    color: '#F5F0EB',
    emoji: '🦁',
  },
  {
    id: 'jianzhou',
    name: '四川简州猫',
    nameEn: 'Sichuan Jianzhou Cat',
    origin: '四川简阳',
    nickname: '四耳猫',
    temperament: ['机警', '矫健', '聪慧', '独立'],
    description: '中国本土名猫，产于四川简州（今简阳）。最显著的特征是耳朵内部有增生的皮瓣，看起来像有四只耳朵，听力异常灵敏。简州猫体格健壮，动作矫健，是历史上著名的捕鼠能手，明清时期曾作为贡品进献。',
    color: '#8B7355',
    emoji: '🐱',
  },
  {
    id: 'shandong',
    name: '山东狮子猫',
    nameEn: 'Shandong Lion Cat',
    origin: '山东',
    nickname: '山东长毛猫',
    temperament: ['温顺', '美丽', '文静', '亲主'],
    description: '与临清狮子猫同源，主要分布在山东地区。毛发长而丰厚，颈部和胸部的长毛尤为突出，形似狮子。它们性格温顺文静，对主人亲近，是非常优秀的伴侣猫。以纯白色最为名贵。',
    color: '#FAFAFA',
    emoji: '🐾',
  },
];
