#!/usr/bin/env python3
"""Generate curated original N5 content modules (not scraped exam PDFs)."""
from __future__ import annotations
import json
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "data"

# --- Vocabulary themes (original curation; community N5-scope topics) ---
VOCAB_THEMES = [
  {
    "id": "vocab-greetings",
    "title": "Greetings & Basics",
    "titleJa": "あいさつ",
    "summary": "Everyday greetings, polite essentials, and first classroom phrases.",
    "explainer": [
      "N5 learners start with set phrases used in daily life and class. Many greetings change by time of day.",
      "Politeness matters early: です／ます style is the default for strangers and teachers.",
    ],
    "words": [
      ("こんにちは", "こんにちは", "hello (daytime)"),
      ("おはようございます", "おはようございます", "good morning (polite)"),
      ("こんばんは", "こんばんは", "good evening"),
      ("さようなら", "さようなら", "goodbye"),
      ("ありがとう", "ありがとう", "thank you"),
      ("すみません", "すみません", "excuse me / sorry"),
      ("お願いします", "おねがいします", "please (request)"),
      ("はい", "はい", "yes"),
      ("いいえ", "いいえ", "no"),
      ("はじめまして", "はじめまして", "nice to meet you"),
      ("どうぞ", "どうぞ", "please / go ahead"),
      ("いただきます", "いただきます", "thanks before a meal"),
      ("ごちそうさま", "ごちそうさま", "thanks after a meal"),
      ("おやすみなさい", "おやすみなさい", "good night"),
      ("わかりました", "わかりました", "I understand"),
    ],
  },
  {
    "id": "vocab-people",
    "title": "People & Family",
    "titleJa": "人・家族",
    "summary": "Words for people, family members, and basic identity.",
    "explainer": [
      "Family words often have humble (自分の) and polite (相手の) variants. N5 focuses on the common forms.",
      "Use の to link people: 私の母 (my mother).",
    ],
    "words": [
      ("人", "ひと", "person"),
      ("私", "わたし", "I / me"),
      ("あなた", "あなた", "you"),
      ("彼", "かれ", "he / boyfriend"),
      ("彼女", "かのじょ", "she / girlfriend"),
      ("友達", "ともだち", "friend"),
      ("家族", "かぞく", "family"),
      ("父", "ちち", "father (own)"),
      ("母", "はは", "mother (own)"),
      ("兄", "あに", "older brother (own)"),
      ("姉", "あね", "older sister (own)"),
      ("弟", "おとうと", "younger brother"),
      ("妹", "いもうと", "younger sister"),
      ("子供", "こども", "child"),
      ("先生", "せんせい", "teacher"),
      ("学生", "がくせい", "student"),
    ],
  },
  {
    "id": "vocab-time",
    "title": "Time & Calendar",
    "titleJa": "時間・日付",
    "summary": "Hours, days, weeks, and calendar vocabulary for scheduling.",
    "explainer": [
      "Time expressions often come before the verb: 七時に起きます.",
      "Learn counters early: 時 (o'clock), 分 (minutes), 日 (days of month).",
    ],
    "words": [
      ("今日", "きょう", "today"),
      ("昨日", "きのう", "yesterday"),
      ("明日", "あした", "tomorrow"),
      ("朝", "あさ", "morning"),
      ("昼", "ひる", "noon / daytime"),
      ("夜", "よる", "night"),
      ("時", "とき / じ", "time / hour"),
      ("分", "ふん / ぷん", "minute"),
      ("週", "しゅう", "week"),
      ("月", "つき / がつ", "month"),
      ("年", "とし / ねん", "year"),
      ("今", "いま", "now"),
      ("先", "さき", "ahead / previously"),
      ("後", "あと", "later / after"),
      ("毎日", "まいにち", "every day"),
      ("週末", "しゅうまつ", "weekend"),
    ],
  },
  {
    "id": "vocab-places",
    "title": "Places & Directions",
    "titleJa": "場所・方向",
    "summary": "Locations, shops, and basic directional words.",
    "explainer": [
      "Particle に marks destination with motion verbs: 学校に行きます.",
      "で marks where an action happens: 図書館で勉強します.",
    ],
    "words": [
      ("家", "いえ / うち", "house / home"),
      ("学校", "がっこう", "school"),
      ("駅", "えき", "station"),
      ("店", "みせ", "shop"),
      ("病院", "びょういん", "hospital"),
      ("銀行", "ぎんこう", "bank"),
      ("郵便局", "ゆうびんきょく", "post office"),
      ("図書館", "としょかん", "library"),
      ("公園", "こうえん", "park"),
      ("会社", "かいしゃ", "company"),
      ("右", "みぎ", "right"),
      ("左", "ひだり", "left"),
      ("前", "まえ", "front / before"),
      ("後ろ", "うしろ", "behind"),
      ("近く", "ちかく", "nearby"),
      ("ここ", "ここ", "here"),
    ],
  },
  {
    "id": "vocab-food",
    "title": "Food & Drink",
    "titleJa": "食べ物・飲み物",
    "summary": "Common meals, drinks, and restaurant basics.",
    "explainer": [
      "Order politely with 〜をください or 〜をお願いします.",
      "食べます (eat) and 飲みます (drink) are core N5 verbs.",
    ],
    "words": [
      ("ご飯", "ごはん", "rice / meal"),
      ("パン", "パン", "bread"),
      ("水", "みず", "water"),
      ("お茶", "おちゃ", "tea"),
      ("コーヒー", "コーヒー", "coffee"),
      ("牛乳", "ぎゅうにゅう", "milk"),
      ("肉", "にく", "meat"),
      ("魚", "さかな", "fish"),
      ("野菜", "やさい", "vegetables"),
      ("果物", "くだもの", "fruit"),
      ("りんご", "りんご", "apple"),
      ("卵", "たまご", "egg"),
      ("朝ごはん", "あさごはん", "breakfast"),
      ("昼ごはん", "ひるごはん", "lunch"),
      ("晩ごはん", "ばんごはん", "dinner"),
      ("おいしい", "おいしい", "delicious"),
    ],
  },
  {
    "id": "vocab-daily",
    "title": "Daily Life & Actions",
    "titleJa": "日常生活",
    "summary": "Core verbs and nouns for routines.",
    "explainer": [
      "Masu-form verbs are the polite present/future: 行きます = go / will go.",
      "Combine time + activity: 毎朝六時に起きます.",
    ],
    "words": [
      ("行く", "いく", "to go"),
      ("来る", "くる", "to come"),
      ("帰る", "かえる", "to return home"),
      ("食べる", "たべる", "to eat"),
      ("飲む", "のむ", "to drink"),
      ("見る", "みる", "to see / watch"),
      ("聞く", "きく", "to listen / ask"),
      ("読む", "よむ", "to read"),
      ("書く", "かく", "to write"),
      ("話す", "はなす", "to speak"),
      ("買う", "かう", "to buy"),
      ("する", "する", "to do"),
      ("勉強する", "べんきょうする", "to study"),
      ("働く", "はたらく", "to work"),
      ("寝る", "ねる", "to sleep"),
      ("起きる", "おきる", "to wake up / get up"),
    ],
  },
  {
    "id": "vocab-adjectives",
    "title": "Adjectives",
    "titleJa": "い形容詞・な形容詞",
    "summary": "Common i- and na-adjectives for describing people and things.",
    "explainer": [
      "い-adjectives end in い and conjugate themselves: 大きい → 大きくない.",
      "な-adjectives need な before nouns: 静かな町, and use です for predication.",
    ],
    "words": [
      ("大きい", "おおきい", "big"),
      ("小さい", "ちいさい", "small"),
      ("新しい", "あたらしい", "new"),
      ("古い", "ふるい", "old"),
      ("高い", "たかい", "expensive / tall"),
      ("安い", "やすい", "cheap"),
      ("いい", "いい", "good"),
      ("悪い", "わるい", "bad"),
      ("暑い", "あつい", "hot (weather)"),
      ("寒い", "さむい", "cold (weather)"),
      ("楽しい", "たのしい", "fun"),
      ("難しい", "むずかしい", "difficult"),
      ("簡単", "かんたん", "easy / simple"),
      ("静か", "しずか", "quiet"),
      ("元気", "げんき", "healthy / energetic"),
      ("きれい", "きれい", "pretty / clean"),
    ],
  },
  {
    "id": "vocab-numbers",
    "title": "Numbers & Counters",
    "titleJa": "数字・助数詞",
    "summary": "Numbers 1–10,000 and essential counters.",
    "explainer": [
      "Japanese uses different counters for objects, people, and flat things.",
      "Practice both Sino-Japanese (いち、に) and native counting (ひとつ、ふたつ).",
    ],
    "words": [
      ("一", "いち", "one"),
      ("二", "に", "two"),
      ("三", "さん", "three"),
      ("四", "よん / し", "four"),
      ("五", "ご", "five"),
      ("六", "ろく", "six"),
      ("七", "なな / しち", "seven"),
      ("八", "はち", "eight"),
      ("九", "きゅう / く", "nine"),
      ("十", "じゅう", "ten"),
      ("百", "ひゃく", "hundred"),
      ("千", "せん", "thousand"),
      ("万", "まん", "ten thousand"),
      ("円", "えん", "yen"),
      ("一つ", "ひとつ", "one (thing)"),
      ("二人", "ふたり", "two people"),
    ],
  },
  {
    "id": "vocab-school",
    "title": "School & Work",
    "titleJa": "学校・仕事",
    "summary": "Classroom objects, subjects, and workplace basics.",
    "explainer": [
      "Classroom Japanese is heavily tested at N5: books, desks, homework, tests.",
      "仕事 (work) and 会社 (company) appear in simple daily dialogues.",
    ],
    "words": [
      ("本", "ほん", "book"),
      ("ノート", "ノート", "notebook"),
      ("鉛筆", "えんぴつ", "pencil"),
      ("ペン", "ペン", "pen"),
      ("机", "つくえ", "desk"),
      ("椅子", "いす", "chair"),
      ("宿題", "しゅくだい", "homework"),
      ("試験", "しけん", "exam"),
      ("授業", "じゅぎょう", "class / lesson"),
      ("質問", "しつもん", "question"),
      ("答え", "こたえ", "answer"),
      ("日本語", "にほんご", "Japanese language"),
      ("英語", "えいご", "English"),
      ("仕事", "しごと", "work / job"),
      ("休み", "やすみ", "holiday / rest"),
      ("会議", "かいぎ", "meeting"),
    ],
  },
  {
    "id": "vocab-weather",
    "title": "Weather & Nature",
    "titleJa": "天気・自然",
    "summary": "Weather reports, seasons, and simple nature words.",
    "explainer": [
      "Weather often uses です: 今日は暑いです.",
      "Seasons are high-frequency N5 nouns: 春夏秋冬.",
    ],
    "words": [
      ("天気", "てんき", "weather"),
      ("晴れ", "はれ", "sunny / clear"),
      ("雨", "あめ", "rain"),
      ("雪", "ゆき", "snow"),
      ("雲", "くも", "cloud"),
      ("風", "かぜ", "wind"),
      ("春", "はる", "spring"),
      ("夏", "なつ", "summer"),
      ("秋", "あき", "autumn"),
      ("冬", "ふゆ", "winter"),
      ("空", "そら", "sky"),
      ("山", "やま", "mountain"),
      ("川", "かわ", "river"),
      ("海", "うみ", "sea"),
      ("花", "はな", "flower"),
      ("木", "き", "tree"),
    ],
  },
  {
    "id": "vocab-transport",
    "title": "Travel & Transport",
    "titleJa": "交通・旅行",
    "summary": "Getting around town and basic travel phrases.",
    "explainer": [
      "Particles で marks means of transport: 電車で行きます.",
      "Ticket and station vocabulary is classic N5 listening material.",
    ],
    "words": [
      ("電車", "でんしゃ", "train"),
      ("バス", "バス", "bus"),
      ("地下鉄", "ちかてつ", "subway"),
      ("飛行機", "ひこうき", "airplane"),
      ("車", "くるま", "car"),
      ("自転車", "じてんしゃ", "bicycle"),
      ("切符", "きっぷ", "ticket"),
      ("地図", "ちず", "map"),
      ("道", "みち", "road / way"),
      ("遠い", "とおい", "far"),
      ("近い", "ちかい", "near"),
      ("速い", "はやい", "fast"),
      ("遅い", "おそい", "slow / late"),
      ("乗る", "のる", "to ride / board"),
      ("降りる", "おりる", "to get off"),
      ("歩く", "あるく", "to walk"),
    ],
  },
  {
    "id": "vocab-body",
    "title": "Body & Feelings",
    "titleJa": "体・気持ち",
    "summary": "Body parts and simple emotional or physical states.",
    "explainer": [
      "体調 (condition) talk is common: 頭が痛いです.",
      "気持ち adjectives help describe moods: 嬉しい、悲しい.",
    ],
    "words": [
      ("体", "からだ", "body"),
      ("頭", "あたま", "head"),
      ("目", "め", "eye"),
      ("耳", "みみ", "ear"),
      ("口", "くち", "mouth"),
      ("手", "て", "hand"),
      ("足", "あし", "foot / leg"),
      ("痛い", "いたい", "painful"),
      ("病気", "びょうき", "illness"),
      ("忙しい", "いそがしい", "busy"),
      ("暇", "ひま", "free time"),
      ("嬉しい", "うれしい", "happy / glad"),
      ("悲しい", "かなしい", "sad"),
      ("面白い", "おもしろい", "interesting / funny"),
      ("大好き", "だいすき", "love / really like"),
      ("嫌い", "きらい", "dislike"),
    ],
  },
]

