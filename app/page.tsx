"use client";

import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";


const groups = [
  {
    name: "Meloop",
    concept: "Fresh Y2K Teen Pop • Cute • Bright • Nostalgic - Girl Group",
    tags: ["Cute", "Fresh", "Y2K", "Teen", "Bright", "Nostalgic", "First Love", "Soft Pop"],
    members: ["Yuna", "Mina", "Chaeri", "Sora"],
  },

  {
    name: "Lunaris",
    concept: "Dreamy Ethereal Fantasy • Emotional • Angelic - Girl Group",
    tags: ["Dreamy", "Ethereal", "Emotional", "Angelic", "Soft", "Vocal", "Fantasy", "Sad"],
    members: ["Aria", "Nari", "Yejin", "Luna", "Hina", "Miyu"],
  },

  {
    name: "Pixiq",
    concept: "Hyperpop Chaos • Experimental • TikTok Energy - Girl Group",
    tags: ["Hyperpop", "Chaotic", "Crazy", "Colorful", "Experimental", "Energetic", "TikTok", "Gen Z"],
    members: ["Kiki", "Momo", "Rin"],
  },

  {
    name: "Veloura",
    concept: "Luxury Elegant Fashion • Glamour • Chic - Girl Group",
    tags: ["Luxury", "Elegant", "Fashion", "Rich", "Feminine", "Glamour", "High Class", "Chic"],
    members: ["Mya", "Seline", "Vivian", "Aerin", "Roséa"],
  },

  {
    name: "Seraphyne",
    concept: "Angelic Dark Fantasy • Mystic • Cinematic - Girl Group",
    tags: ["Angelic", "Fantasy", "Dark", "Mystic", "Cinematic", "Emotional", "Heaven", "Dramatic"],
    members: ["Celestia", "Rina", "Elyse", "Naomi", "Sihyeon", "Yuri", "Aoi"],
  },

  {
    name: "Vyxen",
    concept: "Dark Powerful EDM • Girl Crush • Intense - Girl Group",
    tags: ["Dark", "Powerful", "Girl Crush", "EDM", "Cinematic", "Intense", "Performance", "Confidence"],
    members: ["Elsyn", "Ciaa", "Lyora", "Zélia", "Kyren"],
  },

  {
    name: "Noctra",
    concept: "Cyberpunk Futuristic • Neon • Techwear • Aggressive - Girl Group",
    tags: ["Cyberpunk", "Futuristic", "Dark", "Techwear", "Neon", "Aggressive", "EDM", "Digital"],
    members: ["Nyx", "Reina"],
  },

  {
    name: "Venom",
    concept: "Villain Revenge • Dark • Aggressive • Performance - Girl Group",
    tags: ["Villain", "Evil", "Aggressive", "Powerful", "Dark", "Revenge", "Intense", "Performance"],
    members: ["Vera", "Onyx", "Raven", "Dahlia", "Kira", "Lethia"],
  },

  {
    name: "NovaNine",
    concept: "Sci-Fi Global Pop • Youth • Bright • Mainstream - Boy Group",
    tags: ["Global", "Pop", "Bright", "Futuristic", "Space", "Youth", "Clean", "Mainstream"],
    members: ["Leo", "Yuto", "Kai", "Renji", "Taeyang", "Jin"],
  },

  {
    name: "Astrax",
    concept: "Futuristic Experimental • Sci-Fi • Electronic - Boy Group",
    tags: ["Experimental", "Futuristic", "Sci-Fi", "Electronic", "Avant-Garde", "Cyber", "Creative", "Conceptual"],
    members: ["Zen", "Ray", "Noa", "Jisung"],
  },

  {
    name: "Eclise",
    concept: "Dark Sensual Cinematic • Emotional • Obsessive - Boy Group",
    tags: ["Dark", "Sensual", "Cinematic", "Mysterious", "Emotional", "Dramatic", "Obsession", "Luxury"],
    members: ["MJ", "Woo", "Tae", "Matt", "Aki", "Nox", "Eli"],
  },

  {
    name: "Hexa",
    concept: "Mystic Witchcore • Fantasy • Ritual • Dramatic - Boy Group",
    tags: ["Witchcore", "Mystic", "Magic", "Dark", "Fantasy", "Ritual", "Performance", "Dramatic"],
    members: ["Orion", "Cain", "Ezra", "Noir", "Seth", "Luca", "Haze", "Iris"],
  },

  {
    name: "Crimson",
    concept: "Alternative Rock • Rebellious • Emotional • Live Band - Boy Group",
    tags: ["Rock", "Alternative", "Band", "Rebellious", "Emotional", "Guitar", "Intense", "Live"],
    members: ["Axel", "Jae", "Rio"],
  },

  {
    name: "Blitz",
    concept: "EDM Festival • Party • Dance • Hype Energy - Boy Group",
    tags: ["EDM", "Festival", "Party", "Dance", "Energy", "Electronic", "Hype", "Performance"],
    members: ["Max", "Eden", "Theo", "Kian", "Minjun", "Zay"],
  },

  {
    name: "RiotX",
    concept: "Street Hip-Hop • Aggressive • Rap • Rebellious - Boy Group",
    tags: ["Hip-Hop", "Street", "Aggressive", "Rap", "Rebellious", "Powerful", "Dark", "Performance"],
    members: ["Kane", "Minho", "Rex", "Juno"],
  },
];

