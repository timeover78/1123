import { Mission, MascotInfo } from '../types';

export const FALLBACK_MISSIONS: Mission[] = [
  // 자아존중감 (Self-Esteem & Self-care)
  {
    id: 'f1',
    title: '오늘 가장 열심히 고생한 나에게 토닥토닥 어깨 두드려주기',
    description: '양손으로 어깨를 감싸 안고 "(내 이름)아, 오늘 하루도 정말 수고 많았어!" 하며 토닥토닥 응원해주세요.',
    category: '자아존중감',
    emoji: '👏',
  },
  {
    id: 'f2',
    title: '나의 당당하고 멋진 슈퍼히어로 포즈 3초!',
    description: '두 손을 허리에 얹고 가슴을 당당하게 편 채 3초 동안 멋진 슈퍼히어로 포즈를 취해보세요.',
    category: '자아존중감',
    emoji: '🦸‍♂️',
  },
  {
    id: 'f3',
    title: '내가 잘하는 자랑스러운 장점 1가지 떠올리기',
    description: '내가 생각하는 내 멋진 장점("나는 남을 잘 도와줘!", "나는 포기하지 않고 끝까지 해!")을 속삭여보세요.',
    category: '자아존중감',
    emoji: '✨',
  },
  {
    id: 'f4',
    title: '실패하거나 실수해도 "괜찮아! 다음에 더 잘하면 돼!" 다독이기',
    description: '실수는 자라는 과정이에요! 스스로에게 다정한 목소리로 괜찮다고 기운을 불어넣어보세요.',
    category: '자아존중감',
    emoji: '🌈',
  },
  {
    id: 'f5',
    title: '손을 높이 들고 오늘의 긍정 구호 외치기',
    description: '손을 들고 "나는 하루하루 멋지게 성장하는 소중한 어린이!"라고 자신 있게 말해보세요.',
    category: '자아존중감',
    emoji: '📣',
  },

  // 학교와친구 (School, Friends & Teachers)
  {
    id: 'f6',
    title: '학교에서 친구나 짝꿍에게 밝게 인사 나누기',
    description: '오늘 등교해서 친구를 마주치면 "안녕! 오늘 만나서 반가워!" 하고 환한 미소로 인사를 나누어보세요.',
    category: '학교와친구',
    emoji: '🏫',
  },
  {
    id: 'f7',
    title: '선생님께 예쁜 표정으로 "오늘 수업 감사합니다!" 인사하기',
    description: '수업이 마친 뒤 선생님을 향해 정성껏 감사 인사를 건네며 마음을 전해보세요.',
    category: '학교와친구',
    emoji: '👩‍🏫',
  },
  {
    id: 'f8',
    title: '짝꿍이나 친구의 장점 한 가지를 진심으로 칭찬하기',
    description: '친구의 예쁜 글씨, 친절한 행동, 발표하는 모습 중 멋진 점을 발견하고 "너 오늘 정말 멋지다!" 말해주기!',
    category: '학교와친구',
    emoji: '💬',
  },
  {
    id: 'f9',
    title: '교실에서 정리 정돈이 필요한 곳 한 군데 도와주기',
    description: '친구와 함께 쓰는 교실 책상이나 바닥을 정돈하여 모두가 기분 좋은 교실을 만들어보세요.',
    category: '학교와친구',
    emoji: '🧹',
  },
  {
    id: 'f10',
    title: '쉬는 시간에 혼자 있는 친구에게 다가가 함께 놀기',
    description: '심심해 보이는 친구에게 먼저 다가가 "같이 놀자!" 하며 따뜻한 말과 미소를 건네보세요.',
    category: '학교와친구',
    emoji: '👫',
  },

  // 가족과저녁 (Family & Evening)
  {
    id: 'f11',
    title: '저녁 시간에 부모님(보호자) 꼭 안아드리며 사랑 표현하기',
    description: '오늘 하루도 날 위해 고생하신 부모님께 다가가 "엄마/아빠 사랑해요!" 하며 꼬옥 안아드려보세요.',
    category: '가족과저녁',
    emoji: '💖',
  },
  {
    id: 'f12',
    title: '저녁 식사 자리에서 오늘 있었던 신나는 일 1가지씩 나누기',
    description: '가족들과 식사하며 오늘 내가 경험한 가장 즐거웠던 이야기나 웃긴 순간을 이야기 나누어보세요.',
    category: '가족과저녁',
    emoji: '🏡',
  },
  {
    id: 'f13',
    title: '맛있는 저녁을 차려주신 분께 감사의 마음 전달하기',
    description: '저녁을 맛있게 먹고 나서 "정말 맛있게 잘 먹었습니다! 고맙습니다"하고 한마디 적어보거나 건네보세요.',
    category: '가족과저녁',
    emoji: '🍲',
  },
  {
    id: 'f14',
    title: '잠들기 전 내 방과 책상을 싹 정리해두기',
    description: '내일 기분 좋게 하루를 시작할 수 있도록 내 방의 책들과 학용품을 깔끔하게 제자리에 정리해보세요.',
    category: '가족과저녁',
    emoji: '🛏️',
  },
  {
    id: 'f15',
    title: '부모님께 시원하고 따뜻한 안마 10번 선물하기',
    description: '지친 부모님의 어깨나 팔을 토닥토닥 10번 안마해드리며 고마운 마음을 선물하세요.',
    category: '가족과저녁',
    emoji: '💆‍♂️',
  },

  // 기분좋은습관 (Daily Healthy Habits)
  {
    id: 'f16',
    title: '시원한 물 한 잔 마시고 온몸 기지개 켜기',
    description: '몸을 깨워주는 시원한 물 한 잔을 다 마신 뒤, 하늘 향해 손을 뻗어 기지개를 활짝 켜보세요.',
    category: '기분좋은습관',
    emoji: '🥤',
  },
  {
    id: 'f17',
    title: '외출 후 집에 들어와 손발 깨끗하게 30초 씻기',
    description: '비누 거품을 내어 깨끗하게 손을 씻으며 오늘 하루 건강 관리 미션을 완성해보세요.',
    category: '기분좋은습관',
    emoji: '🧼',
  },
  {
    id: 'f18',
    title: '등교 전 내 책가방에 준비물이 다 있는지 스스로 확인하기',
    description: '알림장과 교과서, 필통을 확인하며 스스로 척척 준비하는 멋진 습관을 길러보세요.',
    category: '기분좋은습관',
    emoji: '🎒',
  },

  // 창의성재미 (Creative & Fun)
  {
    id: 'f19',
    title: '오늘 나의 "행운을 부르는 시그니처 포즈" 만들기',
    description: '오늘 하루 나의 행운을 지켜줄 만화 주인공 시그니처 댄스나 찰칵 포즈를 개발해보세요!',
    category: '창의성재미',
    emoji: '🕺',
  },
  {
    id: 'f20',
    title: '오늘 내 기분을 나타내는 멋진 노래 한 구절 부르기',
    description: '신나는 노래나 내가 좋아하는 노래 가사를 흥얼거리며 행복한 기분을 한층 더 올려보세요!',
    category: '창의성재미',
    emoji: '🎵',
  },
];