KANJI = [
  ("一", "いち", "one", 1), ("二", "に", "two", 2), ("三", "さん", "three", 3),
  ("四", "し / よん", "four", 5), ("五", "ご", "five", 4), ("六", "ろく", "six", 4),
  ("七", "しち / なな", "seven", 2), ("八", "はち", "eight", 2), ("九", "きゅう / く", "nine", 2),
  ("十", "じゅう", "ten", 2), ("百", "ひゃく", "hundred", 6), ("千", "せん", "thousand", 3),
  ("万", "まん", "ten thousand", 3), ("円", "えん", "yen / circle", 4),
  ("日", "ひ / にち", "day / sun", 4), ("月", "つき / げつ", "month / moon", 4),
  ("火", "ひ / か", "fire", 4), ("水", "みず / すい", "water", 4),
  ("木", "き / もく", "tree / wood", 4), ("金", "かね / きん", "gold / money", 8),
  ("土", "つち / ど", "soil / earth", 3), ("人", "ひと / じん", "person", 2),
  ("男", "おとこ", "man", 7), ("女", "おんな", "woman", 3),
  ("子", "こ", "child", 3), ("父", "ちち", "father", 4), ("母", "はは", "mother", 5),
  ("友", "とも", "friend", 4), ("先", "せん / さき", "previous / ahead", 6),
  ("生", "せい / い.きる", "life / birth", 5), ("学", "がく / まな.ぶ", "study", 8),
  ("校", "こう", "school", 10), ("年", "ねん / とし", "year", 6),
  ("時", "じ / とき", "time", 10), ("間", "かん / あいだ", "interval", 12),
  ("分", "ふん / ぶん", "minute / part", 4), ("半", "はん", "half", 5),
  ("今", "いま / こん", "now", 4), ("何", "なに / なん", "what", 7),
  ("上", "うえ / じょう", "up / above", 3), ("下", "した / か", "down / below", 3),
  ("中", "なか / ちゅう", "inside / middle", 4), ("外", "そと / がい", "outside", 5),
  ("前", "まえ", "front / before", 9), ("後", "あと / うしろ", "after / behind", 9),
  ("右", "みぎ", "right", 5), ("左", "ひだり", "left", 5),
  ("東", "ひがし / とう", "east", 8), ("西", "にし / せい", "west", 6),
  ("南", "みなみ / なん", "south", 9), ("北", "きた / ほく", "north", 5),
  ("口", "くち / こう", "mouth / opening", 3), ("目", "め", "eye", 5),
  ("耳", "みみ", "ear", 6), ("手", "て", "hand", 4), ("足", "あし", "foot / leg", 7),
  ("力", "ちから / りょく", "power", 2), ("山", "やま", "mountain", 3),
  ("川", "かわ", "river", 3), ("田", "た / でん", "rice field", 5),
  ("空", "そら / くう", "sky / empty", 8), ("雨", "あめ", "rain", 8),
  ("花", "はな", "flower", 7), ("魚", "さかな", "fish", 11),
  ("犬", "いぬ", "dog", 4), ("車", "くるま", "car", 7),
  ("電", "でん", "electricity", 13), ("語", "ご / かた.る", "language", 14),
  ("本", "ほん", "book / origin", 5), ("名", "な / めい", "name", 6),
  ("白", "しろ / はく", "white", 5), ("赤", "あか", "red", 7),
  ("青", "あお", "blue", 8), ("小", "ちい.さい / しょう", "small", 3),
  ("大", "おお.きい / だい", "big", 3), ("高", "たか.い / こう", "high / expensive", 10),
  ("安", "やす.い / あん", "cheap / peaceful", 6), ("新", "あたら.しい / しん", "new", 13),
  ("古", "ふる.い", "old", 5), ("多", "おお.い", "many", 6),
  ("少", "すく.ない / しょう", "few", 4), ("長", "なが.い / ちょう", "long / chief", 8),
  ("入", "はい.る / い.れる", "enter", 2), ("出", "で.る / だ.す", "exit / put out", 5),
  ("行", "い.く / こう", "go", 6), ("来", "く.る / らい", "come", 7),
  ("見", "み.る", "see", 7), ("聞", "き.く", "hear / ask", 14),
  ("読", "よ.む", "read", 14), ("書", "か.く", "write", 10),
  ("話", "はな.す / わ", "speak / story", 13), ("買", "か.う", "buy", 12),
  ("食", "た.べる / しょく", "eat", 9), ("飲", "の.む", "drink", 12),
  ("休", "やす.む", "rest", 6), ("毎", "まい", "every", 6),
]