const styleOptions = [
  { value: "Y2K", labels: { Français: "Y2K", English: "Y2K", Deutsch: "Y2K", Español: "Y2K", Português: "Y2K", 中文: "Y2K", 日本語: "Y2K", 한국어: "Y2K", Italiano: "Y2K" } },
  { value: "Soft Pop", labels: { Français: "Pop douce", English: "Soft Pop", Deutsch: "Sanfter Pop", Español: "Pop suave", Português: "Pop suave", 中文: "柔和流行", 日本語: "ソフトポップ", 한국어: "소프트 팝", Italiano: "Pop dolce" } },
  { value: "Global Pop", labels: { Français: "Pop globale", English: "Global Pop", Deutsch: "Globaler Pop", Español: "Pop global", Português: "Pop global", 中文: "全球流行", 日本語: "グローバルポップ", 한국어: "글로벌 팝", Italiano: "Pop globale" } },
  { value: "EDM", labels: { Français: "EDM", English: "EDM", Deutsch: "EDM", Español: "EDM", Português: "EDM", 中文: "EDM", 日本語: "EDM", 한국어: "EDM", Italiano: "EDM" } },
  { value: "Hyperpop", labels: { Français: "Hyperpop", English: "Hyperpop", Deutsch: "Hyperpop", Español: "Hyperpop", Português: "Hyperpop", 中文: "超流行", 日本語: "ハイパーポップ", 한국어: "하이퍼팝", Italiano: "Hyperpop" } },
  { value: "Hip-Hop", labels: { Français: "Hip-Hop", English: "Hip-Hop", Deutsch: "Hip-Hop", Español: "Hip-Hop", Português: "Hip-Hop", 中文: "嘻哈", 日本語: "ヒップホップ", 한국어: "힙합", Italiano: "Hip-Hop" } },
  { value: "Rock", labels: { Français: "Rock", English: "Rock", Deutsch: "Rock", Español: "Rock", Português: "Rock", 中文: "摇滚", 日本語: "ロック", 한국어: "록", Italiano: "Rock" } },
  { value: "Alternative", labels: { Français: "Alternative", English: "Alternative", Deutsch: "Alternative", Español: "Alternativo", Português: "Alternativo", 中文: "另类", 日本語: "オルタナティブ", 한국어: "얼터너티브", Italiano: "Alternativo" } },
  { value: "Cyberpunk", labels: { Français: "Cyberpunk", English: "Cyberpunk", Deutsch: "Cyberpunk", Español: "Cyberpunk", Português: "Cyberpunk", 中文: "赛博朋克", 日本語: "サイバーパンク", 한국어: "사이버펑크", Italiano: "Cyberpunk" } },
  { value: "Futuristic", labels: { Français: "Futuriste", English: "Futuristic", Deutsch: "Futuristisch", Español: "Futurista", Português: "Futurista", 中文: "未来感", 日本語: "未来的", 한국어: "미래적", Italiano: "Futuristico" } },
  { value: "Cinematic", labels: { Français: "Cinématique", English: "Cinematic", Deutsch: "Filmisch", Español: "Cinemático", Português: "Cinemático", 中文: "电影感", 日本語: "シネマティック", 한국어: "시네마틱", Italiano: "Cinematografico" } },
  { value: "Luxury", labels: { Français: "Luxe", English: "Luxury", Deutsch: "Luxus", Español: "Lujo", Português: "Luxo", 中文: "奢华", 日本語: "ラグジュアリー", 한국어: "럭셔리", Italiano: "Lusso" } },
  { value: "Fantasy", labels: { Français: "Fantaisie", English: "Fantasy", Deutsch: "Fantasy", Español: "Fantasía", Português: "Fantasia", 中文: "幻想", 日本語: "ファンタジー", 한국어: "판타지", Italiano: "Fantasy" } },
  { value: "Witchcore", labels: { Français: "Witchcore", English: "Witchcore", Deutsch: "Witchcore", Español: "Witchcore", Português: "Witchcore", 中文: "女巫风", 日本語: "ウィッチコア", 한국어: "위치코어", Italiano: "Witchcore" } },
];

const moodOptions = [
  { value: "Cute", labels: { Français: "Mignon", English: "Cute", Deutsch: "Niedlich", Español: "Tierno", Português: "Fofo", 中文: "可爱", 日本語: "かわいい", 한국어: "귀여운", Italiano: "Carino" } },
  { value: "Fresh", labels: { Français: "Frais", English: "Fresh", Deutsch: "Frisch", Español: "Fresco", Português: "Fresco", 中文: "清新", 日本語: "フレッシュ", 한국어: "상큼한", Italiano: "Fresco" } },
  { value: "Bright", labels: { Français: "Lumineux", English: "Bright", Deutsch: "Hell", Español: "Luminoso", Português: "Luminoso", 中文: "明亮", 日本語: "明るい", 한국어: "밝은", Italiano: "Luminoso" } },
  { value: "Dreamy", labels: { Français: "Rêveur", English: "Dreamy", Deutsch: "Träumerisch", Español: "Soñador", Português: "Sonhador", 中文: "梦幻", 日本語: "夢のような", 한국어: "몽환적인", Italiano: "Sognante" } },
  { value: "Ethereal", labels: { Français: "Éthéré", English: "Ethereal", Deutsch: "Ätherisch", Español: "Etéreo", Português: "Etéreo", 中文: "空灵", 日本語: "エーテリアル", 한국어: "천상의", Italiano: "Etereo" } },
  { value: "Emotional", labels: { Français: "Émotionnel", English: "Emotional", Deutsch: "Emotional", Español: "Emocional", Português: "Emocional", 中文: "情感化", 日本語: "感情的", 한국어: "감성적인", Italiano: "Emotivo" } },
  { value: "Mysterious", labels: { Français: "Mystérieux", English: "Mysterious", Deutsch: "Mysteriös", Español: "Misterioso", Português: "Misterioso", 中文: "神秘", 日本語: "ミステリアス", 한국어: "신비로운", Italiano: "Misterioso" } },
  { value: "Sensual", labels: { Français: "Sensuel", English: "Sensual", Deutsch: "Sinnlich", Español: "Sensual", Português: "Sensual", 中文: "性感", 日本語: "官能的", 한국어: "감각적인", Italiano: "Sensuale" } },
  { value: "Dark", labels: { Français: "Sombre", English: "Dark", Deutsch: "Dunkel", Español: "Oscuro", Português: "Sombrio", 中文: "黑暗", 日本語: "ダーク", 한국어: "다크", Italiano: "Scuro" } },
  { value: "Powerful", labels: { Français: "Puissant", English: "Powerful", Deutsch: "Kraftvoll", Español: "Poderoso", Português: "Poderoso", 中文: "强烈", 日本語: "力強い", 한국어: "강렬한", Italiano: "Potente" } },
  { value: "Chaotic", labels: { Français: "Chaotique", English: "Chaotic", Deutsch: "Chaotisch", Español: "Caótico", Português: "Caótico", 中文: "混乱", 日本語: "カオス", 한국어: "혼돈의", Italiano: "Caotico" } },
  { value: "Aggressive", labels: { Français: "Agressif", English: "Aggressive", Deutsch: "Aggressiv", Español: "Agresivo", Português: "Agressivo", 中文: "攻击性", 日本語: "アグレッシブ", 한국어: "공격적인", Italiano: "Aggressivo" } },
];