export const MASCOTS: MascotInfo[] = [
  {
    id: 'chick',
    name: '삐약이',
    species: '아기 병아리',
    emoji: '🐣',
    accentColor: '#EAB308', // yellow-600
    bgGradient: 'from-amber-100 via-yellow-50 to-orange-100',
    levels: [
      {
        level: 1,
        requiredStreak: 0,
        title: '갓 태어난 귀염 삐약이',
        description: '자아존중감 여행을 막 시작한 동글동글 병아리예요!',
        badgeEmoji: '🐣',
        quote: '오늘부터 매일 아침 나를 사랑하는 습관 시작! 삐약!',
      },
      {
        level: 2,
        requiredStreak: 3,
        title: '탐험가 모자 쓴 삐약이',
        description: '연속 3일 미션 성공! 멋진 모자를 쓰고 더 멀리 나아가요.',
        badgeEmoji: '🐥',
        quote: '3일 연속 성공이라니 정말 대단해! 미션 탐험 시작!',
      },
      {
        level: 3,
        requiredStreak: 7,
        title: '날개 달린 슈퍼 삐약이',
        description: '연속 7일 성공! 붉은 망토를 두른 긍정의 히어로랍니다.',
        badgeEmoji: '🐤',
        quote: '7일 동안 매일 성장한 너는 진짜 슈퍼히어로야!',
      },
      {
        level: 4,
        requiredStreak: 14,
        title: '왕관 쓴 자아존중감 왕 삐약이',
        description: '연속 14일 성공! 빛나는 반짝 왕관이 너무 잘 어울려요.',
        badgeEmoji: '👑',
        quote: '14일의 기적! 너의 자신감 빛이 온 세상을 밝히고 있어!',
      },
      {
        level: 5,
        requiredStreak: 30,
        title: '전설의 무지개 드래곤 삐약이',
        description: '연속 30일 완벽 도전! 매일 아침 최고 멋진 영웅입니다.',
        badgeEmoji: '🌟',
        quote: '30일의 무지개 영웅! 넌 무엇이든 해낼 수 있는 멋진 어린이!',
      },
    ],
  },
  {
    id: 'kitten',
    name: '야옹이',
    species: '분홍 고양이',
    emoji: '😺',
    accentColor: '#EC4899', // pink-500
    bgGradient: 'from-pink-100 via-rose-50 to-purple-100',
    levels: [
      {
        level: 1,
        requiredStreak: 0,
        title: '호기심 많은 아기 야옹이',
        description: '사뿐사뿐 다가와 늘 나를 응원해주는 고양이 친구!',
        badgeEmoji: '🐱',
        quote: '야옹~ 오늘 아침도 멋진 미션으로 시작해볼까?',
      },
      {
        level: 2,
        requiredStreak: 3,
        title: '리본 단 세련된 야옹이',
        description: '핑크 리본을 달고 신나게 꼬리를 흔들어요.',
        badgeEmoji: '😺',
        quote: '연속 3일 성공! 넌 정말 매력 넘치는 멋쟁이야~',
      },
      {
        level: 3,
        requiredStreak: 7,
        title: '마법 요술봉 야옹이',
        description: '별빛 요술봉을 흔들어 행복 마법을 뿌려줘요!',
        badgeEmoji: '😻',
        quote: '7일 연속 성공 마법! 얍! 행복 가득해져라!',
      },
      {
        level: 4,
        requiredStreak: 14,
        title: '우주 마법사 야옹이',
        description: '우주 모자를 쓰고 밤하늘의 별을 선물하는 야옹이!',
        badgeEmoji: '🔮',
        quote: '14일이나 이뤄내다니! 너의 가능성은 우주만큼 커!',
      },
      {
        level: 5,
        requiredStreak: 30,
        title: '전설의 은하수 여왕 야옹이',
        description: '전설의 마법 여왕이 된 야옹이가 늘 곁에 있어요.',
        badgeEmoji: '💖',
        quote: '30일 달성! 완벽한 꿈을 향해 달려가는 넌 우리의 자존감 최고봉!',
      },
    ],
  },
  {
    id: 'bear',
    name: '곰돌이',
    species: '다정한 곰',
    emoji: '🐻',
    accentColor: '#F97316', // orange-500
    bgGradient: 'from-orange-100 via-amber-50 to-yellow-100',
    levels: [
      {
        level: 1,
        requiredStreak: 0,
        title: '포근한 아기 곰돌이',
        description: '따뜻하게 안아주는 푸근한 마음의 곰돌이에요.',
        badgeEmoji: '🐻',
        quote: '크엉~ 좋은 아침! 매일 작게 이루면 커다란 곰이 될 수 있어!',
      },
      {
        level: 2,
        requiredStreak: 3,
        title: '꿀단지 모은 곰돌이',
        description: '달콤한 꿀단지처럼 긍정의 에너지가 모이고 있어요.',
        badgeEmoji: '🍯',
        quote: '3일 동안 모은 마음의 꿀! 매일매일 달콤해질 거야!',
      },
      {
        level: 3,
        requiredStreak: 7,
        title: '든든한 기사 곰돌이',
        description: '어떤 기분 나쁜 일도 물리쳐주는 무적의 방패 기사!',
        badgeEmoji: '🛡️',
        quote: '7일 연속 도전에 성공했어! 든든한 곰돌이가 언제나 네 편이야!',
      },
      {
        level: 4,
        requiredStreak: 14,
        title: '황금 왕관 대장 곰',
        description: '위풍당당함과 포근함을 모두 갖춘 자존감 대장!',
        badgeEmoji: '👑',
        quote: '14일 성실의 왕! 너의 꾸준함이 곰돌이도 감동하게 만들어!',
      },
      {
        level: 5,
        requiredStreak: 30,
        title: '전설의 용사 곰돌이',
        description: '무엇이든 해내는 불굴의 의지를 가진 영웅 곰!',
        badgeEmoji: '🏅',
        quote: '30일의 기적! 넌 이 세상에서 가장 용감하고 단단한 소중한 사람!',
      },
    ],
  },
  {
    id: 'bunny',
    name: '토끼',
    species: '깡충 토끼',
    emoji: '🐰',
    accentColor: '#10B981', // emerald-500
    bgGradient: 'from-emerald-100 via-teal-50 to-cyan-100',
    levels: [
      {
        level: 1,
        requiredStreak: 0,
        title: '깡충깡충 아기 토끼',
        description: '두 귀를 쫑긋 세우고 내 말을 잘 들어주는 다정한 친구!',
        badgeEmoji: '🐰',
        quote: '깡충! 오늘 아침 미션 기분 좋게 깡충 뛰어볼까?',
      },
      {
        level: 2,
        requiredStreak: 3,
        title: '당근 안은 토끼',
        description: '달콤 싱싱한 황금 당근을 안고 기분 좋게 뛰어다녀요.',
        badgeEmoji: '🥕',
        quote: '3일 연속! 몸도 마음도 쑥쑥 높이 뛰어오르는 중!',
      },
      {
        level: 3,
        requiredStreak: 7,
        title: '무지개 풍선 토끼',
        description: '무지개 풍선을 타고 하늘을 나는 신나는 토끼!',
        badgeEmoji: '🎈',
        quote: '7일 연속 성공! 풍선을 타고 행복 속으로 둥둥 날아가요!',
      },
      {
        level: 4,
        requiredStreak: 14,
        title: '달나라 요정 토끼',
        description: '달나라에서 가장 빛나는 별가루를 전해주는 요정 토끼.',
        badgeEmoji: '🌙',
        quote: '14일이나 지속하다니! 네 마음속은 반짝이는 별빛으로 가득해!',
      },
      {
        level: 5,
        requiredStreak: 30,
        title: '전설의 시간 여행자 토끼',
        description: '시간을 넘어 매일의 성장을 가꾸는 전설의 토끼 대장!',
        badgeEmoji: '🚀',
        quote: '30일 완전 정복! 너는 매일 새로워지는 기적의 어린이!',
      },
    ],
  },
];