GRAMMAR = [
  {
    "id": "gr-desu",
    "title": "です / ではありません",
    "titleJa": "です",
    "summary": "Polite copula for equating nouns and na-adjectives.",
    "explainer": [
      "です makes a polite statement: 学生です (I am a student).",
      "Negative: 学生ではありません / じゃありません. Past: でした / ではありませんでした.",
    ],
    "examples": [
      {"ja": "私は日本人です。", "en": "I am Japanese.", "reading": "わたしは にほんじん です。"},
      {"ja": "これは本ではありません。", "en": "This is not a book."},
    ],
    "pattern": "N です",
    "quiz": [
      ("Choose the polite form: 'I am a student.'", "学生です", ["学生だ", "学生です", "学生である", "学生ます"], "です is the polite copula."),
      ("Negative of です is…", "ではありません", ["でした", "ではありません", "ませんか", "ください"], "ではありません (or じゃありません) is the polite negative."),
    ],
  },
  {
    "id": "gr-masu",
    "title": "ます-form verbs",
    "titleJa": "ます形",
    "summary": "Polite present/future verb ending used throughout N5.",
    "explainer": [
      "Dictionary form 食べる → polite 食べます. Negative 食べません. Past 食べました.",
      "ます-form does not show tense the same way English does; context clarifies present vs future.",
    ],
    "examples": [
      {"ja": "毎日日本語を勉強します。", "en": "I study Japanese every day."},
      {"ja": "昨日映画を見ました。", "en": "I watched a movie yesterday."},
    ],
    "pattern": "Vます",
    "quiz": [
      ("Polite form of 行く is…", "行きます", ["行きです", "行きます", "行くます", "行きましたん"], "Group 1: 行く → 行きます."),
      ("Past polite of 食べる is…", "食べました", ["食べます", "食べました", "食べません", "食べたです"], "ました marks polite past."),
    ],
  },
  {
    "id": "gr-wa",
    "title": "Particle は (topic)",
    "titleJa": "助詞「は」",
    "summary": "Marks the topic the sentence is about.",
    "explainer": [
      "は (pronounced wa) sets the topic: 私は学生です.",
      "It is not always the grammatical subject; it frames what you are talking about.",
    ],
    "examples": [
      {"ja": "今日は忙しいです。", "en": "As for today, I am busy."},
      {"ja": "この店は安いです。", "en": "This shop is cheap."},
    ],
    "pattern": "Nは…",
    "quiz": [
      ("Which particle marks the topic?", "は", ["が", "は", "を", "に"], "は marks the topic (read as 'wa')."),
      ("Fill: 私___学生です。", "は", ["が", "は", "を", "で"], "私は学生です。"),
    ],
  },
  {
    "id": "gr-ga",
    "title": "Particle が (subject / object of desire)",
    "titleJa": "助詞「が」",
    "summary": "Marks the subject, new information, or object of 好き／ほしい／できる.",
    "explainer": [
      "が often marks what is being identified: 猫がいます.",
      "With 好き / 嫌い / ほしい / potential forms, が marks the thing liked/wanted.",
    ],
    "examples": [
      {"ja": "犬が好きです。", "en": "I like dogs."},
      {"ja": "あそこに駅があります。", "en": "There is a station over there."},
    ],
    "pattern": "Nが…",
    "quiz": [
      ("Fill: 猫___好きです。", "が", ["は", "が", "を", "に"], "好き takes が for the liked thing."),
      ("Which often marks existence with あります／います?", "が", ["を", "で", "が", "へ"], "Nがあります／います."),
    ],
  },
  {
    "id": "gr-wo",
    "title": "Particle を (object)",
    "titleJa": "助詞「を」",
    "summary": "Marks the direct object of a transitive verb.",
    "explainer": [
      "を (o) marks what receives the action: 本を読みます.",
      "Also used with motion through a space: 公園を歩きます.",
    ],
    "examples": [
      {"ja": "水を飲みます。", "en": "I drink water."},
      {"ja": "音楽を聞きます。", "en": "I listen to music."},
    ],
    "pattern": "NをV",
    "quiz": [
      ("Fill: パン___食べます。", "を", ["が", "は", "を", "に"], "を marks the object of 食べます."),
      ("Particle for direct object is…", "を", ["で", "を", "と", "も"], "を marks the direct object."),
    ],
  },
  {
    "id": "gr-ni",
    "title": "Particle に (time / destination / existence)",
    "titleJa": "助詞「に」",
    "summary": "Destination, specific time, and location of existence.",
    "explainer": [
      "Destination with motion verbs: 学校に行きます.",
      "Specific time points: 七時に起きます. Existence location: 部屋に猫がいます.",
    ],
    "examples": [
      {"ja": "東京に行きます。", "en": "I will go to Tokyo."},
      {"ja": "三時に会いましょう。", "en": "Let's meet at three."},
    ],
    "pattern": "Nに",
    "quiz": [
      ("Fill: 七時___起きます。", "に", ["で", "に", "を", "へ"], "Specific clock times take に."),
      ("Destination particle with 行く is often…", "に", ["を", "で", "に", "が"], "場所に行きます."),
    ],
  },
  {
    "id": "gr-de",
    "title": "Particle で (place of action / means)",
    "titleJa": "助詞「で」",
    "summary": "Where an action happens, or the means used.",
    "explainer": [
      "Action location: 図書館で勉強します (study at the library).",
      "Means: バスで行きます (go by bus).",
    ],
    "examples": [
      {"ja": "家で映画を見ます。", "en": "I watch movies at home."},
      {"ja": "箸で食べます。", "en": "I eat with chopsticks."},
    ],
    "pattern": "NでV",
    "quiz": [
      ("Fill: 図書館___勉強します。", "で", ["に", "で", "を", "が"], "で marks where the action happens."),
      ("Means of transport uses…", "で", ["に", "で", "へ", "と"], "電車で行きます."),
    ],
  },
  {
    "id": "gr-he",
    "title": "Particle へ (direction)",
    "titleJa": "助詞「へ」",
    "summary": "Marks direction toward a place (read as e).",
    "explainer": [
      "へ emphasizes direction: 日本へ行きます.",
      "に and へ often overlap for destinations; に is more general at N5.",
    ],
    "examples": [
      {"ja": "うちへ帰ります。", "en": "I return home."},
      {"ja": "向こうへ行ってください。", "en": "Please go over that way."},
    ],
    "pattern": "NへV",
    "quiz": [
      ("へ is pronounced…", "え", ["へ", "え", "は", "ほ"], "Particle へ is read 'e'."),
      ("Fill: 日本___行きます。 (direction)", "へ", ["を", "が", "へ", "と"], "日本へ行きます。"),
    ],
  },
  {
    "id": "gr-to",
    "title": "Particle と (and / with)",
    "titleJa": "助詞「と」",
    "summary": "Complete listing 'and', or 'together with' someone.",
    "explainer": [
      "AとB = A and B (exhaustive list for nouns).",
      "人と話します = talk with a person.",
    ],
    "examples": [
      {"ja": "パンとミルクを買いました。", "en": "I bought bread and milk."},
      {"ja": "友達と映画を見ます。", "en": "I watch a movie with a friend."},
    ],
    "pattern": "NとN / NとV",
    "quiz": [
      ("Fill: 父___母が来ます。", "と", ["や", "と", "も", "か"], "と links nouns as 'and'."),
      ("'With a friend' is…", "友達と", ["友達で", "友達と", "友達に", "友達を"], "友達と…"),
    ],
  },
  {
    "id": "gr-mo",
    "title": "Particle も (also)",
    "titleJa": "助詞「も」",
    "summary": "Replaces は／が／を to mean 'also / too'.",
    "explainer": [
      "私も学生です = I am also a student.",
      "も can stack: 日本語も英語も話します.",
    ],
    "examples": [
      {"ja": "これもください。", "en": "This one too, please."},
      {"ja": "昨日も雨でした。", "en": "It was rain yesterday too."},
    ],
    "pattern": "Nも",
    "quiz": [
      ("Fill: 私___行きます。 (also)", "も", ["は", "が", "も", "を"], "私も行きます。"),
      ("も means…", "also", ["only", "also", "from", "until"], "も = also / too."),
    ],
  },
  {
    "id": "gr-no",
    "title": "Particle の (possession / noun modification)",
    "titleJa": "助詞「の」",
    "summary": "Links nouns: possession, description, or noun phrases.",
    "explainer": [
      "私の本 = my book. 日本語の先生 = Japanese teacher.",
      "の can turn a clause into a noun phrase in more advanced patterns.",
    ],
    "examples": [
      {"ja": "これは母の傘です。", "en": "This is my mother's umbrella."},
      {"ja": "京都の寺は古いです。", "en": "Kyoto's temples are old."},
    ],
    "pattern": "NのN",
    "quiz": [
      ("Fill: 私___名前はアナです。", "の", ["が", "の", "は", "を"], "私の名前…"),
      ("の often shows…", "possession", ["direction", "possession", "means", "time"], "possession or noun linking."),
    ],
  },
  {
    "id": "gr-ka",
    "title": "Questions with か",
    "titleJa": "疑問文「か」",
    "summary": "Turn statements into polite questions.",
    "explainer": [
      "Add か at the end: 学生ですか。",
      "Question words: 何、どこ、いつ、だれ、どう.",
    ],
    "examples": [
      {"ja": "これは何ですか。", "en": "What is this?"},
      {"ja": "駅はどこですか。", "en": "Where is the station?"},
    ],
    "pattern": "…ですか",
    "quiz": [
      ("Polite question ending is…", "か", ["ね", "か", "よ", "わ"], "…ですか。"),
      ("'Where' is…", "どこ", ["だれ", "いつ", "どこ", "何"], "どこ = where."),
    ],
  },
  {
    "id": "gr-kore",
    "title": "こそあど: これ／それ／あれ／どれ",
    "titleJa": "こそあど言葉",
    "summary": "Demonstratives based on distance from speaker/listener.",
    "explainer": [
      "これ near speaker, それ near listener, あれ far from both, どれ which.",
      "Adjective forms: この／その／あの／どの + noun.",
    ],
    "examples": [
      {"ja": "これはペンです。", "en": "This is a pen."},
      {"ja": "あの人は先生です。", "en": "That person over there is a teacher."},
    ],
    "pattern": "これ／このN",
    "quiz": [
      ("Near the speaker:", "これ", ["それ", "あれ", "これ", "どれ"], "これ = this (near me)."),
      ("Fill: ___本は面白いです。 (this book)", "この", ["これ", "この", "それ", "その"], "この + noun."),
    ],
  },
  {
    "id": "gr-arimasu",
    "title": "あります / います",
    "titleJa": "存在文",
    "summary": "Existence and location of things vs living beings.",
    "explainer": [
      "あります for inanimate objects; います for people and animals.",
      "Locationに + thingが + あります／います.",
    ],
    "examples": [
      {"ja": "机の上に本があります。", "en": "There is a book on the desk."},
      {"ja": "公園に子供がいます。", "en": "There are children in the park."},
    ],
    "pattern": "場所にNがあります／います",
    "quiz": [
      ("For a cat, use…", "います", ["あります", "います", "です", "します"], "Living beings → います."),
      ("For a chair, use…", "あります", ["います", "あります", "します", "来ます"], "Inanimate → あります."),
    ],
  },
  {
    "id": "gr-iadj",
    "title": "い-adjectives",
    "titleJa": "い形容詞",
    "summary": "Conjugation of i-adjectives in polite speech.",
    "explainer": [
      "Present: 大きいです. Negative: 大きくないです. Past: 大きかったです.",
      "いい is irregular: よくないです／よかったです.",
    ],
    "examples": [
      {"ja": "このカバンは高いです。", "en": "This bag is expensive."},
      {"ja": "昨日は寒かったです。", "en": "Yesterday was cold."},
    ],
    "pattern": "Aいです",
    "quiz": [
      ("Negative of 大きいです:", "大きくないです", ["大きいじゃないです", "大きくないです", "大きいません", "大きなないです"], "Drop い, add くないです."),
      ("Past of 楽しいです:", "楽しかったです", ["楽しみました", "楽しかったです", "楽しいでした", "楽しくです"], "い → かったです."),
    ],
  },
  {
    "id": "gr-naadj",
    "title": "な-adjectives",
    "titleJa": "な形容詞",
    "summary": "Na-adjectives with です and な before nouns.",
    "explainer": [
      "Predication: 静かです. Negative: 静かではありません.",
      "Before a noun: 静かな町.",
    ],
    "examples": [
      {"ja": "この部屋は静かです。", "en": "This room is quiet."},
      {"ja": "きれいな花ですね。", "en": "It's a pretty flower, isn't it?"},
    ],
    "pattern": "AなN / Aです",
    "quiz": [
      ("Before a noun, 静か becomes…", "静かな", ["静かい", "静かな", "静かく", "静かの"], "な-adjective + な + noun."),
      ("Polite negative of 元気です:", "元気ではありません", ["元気くないです", "元気ではありません", "元気ません", "元気なかったです"], "Same pattern as nouns."),
    ],
  },
  {
    "id": "gr-te",
    "title": "て-form basics",
    "titleJa": "て形",
    "summary": "Connecting actions and making requests.",
    "explainer": [
      "て-form links verbs: 起きて、朝ごはんを食べます.",
      "〜てください = please do ~. Group changes: う→って, む→んで, る(ichidan)→て.",
    ],
    "examples": [
      {"ja": "座ってください。", "en": "Please sit down."},
      {"ja": "手を洗って、食べます。", "en": "I wash my hands and then eat."},
    ],
    "pattern": "Vて",
    "quiz": [
      ("て-form of 飲む is…", "飲んで", ["飲って", "飲んで", "飲みて", "飲て"], "む／ぶ／ぬ → んで."),
      ("Please wait:", "待ってください", ["待ちください", "待ってください", "待つください", "待ますください"], "待つ → 待って + ください."),
    ],
  },
  {
    "id": "gr-tai",
    "title": "〜たいです (want to)",
    "titleJa": "たい形",
    "summary": "Express desire to do something.",
    "explainer": [
      "Stem + たいです: 食べたいです = I want to eat.",
      "Conjugates like an i-adjective: 食べたくないです.",
    ],
    "examples": [
      {"ja": "日本へ行きたいです。", "en": "I want to go to Japan."},
      {"ja": "何もしたくないです。", "en": "I don't want to do anything."},
    ],
    "pattern": "Vますstem + たいです",
    "quiz": [
      ("I want to read:", "読みたいです", ["読むたいです", "読みたいです", "読みますたい", "読んでたいです"], "ます-stem + たいです."),
      ("たい conjugates like…", "い-adjectives", ["nouns", "な-adjectives", "い-adjectives", "verbs only"], "〜たくないです etc."),
    ],
  },
  {
    "id": "gr-mashou",
    "title": "〜ましょう / 〜ませんか",
    "titleJa": "提案",
    "summary": "Suggestions and invitations.",
    "explainer": [
      "ましょう = let's ~. ませんか = won't you ~? (invitation).",
      "Both use the ます-stem.",
    ],
    "examples": [
      {"ja": "一緒に昼ごはんを食べましょう。", "en": "Let's have lunch together."},
      {"ja": "映画を見ませんか。", "en": "Would you like to see a movie?"},
    ],
    "pattern": "Vましょう / Vませんか",
    "quiz": [
      ("Let's go:", "行きましょう", ["行くましょう", "行きましょう", "行ましょう", "行きませんかです"], "stem + ましょう."),
      ("Invitation 'won't you eat?'", "食べませんか", ["食べましょうか", "食べませんか", "食べたいか", "食べますかください"], "ませんか invites."),
    ],
  },
  {
    "id": "gr- Progressive",
    "title": "〜ています (ongoing / state)",
    "titleJa": "ている",
    "summary": "Progressive actions and resulting states.",
    "explainer": [
      "て-form + います: 食べています = is eating.",
      "Also resultative state: 結婚しています = is married.",
    ],
    "examples": [
      {"ja": "今、雨が降っています。", "en": "It is raining now."},
      {"ja": "彼は東京に住んでいます。", "en": "He lives in Tokyo."},
    ],
    "pattern": "Vています",
    "quiz": [
      ("Ongoing 'is reading':", "読んでいます", ["読みています", "読んでいます", "読むています", "読んでますです"], "読んで + います."),
      ("ています can mean…", "ongoing or state", ["only future", "only past", "ongoing or state", "only commands"], "Both progressive and state."),
    ],
  },
  {
    "id": "gr-kara-made",
    "title": "から / まで",
    "titleJa": "から・まで",
    "summary": "From… to… for time and place.",
    "explainer": [
      "九時から五時まで働きます.",
      "東京から大阪まで = from Tokyo to Osaka.",
    ],
    "examples": [
      {"ja": "月よう日から金よう日まで勉強します。", "en": "I study from Monday to Friday."},
      {"ja": "家から駅まで歩きます。", "en": "I walk from home to the station."},
    ],
    "pattern": "XからYまで",
    "quiz": [
      ("'From' is…", "から", ["まで", "から", "より", "ほど"], "から = from."),
      ("'Until' is…", "まで", ["から", "まで", "ごろ", "だけ"], "まで = until / to."),
    ],
  },
  {
    "id": "gr-ya-nado",
    "title": "や / など (incomplete list)",
    "titleJa": "や・など",
    "summary": "Non-exhaustive 'and' listing.",
    "explainer": [
      "や lists examples, not a complete set: りんごやバナナを買いました.",
      "など means 'and so on'.",
    ],
    "examples": [
      {"ja": "机の上に本やペンなどがあります。", "en": "There are books, pens, and so on on the desk."},
    ],
    "pattern": "NやNなど",
    "quiz": [
      ("Incomplete 'and' particle:", "や", ["と", "や", "も", "か"], "や = and (among others)."),
      ("など means…", "and so on", ["only", "and so on", "exactly", "never"], "など = etc."),
    ],
  },
  {
    "id": "gr-yori",
    "title": "Comparisons with より / のほうが",
    "titleJa": "比較",
    "summary": "Saying A is more ~ than B.",
    "explainer": [
      "AのほうがBより大きいです = A is bigger than B.",
      "一番 ~ = the most ~.",
    ],
    "examples": [
      {"ja": "電車のほうがバスより速いです。", "en": "Trains are faster than buses."},
      {"ja": "この中でこれが一番安いです。", "en": "Among these, this is the cheapest."},
    ],
    "pattern": "AのほうがBより…",
    "quiz": [
      ("'Than' marker:", "より", ["ほど", "より", "しか", "だけ"], "Bより = than B."),
      ("'The most' is…", "一番", ["もっと", "一番", "とても", "ちょっと"], "一番 = number one / most."),
    ],
  },
  {
    "id": "gr-shitai",
    "title": "ほしいです",
    "titleJa": "ほしい",
    "summary": "Wanting a thing (not an action).",
    "explainer": [
      "Nがほしいです = I want N.",
      "For actions, use 〜たいです instead.",
    ],
    "examples": [
      {"ja": "新しい車がほしいです。", "en": "I want a new car."},
      {"ja": "今は何もほしくないです。", "en": "I don't want anything right now."},
    ],
    "pattern": "Nがほしいです",
    "quiz": [
      ("Fill: 水___ほしいです。", "が", ["を", "が", "に", "で"], "ほしい takes が."),
      ("Want to do an action → use…", "たい", ["ほしい", "たい", "あります", "です"], "Vたいです for actions."),
    ],
  },
  {
    "id": "gr-permission",
    "title": "〜てもいいです / 〜てはいけません",
    "titleJa": "許可・禁止",
    "summary": "Permission and prohibition.",
    "explainer": [
      "て-form + もいいです = you may ~.",
      "て-form + はいけません = you must not ~.",
    ],
    "examples": [
      {"ja": "写真を撮ってもいいです。", "en": "You may take photos."},
      {"ja": "ここでタバコを吸ってはいけません。", "en": "You must not smoke here."},
    ],
    "pattern": "Vてもいい / Vてはいけません",
    "quiz": [
      ("Permission pattern:", "てもいいです", ["てはいけません", "てもいいです", "てください", "たいです"], "〜てもいいです."),
      ("Prohibition:", "てはいけません", ["てもいいです", "てはいけません", "ましょう", "ませんか"], "〜てはいけません."),
    ],
  },
  {
    "id": "gr-nakereba",
    "title": "〜なければいけません",
    "titleJa": "義務",
    "summary": "Must / have to.",
    "explainer": [
      "ない-form stem + なければいけません (or なきゃいけません casual).",
      "Example: 勉強しなければいけません = I have to study.",
    ],
    "examples": [
      {"ja": "九時に来なければいけません。", "en": "I have to come at nine."},
    ],
    "pattern": "Vなければいけません",
    "quiz": [
      ("'Must go' polite:", "行かなければいけません", ["行ってもいいです", "行かなければいけません", "行きたいです", "行きましょう"], "ない → なければいけません."),
    ],
  },
  {
    "id": "gr-count",
    "title": "Counters overview",
    "titleJa": "助数詞",
    "summary": "Essential N5 counters for things, people, and flat objects.",
    "explainer": [
      "つ (general), 人 (people), 枚 (flat), 本 (long cylindrical), 冊 (books).",
      "Numbers often change reading: 一人(ひとり), 二人(ふたり), 一本(いっぽん).",
    ],
    "examples": [
      {"ja": "りんごを三つください。", "en": "Three apples, please."},
      {"ja": "学生が五人います。", "en": "There are five students."},
    ],
    "pattern": "Number + counter",
    "quiz": [
      ("Counter for people:", "人", ["枚", "人", "本", "つ"], "〜人."),
      ("Two people:", "二人", ["二人", "二個", "二本", "二枚"], "ふたり."),
    ],
  },
  {
    "id": "gr-giving",
    "title": "あげます / もらいます / くれます",
    "titleJa": "やりもらい",
    "summary": "Giving and receiving (basic direction).",
    "explainer": [
      "あげます: I/we give to others. もらいます: receive. くれます: someone gives to me/us.",
      "Particles: 人にNをあげます／もらいます.",
    ],
    "examples": [
      {"ja": "友達に本をあげました。", "en": "I gave a book to a friend."},
      {"ja": "母に時計をもらいました。", "en": "I received a watch from my mother."},
    ],
    "pattern": "人にNをあげます",
    "quiz": [
      ("Give (from my side):", "あげます", ["くれます", "あげます", "います", "あります"], "あげます = give away."),
      ("Someone gives to me:", "くれます", ["あげます", "くれます", "行きます", "します"], "くれます toward me."),
    ],
  },
  {
    "id": "gr-already",
    "title": "もう / まだ",
    "titleJa": "もう・まだ",
    "summary": "Already vs still / not yet.",
    "explainer": [
      "もう食べました = I already ate. まだ食べていません = I have not eaten yet.",
      "まだです = not yet.",
    ],
    "examples": [
      {"ja": "宿題はもう終わりました。", "en": "I already finished the homework."},
      {"ja": "電車はまだ来ていません。", "en": "The train has not come yet."},
    ],
    "pattern": "もう / まだ",
    "quiz": [
      ("'Already' is…", "もう", ["まだ", "もう", "ずっと", "すぐ"], "もう = already."),
      ("'Not yet' often uses…", "まだ", ["もう", "まだ", "すぐ", "もっと"], "まだ〜ていません."),
    ],
  },
  {
    "id": "gr-because",
    "title": "から (because)",
    "titleJa": "から（理由）",
    "summary": "Giving a reason.",
    "explainer": [
      "Reasonから、result。寒いですから、コートを着ます.",
      "Can follow nouns/adjectives/verbs in polite form.",
    ],
    "examples": [
      {"ja": "忙しいですから、明日行きます。", "en": "Because I'm busy, I'll go tomorrow."},
    ],
    "pattern": "…から、…",
    "quiz": [
      ("Reason marker から means…", "because", ["from only", "because", "until", "with"], "Reason から."),
    ],
  },
  {
    "id": "gr-omou",
    "title": "〜と思います",
    "titleJa": "と思います",
    "summary": "I think that…",
    "explainer": [
      "Plain form + と思います: 明日雨が降ると思います.",
      "At N5, practice converting polite → plain before と思います.",
    ],
    "examples": [
      {"ja": "これは少し高いと思います。", "en": "I think this is a bit expensive."},
    ],
    "pattern": "plain + と思います",
    "quiz": [
      ("Quote thoughts with…", "と思います", ["ですます", "と思います", "てください", "ましょう"], "〜と思います."),
    ],
  },
  {
    "id": "gr-tsumorida",
    "title": "〜つもりです",
    "titleJa": "つもりです",
    "summary": "Intention / plan to do something.",
    "explainer": [
      "Dictionary form + つもりです: 来年日本へ行くつもりです.",
      "Negative intention: 行かないつもりです.",
    ],
    "examples": [
      {"ja": "週末は家で休むつもりです。", "en": "I plan to rest at home this weekend."},
    ],
    "pattern": "Vるつもりです",
    "quiz": [
      ("Intention pattern:", "つもりです", ["たいです", "つもりです", "ましょう", "ています"], "Vるつもりです."),
    ],
  },
  {
    "id": "gr-tokoro",
    "title": "場所の言い方 (position words)",
    "titleJa": "位置名詞",
    "summary": "上・下・中・外・前・後ろ・隣・近く.",
    "explainer": [
      "Xの上にYがあります = Y is on top of X.",
      "Combine with あります／います for location descriptions.",
    ],
    "examples": [
      {"ja": "猫は机の下にいます。", "en": "The cat is under the desk."},
      {"ja": "銀行の隣に郵便局があります。", "en": "There is a post office next to the bank."},
    ],
    "pattern": "Nの上／下／隣…",
    "quiz": [
      ("'Next to' is…", "隣", ["中", "隣", "外", "間"], "隣 (となり)."),
      ("Fill: 本は机___上にあります。", "の", ["が", "の", "を", "で"], "机の上."),
    ],
  },
  {
    "id": "gr-frequency",
    "title": "Frequency adverbs",
    "titleJa": "頻度副詞",
    "summary": "いつも、よく、ときどき、あまり、ぜんぜん.",
    "explainer": [
      "あまり／ぜんぜん pair with negatives: あまり食べません.",
      "よく = often; ときどき = sometimes.",
    ],
    "examples": [
      {"ja": "ときどき映画を見ます。", "en": "I sometimes watch movies."},
      {"ja": "ぜんぜんわかりません。", "en": "I don't understand at all."},
    ],
    "pattern": "adverb + V",
    "quiz": [
      ("'Often' is…", "よく", ["あまり", "よく", "ぜんぜん", "すこし"], "よく = often."),
      ("あまり usually needs…", "negative", ["past", "negative", "たい", "ます only"], "あまり〜ません."),
    ],
  },
  {
    "id": "gr-please-receive",
    "title": "〜てください / 〜ないでください",
    "titleJa": "依頼",
    "summary": "Polite requests and negative requests.",
    "explainer": [
      "書いてください = please write. 書かないでください = please don't write.",
      "Common on signs and in classrooms.",
    ],
    "examples": [
      {"ja": "ゆっくり話してください。", "en": "Please speak slowly."},
      {"ja": "心配しないでください。", "en": "Please don't worry."},
    ],
    "pattern": "Vてください",
    "quiz": [
      ("Please don't go:", "行かないでください", ["行ってください", "行かないでください", "行きませんか", "行きましょう"], "ないでください."),
    ],
  },
  {
    "id": "gr-can",
    "title": "できます (capability / possibility)",
    "titleJa": "できます",
    "summary": "Can do / is possible.",
    "explainer": [
      "Nができます: 日本語ができます.",
      "Dictionary form + ことができます: 泳ぐことができます.",
    ],
    "examples": [
      {"ja": "車の運転ができます。", "en": "I can drive a car."},
      {"ja": "ここで写真を撮ることができます。", "en": "You can take photos here."},
    ],
    "pattern": "Nができます",
    "quiz": [
      ("Fill: 日本語___できます。", "が", ["を", "が", "に", "で"], "ができます."),
    ],
  },
  {
    "id": "gr-naru",
    "title": "〜く／〜に なります",
    "titleJa": "なります",
    "summary": "Becoming / changing into a state.",
    "explainer": [
      "い-adj: 大きくなります. な-adj/noun: 静かになります／先生になります.",
      "Express change over time.",
    ],
    "examples": [
      {"ja": "春になると暖かくなります。", "en": "When spring comes, it becomes warm."},
    ],
    "pattern": "Aく／Nに なります",
    "quiz": [
      ("Become big:", "大きくなります", ["大きいなります", "大きくなります", "大きななります", "大きいになります"], "い→くなります."),
    ],
  },
  {
    "id": "gr-time-particles",
    "title": "Time expressions without に",
    "titleJa": "時の表現",
    "summary": "When to use に with time words.",
    "explainer": [
      "Clock times, days of week, dates take に. Relative words like 今日、毎日、週末 usually do not.",
      "Compare: 月曜日に行きます vs 今日行きます.",
    ],
    "examples": [
      {"ja": "毎朝ジョギングをします。", "en": "I jog every morning."},
      {"ja": "土曜日に友達に会います。", "en": "I meet a friend on Saturday."},
    ],
    "pattern": "時間に / 相対時間",
    "quiz": [
      ("Needs に:", "三時", ["今日", "毎日", "三時", "週末"], "Clock time takes に."),
    ],
  },
  {
    "id": "gr-adverbs-degree",
    "title": "Degree: とても / ちょっと / 少し",
    "titleJa": "程度副詞",
    "summary": "Softening or strengthening descriptions.",
    "explainer": [
      "とても高いです = very expensive. ちょっと待ってください = wait a moment.",
      "少し = a little (amount or degree).",
    ],
    "examples": [
      {"ja": "この問題は少し難しいです。", "en": "This problem is a little difficult."},
    ],
    "pattern": "とても / ちょっと / 少し",
    "quiz": [
      ("'Very' is…", "とても", ["ちょっと", "とても", "あまり", "まだ"], "とても = very."),
    ],
  },
  {
    "id": "gr-plain-intro",
    "title": "Plain form awareness",
    "titleJa": "普通形",
    "summary": "Dictionary/plain forms appear inside quotes and before と思います.",
    "explainer": [
      "N5 is mostly です／ます, but plain forms appear in grammar patterns.",
      "食べる (plain) vs 食べます (polite).",
    ],
    "examples": [
      {"ja": "彼は来ないと思います。", "en": "I think he won't come."},
    ],
    "pattern": "普通形 + と…",
    "quiz": [
      ("Polite of 書く is…", "書きます", ["書いて", "書きます", "書いた", "書かない"], "書く → 書きます."),
    ],
  },
  {
    "id": "gr-connect-ga",
    "title": "が (but)",
    "titleJa": "が（逆接）",
    "summary": "Contrastive 'but' between clauses.",
    "explainer": [
      "日本料理は好きですが、刺身は食べません.",
      "Different from subject-marking が; here it connects sentences.",
    ],
    "examples": [
      {"ja": "行きたいですが、時間がありません。", "en": "I want to go, but I don't have time."},
    ],
    "pattern": "…が、…",
    "quiz": [
      ("Contrast が means…", "but", ["and", "but", "so", "or"], "clause が = but."),
    ],
  },
  {
    "id": "gr-ne-yo",
    "title": "ね / よ sentence endings",
    "titleJa": "ね・よ",
    "summary": "Soft confirmation vs assertive information.",
    "explainer": [
      "ね seeks agreement: いい天気ですね.",
      "よ gives new info: 本当ですよ.",
    ],
    "examples": [
      {"ja": "このケーキはおいしいですね。", "en": "This cake is delicious, isn't it?"},
      {"ja": "明日は雨ですよ。", "en": "Just so you know, tomorrow is rain."},
    ],
    "pattern": "…ね／よ",
    "quiz": [
      ("Agreement-seeking ending:", "ね", ["よ", "ね", "か", "な"], "ね."),
    ],
  },
]