const themeOptions = [
  { value: "First Love", labels: { Français: "Premier amour", English: "First Love", Deutsch: "Erste Liebe", Español: "Primer amor", Português: "Primeiro amor", 中文: "初恋", 日本語: "初恋", 한국어: "첫사랑", Italiano: "Primo amore" } },
  { value: "Nostalgia", labels: { Français: "Nostalgie", English: "Nostalgia", Deutsch: "Nostalgie", Español: "Nostalgia", Português: "Nostalgia", 中文: "怀旧", 日本語: "ノスタルジア", 한국어: "향수", Italiano: "Nostalgia" } },
  { value: "Youth", labels: { Français: "Jeunesse", English: "Youth", Deutsch: "Jugend", Español: "Juventud", Português: "Juventude", 中文: "青春", 日本語: "青春", 한국어: "청춘", Italiano: "Giovinezza" } },
  { value: "Confidence", labels: { Français: "Confiance", English: "Confidence", Deutsch: "Selbstvertrauen", Español: "Confianza", Português: "Confiança", 中文: "自信", 日本語: "自信", 한국어: "자신감", Italiano: "Sicurezza" } },
  { value: "Obsession", labels: { Français: "Obsession", English: "Obsession", Deutsch: "Besessenheit", Español: "Obsesión", Português: "Obsessão", 中文: "执念", 日本語: "執着", 한국어: "집착", Italiano: "Ossessione" } },
  { value: "Revenge", labels: { Français: "Vengeance", English: "Revenge", Deutsch: "Rache", Español: "Venganza", Português: "Vingança", 中文: "复仇", 日本語: "復讐", 한국어: "복수", Italiano: "Vendetta" } },
  { value: "Villain", labels: { Français: "Méchant", English: "Villain", Deutsch: "Bösewicht", Español: "Villano", Português: "Vilão", 中文: "反派", 日本語: "悪役", 한국어: "빌런", Italiano: "Cattivo" } },
  { value: "Magic", labels: { Français: "Magie", English: "Magic", Deutsch: "Magie", Español: "Magia", Português: "Magia", 中文: "魔法", 日本語: "魔法", 한국어: "마법", Italiano: "Magia" } },
  { value: "Ritual", labels: { Français: "Rituel", English: "Ritual", Deutsch: "Ritual", Español: "Ritual", Português: "Ritual", 中文: "仪式", 日本語: "儀式", 한국어: "의식", Italiano: "Rituale" } },
  { value: "Space", labels: { Français: "Espace", English: "Space", Deutsch: "Weltraum", Español: "Espacio", Português: "Espaço", 中文: "太空", 日本語: "宇宙", 한국어: "우주", Italiano: "Spazio" } },
  { value: "Digital World", labels: { Français: "Monde digital", English: "Digital World", Deutsch: "Digitale Welt", Español: "Mundo digital", Português: "Mundo digital", 中文: "数字世界", 日本語: "デジタル世界", 한국어: "디지털 세계", Italiano: "Mondo digitale" } },
  { value: "High Fashion", labels: { Français: "Haute couture", English: "High Fashion", Deutsch: "High Fashion", Español: "Alta moda", Português: "Alta moda", 中文: "高级时装", 日本語: "ハイファッション", 한국어: "하이패션", Italiano: "Alta moda" } },
  { value: "Angel", labels: { Français: "Ange", English: "Angel", Deutsch: "Engel", Español: "Ángel", Português: "Anjo", 中文: "天使", 日本語: "天使", 한국어: "천사", Italiano: "Angelo" } },
  { value: "Rebellion", labels: { Français: "Rébellion", English: "Rebellion", Deutsch: "Rebellion", Español: "Rebelión", Português: "Rebelião", 中文: "叛逆", 日本語: "反逆", 한국어: "반항", Italiano: "Ribellione" } },
];

const languages = [
  { value: "中文", label: "🇨🇳 中文" },
  { value: "한국어", label: "🇰🇷 한국어" },
  { value: "Deutsch", label: "🇩🇪 Deutsch" },
  { value: "English", label: "🇬🇧 English" },
  { value: "Español", label: "🇪🇸 Español" },
  { value: "Français", label: "🇫🇷 Français" },
  { value: "Italiano", label: "🇮🇹 Italiano" },
  { value: "日本語", label: "🇯🇵 日本語" },
  { value: "Português", label: "🇵🇹 Português" },
];

const phonePlaceholders: Record<string, string> = {
  Français: "+33 6 12 34 56 78",
  English: "+1 202 555 0147",
  Deutsch: "+49 1512 3456789",
  Español: "+34 612 34 56 78",
  Italiano: "+39 312 345 6789",
  Português: "+351 912 345 678",
  日本語: "+81 90 1234 5678",
  한국어: "+82 10 1234 5678",
  中文: "+86 138 0013 8000",
};