export const DYNAMIC_PRAISES = [
  {
    praiseMessage: "우와! 오늘도 아침 미션을 씩씩하게 완성했구나! 멋진 마음으로 시작하는 오늘 하루는 단연 최고일 거야!",
    luckyFortune: "오늘 학교에서 예상치 못한 즐거운 웃음이나 작은 선물이 찾아올 거예요!",
    badgeTitle: "오늘의 아침 긍정 왕"
  },
  {
    praiseMessage: "스스로 약속을 지킨 너의 모습이 정말 아름답고 빛나! 거울 속 너에게도 최고의 박수를 보내줘!",
    luckyFortune: "오늘 만나는 사람들에게 너의 멋진 미소를 나누어주면 2배로 좋은 일이 생겨요!",
    badgeTitle: "마음의 미소 천사"
  },
  {
    praiseMessage: "아침의 작은 성공 하나가 너를 더욱 크고 튼튼하게 만들어주고 있어! 매일 달라지는 너의 기적에 감동이야!",
    luckyFortune: "오늘 공부나 운동을 할 때 집중력이 퐁퐁 샘솟아 멋지게 해낼 수 있어요!",
    badgeTitle: "당당한 슈퍼히어로"
  },
  {
    praiseMessage: "우주에서 가장 소중한 어린이가 여기 있네! 내면의 단단한 자아존중감 싹이 쑥쑥 자라고 있어!",
    luckyFortune: "오늘 친구와 함께 나누는 이야기가 아주 즐겁고 마음이 따뜻해질 거예요!",
    badgeTitle: "자존감 박사님"
  }
];