# Fix grammar id with space
for g in GRAMMAR:
  if g["id"] == "gr- Progressive":
    g["id"] = "gr-teiru"

READING = [
  {
    "id": "read-notice-library",
    "topicId": "reading-notices",
    "title": "Library notice",
    "titleJa": "図書館のお知らせ",
    "text": "図書館は午前九時から午後七時までです。日曜日は休みです。本は二週間借りることができます。食べ物は部屋の中で食べないでください。",
    "questions": [
      ("When does the library close?", "7 PM", ["5 PM", "7 PM", "9 PM", "Noon"], "午後七時まで = until 7 PM."),
      ("How long can you borrow books?", "Two weeks", ["Two days", "Two weeks", "One month", "Three days"], "二週間."),
    ],
  },
  {
    "id": "read-cafe",
    "topicId": "reading-daily",
    "title": "Cafe memo",
    "titleJa": "カフェのメモ",
    "text": "今日のランチはパスタとサラダです。セットは八百円です。コーヒーは別で三百円です。十一時から二時までです。",
    "questions": [
      ("Lunch set price?", "800 yen", ["300 yen", "800 yen", "1100 yen", "200 yen"], "セットは八百円."),
      ("Coffee costs…", "300 yen", ["800 yen", "300 yen", "500 yen", "Free"], "コーヒーは三百円."),
    ],
  },
  {
    "id": "read-weekend",
    "topicId": "reading-daily",
    "title": "Weekend plan",
    "titleJa": "週末の予定",
    "text": "土曜日に友達と映画館へ行きます。映画は一時からです。そのあと公園で散歩します。日曜日は家で宿題をします。",
    "questions": [
      ("What time is the movie?", "1:00", ["2:00", "1:00", "3:00", "11:00"], "一時から."),
      ("Sunday activity?", "Homework", ["Movie", "Park walk", "Homework", "Cafe"], "日曜日は宿題."),
    ],
  },
  {
    "id": "read-weather",
    "topicId": "reading-daily",
    "title": "Weather note",
    "titleJa": "天気のメモ",
    "text": "明日は雨です。かさを持って行ってください。気温は少し低いです。風も強いです。外出は午前中がいいです。",
    "questions": [
      ("Tomorrow's weather?", "Rain", ["Sunny", "Snow", "Rain", "Hot"], "明日は雨です."),
      ("Advice for going out?", "Morning is better", ["Night is better", "Morning is better", "Don't go", "Evening only"], "外出は午前中がいい."),
    ],
  },
  {
    "id": "read-station",
    "topicId": "reading-notices",
    "title": "Station notice",
    "titleJa": "駅の掲示",
    "text": "三番線の電車は五分遅れています。次の電車は十時十五分です。切符売り場は改札の右にあります。",
    "questions": [
      ("Train delay?", "5 minutes", ["15 minutes", "5 minutes", "10 minutes", "No delay"], "五分遅れ."),
      ("Ticket office location?", "Right of the ticket gate", ["Left of gate", "Outside", "Right of the ticket gate", "Platform 3"], "改札の右."),
    ],
  },
  {
    "id": "read-class",
    "topicId": "reading-school",
    "title": "Class message",
    "titleJa": "クラスのお知らせ",
    "text": "明日の日本語の授業は教室の変更があります。三階の五〇一号室で行います。教科書とノートを持って来てください。",
    "questions": [
      ("Where is class?", "Room 501 on 3F", ["Room 301", "Room 501 on 3F", "Gym", "Library"], "三階の五〇一号室."),
      ("What to bring?", "Textbook and notebook", ["Only pen", "Textbook and notebook", "Umbrella", "Ticket"], "教科書とノート."),
    ],
  },
  {
    "id": "read-family",
    "topicId": "reading-daily",
    "title": "Family email",
    "titleJa": "家族のメール",
    "text": "母へ。元気ですか。私は今東京で日本語を勉強しています。学校は駅の近くです。来月会いましょう。山田より。",
    "questions": [
      ("Where is Yamada studying?", "Tokyo", ["Osaka", "Tokyo", "Kyoto", "Sapporo"], "東京で勉強."),
      ("School location?", "Near the station", ["Far from station", "Near the station", "In a park", "At home"], "駅の近く."),
    ],
  },
  {
    "id": "read-shop",
    "topicId": "reading-notices",
    "title": "Shop hours",
    "titleJa": "店の時間",
    "text": "この店は午前十時から午後八時まで開いています。水曜日は定休日です。セールは今週末からです。",
    "questions": [
      ("Closed day?", "Wednesday", ["Monday", "Wednesday", "Sunday", "Friday"], "水曜日は定休日."),
      ("Opens at…", "10 AM", ["8 AM", "9 AM", "10 AM", "11 AM"], "午前十時から."),
    ],
  },
  {
    "id": "read-lost",
    "topicId": "reading-notices",
    "title": "Lost item",
    "titleJa": "落とし物",
    "text": "昨日この教室で黒い傘を忘れました。名前は田中です。見つけた人は先生に話してください。",
    "questions": [
      ("Lost item?", "Black umbrella", ["Red bag", "Black umbrella", "Book", "Phone"], "黒い傘."),
      ("Owner's name?", "Tanaka", ["Suzuki", "Tanaka", "Yamada", "Sato"], "田中."),
    ],
  },
  {
    "id": "read-invite",
    "topicId": "reading-school",
    "title": "Party invite",
    "titleJa": "パーティーの招待",
    "text": "来週の金曜日の六時から学校でパーティーがあります。食べ物と飲み物を持って来てください。楽しい時間にしましょう。",
    "questions": [
      ("Party day?", "Friday", ["Saturday", "Friday", "Sunday", "Monday"], "金曜日."),
      ("What to bring?", "Food and drinks", ["Only money", "Food and drinks", "Books", "Tickets"], "食べ物と飲み物."),
    ],
  },
  {
    "id": "read-health",
    "topicId": "reading-daily",
    "title": "Clinic note",
    "titleJa": "病院のメモ",
    "text": "受付は八時半からです。保険証を持って来てください。薬は一階で受け取ることができます。",
    "questions": [
      ("Reception starts…", "8:30", ["8:00", "8:30", "9:00", "7:30"], "八時半."),
      ("Where to get medicine?", "1st floor", ["2nd floor", "1st floor", "Outside", "Station"], "一階."),
    ],
  },
  {
    "id": "read-trip",
    "topicId": "reading-daily",
    "title": "Trip diary",
    "titleJa": "旅行の日記",
    "text": "昨日京都へ行きました。お寺を見て、お茶を飲みました。人がとても多かったです。また行きたいです。",
    "questions": [
      ("Where did they go?", "Kyoto", ["Tokyo", "Kyoto", "Osaka", "Nara"], "京都へ."),
      ("Crowd level?", "Very crowded", ["Empty", "Very crowded", "Closed", "Quiet"], "人がとても多かった."),
    ],
  },
]