const translations = {
  English: {
    signInText: "Sign in to access the studio, save your songs and generate K-pop concepts.",
    google: "Google",
    apple: "Apple",
    phone: "Phone",
    mail: "E-mail",
    phonePlaceholder: "Phone number with country code",
    sendCode: "Send Code",
    codePlaceholder: "Enter SMS code",
    verifyCode: "Verify Code",
    unlimited: "Unlimited Access Active",
    credits: "Credits Available",
    creditInfo: "1 credit = 1 song • Song generation uses 3 credits",
    plan: "Unlimited Plan — €12/month",
    promo: "Promo Code",
    footer: "12 free credits every 24 hours • Maximum 30 credits • 1 bonus credit daily for inactive users",
    back: "← Back To Studio",
    group: "Group",
    style: "Style",
    mood: "Mood",
    theme: "Theme",
    generatedSongs: "Generated Songs",
    comebackConcept: "Comeback Concept",
    savedSongs: "Saved Songs",
    logout: "Log Out",
    signedIn: "Signed in as",
    songTitle: "Song Title...",
    musicStyle: "Music Style...",
    moodPlaceholder: "Mood...",
    themePlaceholder: "Theme...",
    structure: "Song Structure...",
    vocal: "Vocal Direction...",
    lyrics: "Lyrics...",
    chooseGroup: "Choose A Group",
    generateConcept: "Generate Comeback Concept",
    generateSongs: "Generate Songs",
  },

  Français: {
    signInText: "Connectez-vous pour accéder au studio, sauvegarder vos chansons et générer des concepts K-pop.",
    google: "Google",
    apple: "Apple",
    phone: "Téléphone",
    mail: "E-mail",
    phonePlaceholder: "Numéro avec indicatif pays",
    sendCode: "Envoyer le code",
    codePlaceholder: "Entrez le code SMS",
    verifyCode: "Vérifier le code",
    unlimited: "Accès illimité actif",
    credits: "Crédits disponibles",
    creditInfo: "1 crédit = 1 chanson • Une génération utilise 3 crédits",
    plan: "Offre illimitée — 12€/mois",
    promo: "Code promo",
    footer: "12 crédits gratuits toutes les 24h • Maximum 30 crédits • 1 crédit bonus par jour d’inactivité",
    back: "← Retour au studio",
    group: "Groupe",
    style: "Style",
    mood: "Ambiance",
    theme: "Thème",
    generatedSongs: "Chansons générées",
    comebackConcept: "Concept de comeback",
    savedSongs: "Chansons sauvegardées",
    logout: "Déconnexion",
    signedIn: "Connecté en tant que",
    songTitle: "Titre de la chanson...",
    musicStyle: "Style musical...",
    moodPlaceholder: "Ambiance...",
    themePlaceholder: "Thème...",
    structure: "Structure de la chanson...",
    vocal: "Direction vocale...",
    lyrics: "Paroles...",
    chooseGroup: "Choisir un groupe",
    generateConcept: "Générer le concept de comeback",
    generateSongs: "Générer les chansons",
  },

  한국어: {
    signInText: "로그인하고, 노래를 저장하고, K팝 콘텐츠를 만들어보세요.",
    google: "Google",
    apple: "Apple",
    phone: "전화번호",
    mail: "이메일",
    phonePlaceholder: "국가번호 포함 전화번호",
    sendCode: "코드 보내기",
    codePlaceholder: "SMS 코드 입력",
    verifyCode: "코드 확인",
    unlimited: "무제한 이용 활성화",
    credits: "크레딧 사용 가능",
    creditInfo: "1 크레딧 = 1곡 • 생성 1회는 3 크레딧 사용",
    plan: "무제한 플랜 — 월 €12",
    promo: "프로모션 코드",
    footer: "24시간마다 무료 12 크레딧 • 최대 30 크레딧 • 미사용 시 하루 1 보너스 크레딧",
    back: "← 스튜디오로 돌아가기",
    group: "그룹",
    style: "스타일",
    mood: "무드",
    theme: "테마",
    generatedSongs: "생성된 곡",
    comebackConcept: "컴백 콘셉트",
    savedSongs: "저장된 곡",
    logout: "로그아웃",
    signedIn: "로그인 계정",
    songTitle: "곡 제목...",
    musicStyle: "음악 스타일...",
    moodPlaceholder: "무드...",
    themePlaceholder: "테마...",
    structure: "곡 구성...",
    vocal: "보컬 방향...",
    lyrics: "가사...",
    chooseGroup: "그룹 선택",
    generateConcept: "컴백 콘셉트 생성",
    generateSongs: "곡 생성",
  },

  中文: {
    signInText: "登录以进入工作室，保存歌曲并生成 K-pop 概念。",
    google: "Google",
    apple: "Apple",
    phone: "手机号",
    mail: "邮箱",
    phonePlaceholder: "带国家区号的手机号",
    sendCode: "发送验证码",
    codePlaceholder: "输入短信验证码",
    verifyCode: "验证验证码",
    unlimited: "无限访问已激活",
    credits: "可用积分",
    creditInfo: "1 积分 = 1 首歌 • 每次生成使用 3 积分",
    plan: "无限套餐 — €12/月",
    promo: "优惠码",
    footer: "每 24 小时免费 12 积分 • 最多 30 积分 • 每日未使用奖励 1 积分",
    back: "← 返回工作室",
    group: "组合",
    style: "风格",
    mood: "氛围",
    theme: "主题",
    generatedSongs: "已生成歌曲",
    comebackConcept: "回归概念",
    savedSongs: "已保存歌曲",
    logout: "退出登录",
    signedIn: "当前登录",
    songTitle: "歌曲标题...",
    musicStyle: "音乐风格...",
    moodPlaceholder: "氛围...",
    themePlaceholder: "主题...",
    structure: "歌曲结构...",
    vocal: "声乐方向...",
    lyrics: "歌词...",
    chooseGroup: "选择组合",
    generateConcept: "生成回归概念",
    generateSongs: "生成歌曲",
  },

  日本語: {
    signInText: "ログインしてスタジオにアクセスし、曲を保存してK-popコンセプトを生成しましょう。",
    google: "Google",
    apple: "Apple",
    phone: "電話番号",
    mail: "メールアドレス",
    phonePlaceholder: "国番号付き電話番号",
    sendCode: "コードを送信",
    codePlaceholder: "SMSコードを入力",
    verifyCode: "コードを確認",
    unlimited: "無制限アクセス有効",
    credits: "利用可能クレジット",
    creditInfo: "1クレジット = 1曲 • 生成には3クレジット必要",
    plan: "無制限プラン — 月€12",
    promo: "プロモコード",
    footer: "24時間ごとに無料12クレジット • 最大30クレジット • 未使用で毎日1ボーナスクレジット",
    back: "← スタジオに戻る",
    group: "グループ",
    style: "スタイル",
    mood: "ムード",
    theme: "テーマ",
    generatedSongs: "生成された曲",
    comebackConcept: "カムバックコンセプト",
    savedSongs: "保存された曲",
    logout: "ログアウト",
    signedIn: "ログイン中",
    songTitle: "曲名...",
    musicStyle: "音楽スタイル...",
    moodPlaceholder: "ムード...",
    themePlaceholder: "テーマ...",
    structure: "曲の構成...",
    vocal: "ボーカル方向...",
    lyrics: "歌詞...",
    chooseGroup: "グループを選択",
    generateConcept: "カムバックコンセプト生成",
    generateSongs: "曲を生成",
  },

  Español: {
    signInText: "Inicia sesión para acceder al estudio, guardar tus canciones y generar conceptos K-pop.",
    google: "Google",
    apple: "Apple",
    phone: "Teléfono",
    mail: "Correo electrónico",
    phonePlaceholder: "Número con código de país",
    sendCode: "Enviar código",
    codePlaceholder: "Introduce el código SMS",
    verifyCode: "Verificar código",
    unlimited: "Acceso ilimitado activo",
    credits: "Créditos disponibles",
    creditInfo: "1 crédito = 1 canción • Una generación usa 3 créditos",
    plan: "Plan ilimitado — 12€/mes",
    promo: "Código promocional",
    footer: "12 créditos gratis cada 24h • Máximo 30 créditos • 1 crédito bonus diario por inactividad",
    back: "← Volver al estudio",
    group: "Grupo",
    style: "Estilo",
    mood: "Ambiente",
    theme: "Tema",
    generatedSongs: "Canciones generadas",
    comebackConcept: "Concepto de comeback",
    savedSongs: "Canciones guardadas",
    logout: "Cerrar sesión",
    signedIn: "Conectado como",
    songTitle: "Título de la canción...",
    musicStyle: "Estilo musical...",
    moodPlaceholder: "Ambiente...",
    themePlaceholder: "Tema...",
    structure: "Estructura de la canción...",
    vocal: "Dirección vocal...",
    lyrics: "Letra...",
    chooseGroup: "Elegir grupo",
    generateConcept: "Generar concepto de comeback",
    generateSongs: "Generar canciones",
  },

  Italiano: {
    signInText: "Accedi allo studio, salva le tue canzoni e genera concept K-pop.",
    google: "Google",
    apple: "Apple",
    phone: "Telefono",
    mail: "Indirizzo email",
    phonePlaceholder: "Numero con prefisso internazionale",
    sendCode: "Invia codice",
    codePlaceholder: "Inserisci codice SMS",
    verifyCode: "Verifica codice",
    unlimited: "Accesso illimitato attivo",
    credits: "Crediti disponibili",
    creditInfo: "1 credito = 1 canzone • Una generazione usa 3 crediti",
    plan: "Piano illimitato — 12€/mese",
    promo: "Codice promo",
    footer: "12 crediti gratis ogni 24h • Massimo 30 crediti • 1 credito bonus al giorno per inattività",
    back: "← Torna allo studio",
    group: "Gruppo",
    style: "Stile",
    mood: "Mood",
    theme: "Tema",
    generatedSongs: "Canzoni generate",
    comebackConcept: "Concept comeback",
    savedSongs: "Canzoni salvate",
    logout: "Esci",
    signedIn: "Accesso come",
    songTitle: "Titolo canzone...",
    musicStyle: "Stile musicale...",
    moodPlaceholder: "Mood...",
    themePlaceholder: "Tema...",
    structure: "Struttura canzone...",
    vocal: "Direzione vocale...",
    lyrics: "Testo...",
    chooseGroup: "Scegli un gruppo",
    generateConcept: "Genera concept comeback",
    generateSongs: "Genera canzoni",
  },

  Deutsch: {
    signInText: "Melde dich an, um das Studio zu nutzen, Songs zu speichern und K-pop-Konzepte zu erstellen.",
    google: "Google",
    apple: "Apple",
    phone: "Telefon",
    mail: "E-Mail",
    phonePlaceholder: "Telefonnummer mit Ländercode",
    sendCode: "Code senden",
    codePlaceholder: "SMS-Code eingeben",
    verifyCode: "Code bestätigen",
    unlimited: "Unbegrenzter Zugriff aktiv",
    credits: "Credits verfügbar",
    creditInfo: "1 Credit = 1 Song • Eine Generierung nutzt 3 Credits",
    plan: "Unbegrenzter Plan — 12€/Monat",
    promo: "Promo-Code",
    footer: "12 kostenlose Credits alle 24h • Maximum 30 Credits • 1 Bonus-Credit täglich bei Inaktivität",
    back: "← Zurück zum Studio",
    group: "Gruppe",
    style: "Stil",
    mood: "Stimmung",
    theme: "Thema",
    generatedSongs: "Generierte Songs",
    comebackConcept: "Comeback-Konzept",
    savedSongs: "Gespeicherte Songs",
    logout: "Abmelden",
    signedIn: "Angemeldet als",
    songTitle: "Songtitel...",
    musicStyle: "Musikstil...",
    moodPlaceholder: "Stimmung...",
    themePlaceholder: "Thema...",
    structure: "Songstruktur...",
    vocal: "Vokale Richtung...",
    lyrics: "Lyrics...",
    chooseGroup: "Gruppe auswählen",
    generateConcept: "Comeback-Konzept erstellen",
    generateSongs: "Songs erstellen",
  },

  Português: {
    signInText: "Entre para acessar o estúdio, salvar suas músicas e gerar conceitos K-pop.",
    google: "Google",
    apple: "Apple",
    phone: "Telefone",
    mail: "E-mail",
    phonePlaceholder: "Número con código del país",
    sendCode: "Enviar código",
    codePlaceholder: "Digite el código SMS",
    verifyCode: "Verificar código",
    unlimited: "Acceso ilimitado activo",
    credits: "Créditos disponibles",
    creditInfo: "1 crédito = 1 música • Una generación usa 3 créditos",
    plan: "Plan ilimitado — €12/mês",
    promo: "Código promocional",
    footer: "12 créditos grátis a cada 24h • Máximo 30 créditos • 1 crédito bônus diário por inatividade",
    back: "← Voltar ao estúdio",
    group: "Grupo",
    style: "Estilo",
    mood: "Clima",
    theme: "Tema",
    generatedSongs: "Músicas geradas",
    comebackConcept: "Conceito de comeback",
    savedSongs: "Músicas salvas",
    logout: "Sair",
    signedIn: "Conectado como",
    songTitle: "Título da música...",
    musicStyle: "Estilo musical...",
    moodPlaceholder: "Clima...",
    themePlaceholder: "Tema...",
    structure: "Estrutura da música...",
    vocal: "Direção vocal...",
    lyrics: "Letra...",
    chooseGroup: "Escolher grupo",
    generateConcept: "Gerar conceito de comeback",
    generateSongs: "Gerar músicas",
  },
};

export default function Home() {
  const [title, setTitle] = useState("");
  const [style, setStyle] = useState<string[]>([]);
const [mood, setMood] = useState<string[]>([]);
const [theme, setTheme] = useState<string[]>([]);
  const [lyrics, setLyrics] = useState("");
  const [structure, setStructure] = useState("");
  const [vocalDirection, setVocalDirection] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("Vyxen");
  const [showResults, setShowResults] = useState(false);
  const [generatedConcept, setGeneratedConcept] = useState("");
  const [generatedIdeas, setGeneratedIdeas] = useState<any[]>([]);
  const [savedSongs, setSavedSongs] = useState<any[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [credits, setCredits] = useState(12);
  const [language, setLanguage] = useState("English");
  const [isPremium, setIsPremium] = useState(false);
  const [hasUnlimitedCode, setHasUnlimitedCode] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [phoneCodeSent, setPhoneCodeSent] = useState(false);

  const t = translations[language as keyof typeof translations];
  const isUnlimited = isPremium || hasUnlimitedCode;
  const group = groups.find((g) => g.name === selectedGroup);
  const recommendedGroups = getRecommendedGroups();
async function signInWithGoogle() {
  await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      queryParams: {
        prompt: "select_account",
      },
    },
  });
}
async function signInWithApple() {
  await supabase.auth.signInWithOAuth({
    provider: "apple",
  });
}