LISTENING = [
  ("listen-1", "listening-daily", "A woman asks the time. What time is it?", "今、何時ですか。三時半です。", "3:30", ["2:30", "3:30", "4:00", "3:00"], "三時半 = 3:30."),
  ("listen-2", "listening-daily", "Where will they meet?", "駅の前で会いましょう。", "In front of the station", ["Inside the station", "In front of the station", "At school", "At home"], "駅の前."),
  ("listen-3", "listening-daily", "What will he drink?", "コーヒーをください。", "Coffee", ["Tea", "Water", "Coffee", "Juice"], "コーヒー."),
  ("listen-4", "listening-school", "What should students bring?", "明日は教科書を持って来てください。", "Textbook", ["Umbrella", "Textbook", "Money", "Ticket"], "教科書."),
  ("listen-5", "listening-daily", "How is the weather?", "今日は寒いですよ。", "Cold", ["Hot", "Rainy", "Cold", "Windy only"], "寒い."),
  ("listen-6", "listening-travel", "How will she go?", "バスで行きます。", "By bus", ["By train", "By bus", "On foot", "By car"], "バスで."),
  ("listen-7", "listening-daily", "What does he want to do?", "映画を見たいです。", "Watch a movie", ["Eat", "Sleep", "Watch a movie", "Study"], "映画を見たい."),
  ("listen-8", "listening-school", "Is there class today?", "今日の授業はありません。", "No class today", ["Class at 1", "No class today", "Homework only", "Test today"], "ありません."),
  ("listen-9", "listening-daily", "Who is coming?", "母が来ます。", "Mother", ["Father", "Friend", "Mother", "Teacher"], "母."),
  ("listen-10", "listening-travel", "Which platform?", "二番線です。", "Platform 2", ["Platform 1", "Platform 2", "Platform 3", "Bus stop"], "二番線."),
  ("listen-11", "listening-daily", "What is forbidden?", "ここで写真を撮らないでください。", "No photos", ["No food", "No photos", "No talking", "No entry"], "撮らないで."),
  ("listen-12", "listening-daily", "When is the appointment?", "五時に病院へ行きます。", "5:00 at the hospital", ["4:00 school", "5:00 at the hospital", "Now", "Tomorrow morning"], "五時に病院."),
  ("listen-13", "listening-school", "What is the homework?", "三十ページを読んでください。", "Read page 30", ["Write essay", "Read page 30", "Memorize kanji", "Listen to audio"], "三十ページを読んで."),
  ("listen-14", "listening-daily", "What did she buy?", "りんごを五つ買いました。", "Five apples", ["Five books", "Five apples", "Two apples", "Milk"], "りんごを五つ."),
  ("listen-15", "listening-travel", "Is it far?", "駅はここから近いです。", "Near", ["Far", "Near", "Closed", "Unknown"], "近いです."),
]

READING_TOPICS = [
  ("reading-notices", "Notices & Signs", "お知らせ・看板", "Short public notices like those in N5 information-retrieval items."),
  ("reading-daily", "Daily Reading", "日常の読解", "Short everyday texts: memos, plans, diary-style passages."),
  ("reading-school", "School Messages", "学校の連絡", "Classroom announcements and school-life reading."),
]

LISTENING_TOPICS = [
  ("listening-daily", "Daily Listening", "日常の聴解", "Short spoken exchanges for everyday situations (browser TTS)."),
  ("listening-school", "School Listening", "学校の聴解", "Classroom instructions and school dialogues."),
  ("listening-travel", "Travel Listening", "交通の聴解", "Station and transport prompts."),
]

KANJI_TOPICS = [
  ("kanji-numbers", "Numbers & Time Kanji", "数字・時間の漢字", "Essential number and calendar kanji."),
  ("kanji-people", "People & School Kanji", "人・学校の漢字", "People, family, and school characters."),
  ("kanji-nature", "Nature & Directions", "自然・方向", "Nature, directions, and body-related kanji."),
  ("kanji-verbs", "Action Kanji", "動詞の漢字", "Common verbs written with kanji at N5."),
]

def esc(s: str) -> str:
  return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")

def ts_str(s: str) -> str:
  return json.dumps(s, ensure_ascii=False)