async function signInWithEmail() {
  const email = prompt("Enter your e-mail");

  if (!email) return;

  const { error } = await supabase.auth.signInWithOtp({
    email,
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Magic link sent to your e-mail.");
}

function getOptionLabel(option: {
  value: string;
  labels: Record<string, string>;
}) {
  return (
    option.labels[language] ||
    option.labels.English ||
    option.value
  );
}
function getTagLabel(tag: string) {
  const normalizedTag = tag.toLowerCase();

  const allOptions = [
    ...styleOptions,
    ...moodOptions,
    ...themeOptions,
  ];

  const found = allOptions.find(
    (option) =>
      option.value.toLowerCase() === normalizedTag
  );

  if (found) {
    return (
      found.labels[language] ||
      found.labels.English ||
      found.value
    );
  }

  return tag.charAt(0).toUpperCase() + tag.slice(1);
}
function toggleOption(
  value: string,

  selected: string[],
  setter: React.Dispatch<React.SetStateAction<string[]>>
) {
  if (selected.includes(value)) {
    setter(selected.filter((item) => item !== value));
    return;
  }

  if (selected.length >= 3) {
    alert("Maximum 3 choices.");
    return;
  }

  setter([...selected, value]);
}
function getRecommendedGroups() {
  const selectedTags = [...style, ...mood, ...theme].map((tag) =>
    tag.toLowerCase()
  );

  return groups
    .map((group) => {
      const matchedTags = group.tags.filter((tag) =>
        selectedTags.some(
          (selected) =>
            tag.toLowerCase().includes(selected) ||
            selected.includes(tag.toLowerCase())
        )
      );

      return {
        ...group,
        score: matchedTags.length,
        matchedTags,
      };
    })
    .filter((group) => group.score > 0)
    .sort((a, b) => b.score - a.score);
}
  function LanguageSelector() {
    return (
      <div className="fixed top-5 right-5 z-50">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-black/80 border border-pink-500/50 text-white px-4 py-3 rounded-2xl backdrop-blur-xl shadow-2xl"
        >
          {languages.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  function createSongIdeas() {
    return [
      {
        title: `${title} - Performance Version`,
        style: `${style.join(", ")} / Stage Mix`,
        description: "Performance-focused stage version.",
      },
      {
        title: `${title} - Vocal Version`,
        style: `${style.join(", ")} / Vocal Mix`,
        description: "Emotional version focused on vocals.",
      },
      {
        title: `${title} - Concept Version`,
        style: `${style.join(", ")} / Cinematic`,
        description: "Cinematic comeback version.",
      },
    ];
  }

  function generateComebackConcept() {
    const generated = `
ALBUM NAME
"${title || "NO SIGNAL"}"

CONCEPT
A ${mood[0] || "dark"} comeback for ${selectedGroup}
inspired by ${theme[0] || "obsession"}.

MV AESTHETIC
Neon lights, luxury visuals,
dramatic shadows and cyberpunk fashion.

STAGE ATMOSPHERE
Explosive choreography and emotional vocals.

TEASER QUOTE
"We were never meant to be saved."
`;

    setGeneratedConcept(generated);
  }

  async function generateSong() {
    if (!title) {
      alert("Add a title.");
      return;
    }

    if (style.length === 0) {
      alert("Add a style.");
      return;
    }

    if (!isUnlimited && credits < 3) {
      alert("Not enough credits. Wait for recharge or buy premium.");
      return;
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (!user) {
      alert("You must be signed in.");
      return;
    }

    const newSong = {
      title,
      style: style.join(", "),
      group_name: selectedGroup,
      user_id: user.id,
    };

    const { data, error } = await supabase
      .from("songs")
      .insert(newSong)
      .select()
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    if (!isUnlimited) {
      setCredits((prev) => prev - 3);
    }

    const localSong = {
      title: data.title,
      style: data.style,
      group: data.group_name,
      createdAt: new Date(data.created_at).toLocaleString(),
    };

    setSavedSongs((prev) => [localSong, ...prev]);
    setGeneratedIdeas(createSongIdeas());
    setShowResults(true);
  }

  async function sendPhoneCode() {
    const { error } = await supabase.auth.signInWithOtp({
      phone: phoneNumber,
    });

    if (error) {
      alert(error.message);
      return;
    }

    setPhoneCodeSent(true);
    alert("Code sent.");
  }

  async function verifyPhoneCode() {
    const { data, error } = await supabase.auth.verifyOtp({
      phone: phoneNumber,
      token: phoneOtp,
      type: "sms",
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (data.user) {
      setIsLoggedIn(true);
      setUserName(data.user.phone || "Phone User");
    }
  }

  useEffect(() => {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" && session?.user) {
      setIsLoggedIn(true);
      setUserName(
        session.user.user_metadata.full_name ||
          session.user.email ||
          session.user.phone ||
          "User"
      );
    }
  });

  return () => {
    subscription.unsubscribe();
  };
}, []);

  if (!isLoggedIn) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-pink-950 text-white flex items-center justify-center px-6">
      <LanguageSelector />

      <div className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-xl">
        <div className="text-center mb-10">
          <p className="text-pink-400 uppercase tracking-[0.4em] text-sm mb-4">
            Entertainment System
          </p>

          <h1 className="text-6xl font-black tracking-tight">
            K-Pop Studio AI
          </h1>

          <p className="text-gray-400 mt-6 text-lg">
            {t.signInText}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-xl mx-auto">
          <button
            onClick={signInWithGoogle}
            className="bg-white text-black p-4 rounded-2xl font-bold"
          >
            🌐 {t.google}
          </button>

          <button
            onClick={() => setPhoneCodeSent(true)}
            className="bg-pink-500 hover:bg-pink-600 p-4 rounded-2xl font-bold"
          >
            📱 {t.phone}
          </button>

          <button
            onClick={signInWithEmail}
            className="border border-pink-500 text-pink-400 hover:bg-pink-500/10 p-4 rounded-2xl font-bold"
          >
            📧 {t.mail}
          </button>
        </div>

        {phoneCodeSent && (
          <div className="mt-6 bg-black/30 border border-white/10 rounded-2xl p-5">
            <input
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder={phonePlaceholders[language]}
              className="w-full mb-3 p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white"
            />

            <button
              onClick={sendPhoneCode}
              className="w-full bg-pink-500 hover:bg-pink-600 p-4 rounded-2xl font-bold mb-3"
            >
              {t.sendCode}
            </button>

            <input
              value={phoneOtp}
              onChange={(e) => setPhoneOtp(e.target.value)}
              placeholder="123456"
              className="w-full mb-3 p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white"
            />

            <button
              onClick={verifyPhoneCode}
              className="w-full bg-white text-black p-4 rounded-2xl font-bold"
            >
              {t.verifyCode}
            </button>
          </div>
        )}

        <div className="mt-10 text-center">
          <p className="text-pink-400 font-bold text-lg">
            {isUnlimited ? t.unlimited : `${credits} ${t.credits}`}
          </p>

          {!isUnlimited && (
            <p className="text-gray-400 mt-2">
              {t.creditInfo}
            </p>
          )}

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <button
              onClick={() => setIsPremium(true)}
              className="bg-white text-black p-4 rounded-2xl font-bold"
            >
              {t.plan}
            </button>

            <button
              onClick={() => {
                const code = prompt("Enter your promo code");

                if (code === "-100%") {
                  setHasUnlimitedCode(true);
                  alert("Unlimited access activated!");
                } else {
                  alert("Invalid code.");
                }
              }}
              className="bg-pink-500 hover:bg-pink-600 p-4 rounded-2xl font-bold"
            >
              {t.promo}
            </button>
          </div>

          <p className="text-gray-500 text-sm mt-6">
            {t.footer}
          </p>
        </div>
      </div>
    </main>
  );
}

  if (showResults) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-pink-950 text-white px-6 py-12">
        <LanguageSelector />

        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => setShowResults(false)}
            className="mb-8 text-pink-400"
          >
            {t.back}
          </button>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
              <h1 className="text-4xl font-bold mb-6">{title}</h1>

              <p className="text-pink-400 mb-2">{t.group}</p>
              <p className="text-xl mb-6">{group?.name}</p>

              <p className="text-pink-400 mb-2">{t.style}</p>
              <p className="text-xl mb-6">{style.join(", ")}</p>

              <p className="text-pink-400 mb-2">{t.mood}</p>
              <p className="text-xl mb-6">{mood.join(", ")}</p>

              <p className="text-pink-400 mb-2">{t.theme}</p>
              <p className="text-xl mb-6">{theme.join(", ")}</p>

              <pre className="whitespace-pre-wrap font-sans bg-zinc-900 p-5 rounded-2xl text-gray-200">
                {lyrics || "No lyrics added."}
              </pre>
            </div>

            <div className="bg-zinc-950 border border-pink-500 rounded-3xl p-8">
              <h2 className="text-3xl font-bold mb-6">
                {t.generatedSongs}
              </h2>

              <div className="flex flex-col gap-4">
                {generatedIdeas.map((idea) => (
                  <div
                    key={idea.title}
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                  >
                    <h3 className="text-2xl font-bold">{idea.title}</h3>
                    <p className="text-pink-400 mt-1">{idea.style}</p>
                    <p className="text-gray-300 mt-3">{idea.description}</p>
                  </div>
                ))}
              </div>

              {generatedConcept && (
                <>
                  <h2 className="text-2xl font-bold mt-10 mb-4">
                    {t.comebackConcept}
                  </h2>

                  <pre className="whitespace-pre-wrap font-sans bg-black/40 p-5 rounded-2xl text-gray-300">
                    {generatedConcept}
                  </pre>
                </>
              )}
            </div>
          </div>

          {savedSongs.length > 0 && (
            <div className="mt-10 bg-white/5 border border-white/10 rounded-3xl p-6">
              <h2 className="text-2xl font-bold mb-4">
                {t.savedSongs}
              </h2>

              <div className="flex flex-col gap-4">
                {savedSongs.map((song) => (
                  <div
                    key={song.createdAt}
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                  >
                    <h3 className="text-xl font-bold">{song.title}</h3>
                    <p className="text-pink-400">{song.group}</p>
                    <p className="text-gray-300">{song.style}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {song.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-pink-950 text-white px-6 py-12">
      <LanguageSelector />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-pink-400 uppercase tracking-[0.4em] text-sm mb-4">
            Entertainment System
          </p>

          <h1 className="text-6xl font-black tracking-tight">
            K-Pop Studio AI
          </h1>

          <button
            onClick={async () => {
  await supabase.auth.signOut();
  setIsLoggedIn(false);
  setUserName("");
  setShowResults(false);
  setSavedSongs([]);
}}
            className="mt-6 border border-pink-500 text-pink-400 hover:bg-pink-500/10 px-6 py-3 rounded-2xl font-bold"
          >
            {t.logout}
          </button>

          <p className="text-gray-400 mt-4">
            {t.signedIn} {userName}
          </p>

          <p className="text-pink-400 font-bold mt-2">
            {isUnlimited ? t.unlimited : `${credits} ${t.credits}`}
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 shadow-2xl mb-10">
          <div className="flex flex-col gap-5">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.songTitle}
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white"
            />

            <div>
  <p className="text-pink-400 font-bold mb-3">{t.style}</p>
  <div className="flex flex-wrap gap-3">
    {styleOptions.map((option) => (
  <button
    key={option.value}
    type="button"
    onClick={() => toggleOption(option.value, style, setStyle)}
    className={`px-4 py-2 rounded-2xl border font-bold ${
      style.includes(option.value)
        ? "bg-pink-500 border-pink-400 text-white"
        : "bg-zinc-800 border-zinc-700 text-gray-300"
    }`}
  >
    {getOptionLabel(option)}
  </button>
))}
  </div>
</div>

<div>
  <p className="text-pink-400 font-bold mb-3">{t.mood}</p>
  <div className="flex flex-wrap gap-3">
    {moodOptions.map((option) => (
      <button
        key={option.value}
        type="button"
        onClick={() => toggleOption(option.value, mood, setMood)}
        className={`px-4 py-2 rounded-2xl border font-bold ${
          mood.includes(option.value)
            ? "bg-pink-500 border-pink-400 text-white"
            : "bg-zinc-800 border-zinc-700 text-gray-300"
        }`}
      >
        {getOptionLabel(option)}
      </button>
    ))}
  </div>
</div>

<div>
  <p className="text-pink-400 font-bold mb-3">{t.theme}</p>
  <div className="flex flex-wrap gap-3">
    {themeOptions.map((option) => (
      <button
        key={option.value}
        type="button"
        onClick={() => toggleOption(option.value, theme, setTheme)}
        className={`px-4 py-2 rounded-2xl border font-bold ${
          theme.includes(option.value)
            ? "bg-pink-500 border-pink-400 text-white"
            : "bg-zinc-800 border-zinc-700 text-gray-300"
        }`}
      >
        {getOptionLabel(option)}
      </button>
    ))}
  </div>
</div>

            <input
              value={structure}
              onChange={(e) => setStructure(e.target.value)}
              placeholder={t.structure}
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white"
            />

            <input
              value={vocalDirection}
              onChange={(e) => setVocalDirection(e.target.value)}
              placeholder={t.vocal}
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white"
            />

            <textarea
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              placeholder={t.lyrics}
              rows={10}
              className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white resize-none"
            />
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-bold mb-4 text-2xl">
            {t.chooseGroup}
          </h2>

          <div className="grid grid-cols-1 gap-5">
            {(recommendedGroups.length > 0
  ? recommendedGroups
  : groups
).map((groupItem) => {
              const isSelected = selectedGroup === groupItem.name;

              return (
                <button
                  key={groupItem.name}
                  onClick={() => setSelectedGroup(groupItem.name)}
                  className={`w-full p-5 rounded-3xl border text-left transition-all ${
                    isSelected
                      ? "bg-pink-500/20 border-pink-400"
                      : "bg-white/5 border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
  <h3 className="text-3xl font-bold">
    {groupItem.name}
  </h3>

  {"score" in groupItem && groupItem.score > 0 && (
    <span className="bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
      AI Match: {Match.min(groupItem.score * 25, 100)}%
    </span>
  )}
</div>

                  <p className="text-gray-200 mt-2 text-xl">
  {groupItem.concept}
</p>

<p className="text-pink-300 mt-3 text-sm">
  {groupItem.members.length} Members : {groupItem.members.join(" • ")}
</p>

{"matchedTags" in groupItem && groupItem.matchedTags.length > 0 && (
  <div className="mt-4 flex flex-wrap gap-2">
    {groupItem.matchedTags.map((tag: string) => (
      <span
        key={getTagLabel(tag)}
        className="bg-pink-500/20 border border-pink-400 text-pink-300 text-xs px-3 py-1 rounded-full"
      >
        {getTagLabel(tag)}
      </span>
    ))}
  </div>
)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={generateComebackConcept}
            className="bg-white text-black p-4 rounded-2xl font-bold text-lg"
          >
            {t.generateConcept}
          </button>

          <button
            onClick={generateSong}
            className="bg-pink-500 hover:bg-pink-600 p-4 rounded-2xl font-bold text-lg"
          >
            {t.generateSongs}
          </button>
        </div>

        {savedSongs.length > 0 && (
          <div className="mt-10 bg-white/5 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-4">
              {t.savedSongs}
            </h2>

            <div className="flex flex-col gap-4">
              {savedSongs.map((song) => (
                <div
                  key={song.createdAt}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                >
                  <h3 className="text-xl font-bold">{song.title}</h3>
                  <p className="text-pink-400">{song.group}</p>
                  <p className="text-gray-300">{song.style}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    {song.createdAt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}