def main() -> None:
  OUT.mkdir(parents=True, exist_ok=True)
  topics = []
  questions = []
  qn = 0

  # Vocab topics + questions
  for theme in VOCAB_THEMES:
    examples = [{"ja": w[0], "en": w[2], "reading": w[1]} for w in theme["words"][:4]]
    topics.append({
      "id": theme["id"],
      "kind": "vocab",
      "title": theme["title"],
      "titleJa": theme["titleJa"],
      "summary": theme["summary"],
      "explainer": theme["explainer"],
      "examples": examples,
    })
    for i, (word, reading, meaning) in enumerate(theme["words"]):
      qn += 1
      # MC meaning
      distractors = []
      for t2 in VOCAB_THEMES:
        for w2 in t2["words"]:
          if w2[2] != meaning and w2[2] not in distractors:
            distractors.append(w2[2])
          if len(distractors) >= 8:
            break
        if len(distractors) >= 8:
          break
      opts = [meaning] + distractors[(i % 5):(i % 5) + 3]
      # unique preserve order
      seen = set()
      opts2 = []
      for o in opts:
        if o not in seen:
          seen.add(o)
          opts2.append(o)
      while len(opts2) < 4:
        opts2.append(f"option-{len(opts2)}")
      # rotate so answer not always first
      rot = i % 4
      opts2 = opts2[:4]
      opts2 = opts2[rot:] + opts2[:rot]
      questions.append({
        "id": f"q-vocab-{theme['id']}-{i}-mc",
        "topicId": theme["id"],
        "kind": "vocab",
        "type": "mc",
        "prompt": f"What does 「{word}」 mean?",
        "promptJa": word,
        "options": opts2,
        "answer": meaning,
        "explanation": (
          f"{word} = {meaning}"
          if word.replace(" ", "") == reading.split("/")[0].strip().replace(" ", "")
          else f"{word}（{reading}）= {meaning}"
        ),
      })
      # typed reading for some
      if i % 2 == 0:
        accept = [reading.split("/")[0].strip().replace(" ", ""), reading.replace(" ", "")]
        # also accept without spaces
        accept = list({a.replace(" ", "").replace("　", "") for a in accept})
        questions.append({
          "id": f"q-vocab-{theme['id']}-{i}-type",
          "topicId": theme["id"],
          "kind": "vocab",
          "type": "type",
          "prompt": f"Type the reading (hiragana/katakana) for 「{word}」.",
          "promptJa": word,
          "answer": reading.split("/")[0].strip(),
          "accept": accept + [a.replace(".", "") for a in accept],
          "explanation": f"Reading: {reading}",
        })

  # Kanji topics
  buckets = {
    "kanji-numbers": KANJI[:14] + [k for k in KANJI if k[0] in "日月火水木金土時分半今"],
    "kanji-people": [k for k in KANJI if k[0] in "人男女子父母友先生学校語名"],
    "kanji-nature": [k for k in KANJI if k[0] in "上下中外前後右左東西南北口目耳手足力山川田空雨花魚犬車"],
    "kanji-verbs": [k for k in KANJI if k[0] in "出入行来見聞読書話買食飲休毎電本国大小高安新古多少長白赤青"],
  }
  # dedupe preserve
  for tid, title, title_ja, summary in KANJI_TOPICS:
    chars = []
    seen = set()
    for k in buckets[tid]:
      if k[0] not in seen:
        seen.add(k[0])
        chars.append(k)
    topics.append({
      "id": tid,
      "kind": "kanji",
      "title": title,
      "titleJa": title_ja,
      "summary": summary,
      "explainer": [
        "N5 kanji appear in short everyday words. Learn onyomi and kunyomi together with a sample word.",
        "Official JLPT does not publish a fixed kanji list; this set follows common community N5 ranges (~80–100 characters).",
      ],
      "examples": [{"ja": c[0], "en": c[2], "reading": c[1]} for c in chars[:4]],
    })
    for i, (ch, reading, meaning, strokes) in enumerate(chars):
      qn += 1
      distractors = [k[2] for k in KANJI if k[2] != meaning][i:i+6]
      opts = [meaning] + distractors[:3]
      seeno = set(); opts2=[]
      for o in opts:
        if o not in seeno:
          seeno.add(o); opts2.append(o)
      while len(opts2)<4: opts2.append("mark")
      rot = i % 4
      opts2 = opts2[:4]; opts2 = opts2[rot:]+opts2[:rot]
      questions.append({
        "id": f"q-{tid}-{i}-meaning",
        "topicId": tid,
        "kind": "kanji",
        "type": "mc",
        "prompt": f"Meaning of 「{ch}」?",
        "promptJa": ch,
        "options": opts2,
        "answer": meaning,
        "explanation": f"{ch} — {reading} — {meaning} ({strokes} strokes)",
      })
      # reading MC
      read_opts = [reading] + [k[1] for k in KANJI if k[1] != reading][i:i+5]
      seenr=set(); ro=[]
      for o in read_opts:
        if o not in seenr:
          seenr.add(o); ro.append(o)
      while len(ro)<4: ro.append("かな")
      ro=ro[:4]; ro=ro[rot:]+ro[:rot]
      questions.append({
        "id": f"q-{tid}-{i}-read",
        "topicId": tid,
        "kind": "kanji",
        "type": "mc",
        "prompt": f"Choose a common reading for 「{ch}」.",
        "promptJa": ch,
        "options": ro,
        "answer": reading,
        "explanation": f"{ch} reading: {reading}",
      })

  # Grammar
  for g in GRAMMAR:
    topics.append({
      "id": g["id"],
      "kind": "grammar",
      "title": g["title"],
      "titleJa": g["titleJa"],
      "summary": g["summary"],
      "explainer": g["explainer"],
      "examples": g["examples"],
    })
    for i, quiz in enumerate(g["quiz"]):
      if len(quiz) == 4:
        prompt, answer, options, expl = quiz
      else:
        prompt, answer, options, expl = quiz[0], quiz[1], quiz[2], quiz[3]
      questions.append({
        "id": f"q-{g['id']}-{i}",
        "topicId": g["id"],
        "kind": "grammar",
        "type": "mc",
        "prompt": prompt,
        "options": options,
        "answer": answer,
        "explanation": expl,
      })
      # duplicate variant as typed when answer is short kana/particle
      if len(answer) <= 8 and i == 0:
        questions.append({
          "id": f"q-{g['id']}-{i}-type",
          "topicId": g["id"],
          "kind": "grammar",
          "type": "type",
          "prompt": prompt + " (type your answer)",
          "answer": answer,
          "accept": [answer, answer.replace("です", "")],
          "explanation": expl,
        })

  # Reading topics + questions from passages
  for tid, title, title_ja, summary in READING_TOPICS:
    topics.append({
      "id": tid,
      "kind": "reading",
      "title": title,
      "titleJa": title_ja,
      "summary": summary,
      "explainer": [
        "N5 reading includes short passages (~80 characters) and mid-size texts (~250 characters), plus information retrieval from notices.",
        "Focus on who/what/when/where and key numbers.",
      ],
      "examples": [],
    })

  passages_out = []
  for r in READING:
    qs = []
    for i, (prompt, answer, options, expl) in enumerate(r["questions"]):
      qid = f"q-{r['id']}-{i}"
      q = {
        "id": qid,
        "topicId": r["topicId"],
        "kind": "reading",
        "type": "mc",
        "prompt": prompt,
        "promptJa": r["text"] if i == 0 else None,
        "options": options,
        "answer": answer,
        "explanation": expl,
      }
      # attach passage text on first question only via promptJa already; also store passage ref
      questions.append({**q, "promptJa": r["text"]})
      qs.append(qid)
    passages_out.append({
      "id": r["id"],
      "topicId": r["topicId"],
      "title": r["title"],
      "titleJa": r["titleJa"],
      "text": r["text"],
      "questionIds": qs,
    })

  for tid, title, title_ja, summary in LISTENING_TOPICS:
    topics.append({
      "id": tid,
      "kind": "listening",
      "title": title,
      "titleJa": title_ja,
      "summary": summary,
      "explainer": [
        "Official N5 listening uses recorded audio. This trainer uses your browser's Japanese text-to-speech when available.",
        "Practice extracting the key fact: time, place, object, or action.",
      ],
      "examples": [],
    })

  for lid, topic, prompt, audio, answer, options, expl in LISTENING:
    questions.append({
      "id": f"q-{lid}",
      "topicId": topic,
      "kind": "listening",
      "type": "mc",
      "prompt": prompt,
      "audioText": audio,
      "options": options,
      "answer": answer,
      "explanation": expl + f" Script: {audio}",
    })

  # Mock sections (scaled)
  vocab_qs = [q["id"] for q in questions if q["kind"]=="vocab" and q["type"]=="mc"][:18]
  grammar_qs = [q["id"] for q in questions if q["kind"]=="grammar" and q["type"]=="mc"][:12]
  reading_qs = [q["id"] for q in questions if q["kind"]=="reading"][:8]
  listening_qs = [q["id"] for q in questions if q["kind"]=="listening"][:10]
  kanji_qs = [q["id"] for q in questions if q["kind"]=="kanji" and "meaning" in q["id"]][:10]

  mock = [
    {
      "id": "mock-vocab",
      "title": "Language Knowledge — Vocabulary",
      "titleJa": "言語知識（文字・語彙）",
      "durationSec": 12 * 60,
      "description": "Scaled N5 vocabulary section: kanji meaning/reading and word meaning (inspired by official item types).",
      "questionIds": kanji_qs[:6] + vocab_qs[:12],
    },
    {
      "id": "mock-grammar-reading",
      "title": "Language Knowledge — Grammar & Reading",
      "titleJa": "言語知識（文法）・読解",
      "durationSec": 18 * 60,
      "description": "Scaled grammar selection plus short reading comprehension.",
      "questionIds": grammar_qs + reading_qs,
    },
    {
      "id": "mock-listening",
      "title": "Listening",
      "titleJa": "聴解",
      "durationSec": 10 * 60,
      "description": "Scaled listening via browser TTS (task/key-point style prompts).",
      "questionIds": listening_qs,
    },
  ]

  # Write TypeScript modules
  def write_ts(name: str, export_name: str, data, typ: str):
    path = OUT / name
    path.write_text(
      f"import type {{ {typ} }} from '../lib/types'\n\nexport const {export_name}: {typ}[] = {json.dumps(data, ensure_ascii=False, indent=2)}\n",
      encoding="utf-8",
    )

  # topics need Example type nested - Topic[]
  write_ts("topics.ts", "topics", topics, "Topic")
  write_ts("questions.ts", "questions", questions, "Question")
  (OUT / "passages.ts").write_text(
    "export interface PassageSeed {\n  id: string\n  topicId: string\n  title: string\n  titleJa: string\n  text: string\n  questionIds: string[]\n}\n\n"
    + f"export const passages: PassageSeed[] = {json.dumps(passages_out, ensure_ascii=False, indent=2)}\n",
    encoding="utf-8",
  )
  write_ts("mock.ts", "mockSections", mock, "MockSection")

  # index helpers
  (OUT / "index.ts").write_text(
    """import { topics } from './topics'
import { questions } from './questions'
import { passages } from './passages'
import { mockSections } from './mock'
import type { Topic, TopicKind, Question } from '../lib/types'

export { topics, questions, passages, mockSections }

export function getTopic(id: string): Topic | undefined {
  return topics.find((t) => t.id === id)
}

export function getTopicsByKind(kind: TopicKind): Topic[] {
  return topics.filter((t) => t.kind === kind)
}

export function getQuestionsForTopic(topicId: string): Question[] {
  return questions.filter((q) => q.topicId === topicId)
}

export function getQuestion(id: string): Question | undefined {
  return questions.find((q) => q.id === id)
}

export function contentStats() {
  const byKind: Record<string, number> = {}
  for (const t of topics) byKind[t.kind] = (byKind[t.kind] ?? 0) + 1
  const qByKind: Record<string, number> = {}
  for (const q of questions) qByKind[q.kind] = (qByKind[q.kind] ?? 0) + 1
  return {
    topics: topics.length,
    questions: questions.length,
    passages: passages.length,
    mockSections: mockSections.length,
    topicsByKind: byKind,
    questionsByKind: qByKind,
    vocabWords: topics.filter((t) => t.kind === 'vocab').length,
  }
}
""",
    encoding="utf-8",
  )

  print("topics", len(topics))
  print("questions", len(questions))
  print("passages", len(passages_out))
  print("grammar", sum(1 for t in topics if t["kind"]=="grammar"))
  print("kanji chars approx", len(KANJI))

if __name__ == "__main__":
  main()
