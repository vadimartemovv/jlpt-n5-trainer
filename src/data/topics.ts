import type { Topic } from '../lib/types'

export const topics: Topic[] = [
  {
    "id": "vocab-greetings",
    "kind": "vocab",
    "title": "Greetings & Basics",
    "titleJa": "あいさつ",
    "summary": "Everyday greetings, polite essentials, and first classroom phrases.",
    "explainer": [
      "N5 learners start with set phrases used in daily life and class. Many greetings change by time of day.",
      "Politeness matters early: です／ます style is the default for strangers and teachers."
    ],
    "examples": [
      {
        "ja": "こんにちは",
        "en": "hello (daytime)",
        "reading": "こんにちは"
      },
      {
        "ja": "おはようございます",
        "en": "good morning (polite)",
        "reading": "おはようございます"
      },
      {
        "ja": "こんばんは",
        "en": "good evening",
        "reading": "こんばんは"
      },
      {
        "ja": "さようなら",
        "en": "goodbye",
        "reading": "さようなら"
      }
    ]
  },
  {
    "id": "vocab-people",
    "kind": "vocab",
    "title": "People & Family",
    "titleJa": "人・家族",
    "summary": "Words for people, family members, and basic identity.",
    "explainer": [
      "Family words often have humble (自分の) and polite (相手の) variants. N5 focuses on the common forms.",
      "Use の to link people: 私の母 (my mother)."
    ],
    "examples": [
      {
        "ja": "人",
        "en": "person",
        "reading": "ひと"
      },
      {
        "ja": "私",
        "en": "I / me",
        "reading": "わたし"
      },
      {
        "ja": "あなた",
        "en": "you",
        "reading": "あなた"
      },
      {
        "ja": "彼",
        "en": "he / boyfriend",
        "reading": "かれ"
      }
    ]
  },
  {
    "id": "vocab-time",
    "kind": "vocab",
    "title": "Time & Calendar",
    "titleJa": "時間・日付",
    "summary": "Hours, days, weeks, and calendar vocabulary for scheduling.",
    "explainer": [
      "Time expressions often come before the verb: 七時に起きます.",
      "Learn counters early: 時 (o'clock), 分 (minutes), 日 (days of month)."
    ],
    "examples": [
      {
        "ja": "今日",
        "en": "today",
        "reading": "きょう"
      },
      {
        "ja": "昨日",
        "en": "yesterday",
        "reading": "きのう"
      },
      {
        "ja": "明日",
        "en": "tomorrow",
        "reading": "あした"
      },
      {
        "ja": "朝",
        "en": "morning",
        "reading": "あさ"
      }
    ]
  },
  {
    "id": "vocab-places",
    "kind": "vocab",
    "title": "Places & Directions",
    "titleJa": "場所・方向",
    "summary": "Locations, shops, and basic directional words.",
    "explainer": [
      "Particle に marks destination with motion verbs: 学校に行きます.",
      "で marks where an action happens: 図書館で勉強します."
    ],
    "examples": [
      {
        "ja": "家",
        "en": "house / home",
        "reading": "いえ / うち"
      },
      {
        "ja": "学校",
        "en": "school",
        "reading": "がっこう"
      },
      {
        "ja": "駅",
        "en": "station",
        "reading": "えき"
      },
      {
        "ja": "店",
        "en": "shop",
        "reading": "みせ"
      }
    ]
  },
  {
    "id": "vocab-food",
    "kind": "vocab",
    "title": "Food & Drink",
    "titleJa": "食べ物・飲み物",
    "summary": "Common meals, drinks, and restaurant basics.",
    "explainer": [
      "Order politely with 〜をください or 〜をお願いします.",
      "食べます (eat) and 飲みます (drink) are core N5 verbs."
    ],
    "examples": [
      {
        "ja": "ご飯",
        "en": "rice / meal",
        "reading": "ごはん"
      },
      {
        "ja": "パン",
        "en": "bread",
        "reading": "パン"
      },
      {
        "ja": "水",
        "en": "water",
        "reading": "みず"
      },
      {
        "ja": "お茶",
        "en": "tea",
        "reading": "おちゃ"
      }
    ]
  },
  {
    "id": "vocab-daily",
    "kind": "vocab",
    "title": "Daily Life & Actions",
    "titleJa": "日常生活",
    "summary": "Core verbs and nouns for routines.",
    "explainer": [
      "Masu-form verbs are the polite present/future: 行きます = go / will go.",
      "Combine time + activity: 毎朝六時に起きます."
    ],
    "examples": [
      {
        "ja": "行く",
        "en": "to go",
        "reading": "いく"
      },
      {
        "ja": "来る",
        "en": "to come",
        "reading": "くる"
      },
      {
        "ja": "帰る",
        "en": "to return home",
        "reading": "かえる"
      },
      {
        "ja": "食べる",
        "en": "to eat",
        "reading": "たべる"
      }
    ]
  },
  {
    "id": "vocab-adjectives",
    "kind": "vocab",
    "title": "Adjectives",
    "titleJa": "い形容詞・な形容詞",
    "summary": "Common i- and na-adjectives for describing people and things.",
    "explainer": [
      "い-adjectives end in い and conjugate themselves: 大きい → 大きくない.",
      "な-adjectives need な before nouns: 静かな町, and use です for predication."
    ],
    "examples": [
      {
        "ja": "大きい",
        "en": "big",
        "reading": "おおきい"
      },
      {
        "ja": "小さい",
        "en": "small",
        "reading": "ちいさい"
      },
      {
        "ja": "新しい",
        "en": "new",
        "reading": "あたらしい"
      },
      {
        "ja": "古い",
        "en": "old",
        "reading": "ふるい"
      }
    ]
  },
  {
    "id": "vocab-numbers",
    "kind": "vocab",
    "title": "Numbers & Counters",
    "titleJa": "数字・助数詞",
    "summary": "Numbers 1–10,000 and essential counters.",
    "explainer": [
      "Japanese uses different counters for objects, people, and flat things.",
      "Practice both Sino-Japanese (いち、に) and native counting (ひとつ、ふたつ)."
    ],
    "examples": [
      {
        "ja": "一",
        "en": "one",
        "reading": "いち"
      },
      {
        "ja": "二",
        "en": "two",
        "reading": "に"
      },
      {
        "ja": "三",
        "en": "three",
        "reading": "さん"
      },
      {
        "ja": "四",
        "en": "four",
        "reading": "よん / し"
      }
    ]
  },
  {
    "id": "vocab-school",
    "kind": "vocab",
    "title": "School & Work",
    "titleJa": "学校・仕事",
    "summary": "Classroom objects, subjects, and workplace basics.",
    "explainer": [
      "Classroom Japanese is heavily tested at N5: books, desks, homework, tests.",
      "仕事 (work) and 会社 (company) appear in simple daily dialogues."
    ],
    "examples": [
      {
        "ja": "本",
        "en": "book",
        "reading": "ほん"
      },
      {
        "ja": "ノート",
        "en": "notebook",
        "reading": "ノート"
      },
      {
        "ja": "鉛筆",
        "en": "pencil",
        "reading": "えんぴつ"
      },
      {
        "ja": "ペン",
        "en": "pen",
        "reading": "ペン"
      }
    ]
  },
  {
    "id": "vocab-weather",
    "kind": "vocab",
    "title": "Weather & Nature",
    "titleJa": "天気・自然",
    "summary": "Weather reports, seasons, and simple nature words.",
    "explainer": [
      "Weather often uses です: 今日は暑いです.",
      "Seasons are high-frequency N5 nouns: 春夏秋冬."
    ],
    "examples": [
      {
        "ja": "天気",
        "en": "weather",
        "reading": "てんき"
      },
      {
        "ja": "晴れ",
        "en": "sunny / clear",
        "reading": "はれ"
      },
      {
        "ja": "雨",
        "en": "rain",
        "reading": "あめ"
      },
      {
        "ja": "雪",
        "en": "snow",
        "reading": "ゆき"
      }
    ]
  },
  {
    "id": "vocab-transport",
    "kind": "vocab",
    "title": "Travel & Transport",
    "titleJa": "交通・旅行",
    "summary": "Getting around town and basic travel phrases.",
    "explainer": [
      "Particles で marks means of transport: 電車で行きます.",
      "Ticket and station vocabulary is classic N5 listening material."
    ],
    "examples": [
      {
        "ja": "電車",
        "en": "train",
        "reading": "でんしゃ"
      },
      {
        "ja": "バス",
        "en": "bus",
        "reading": "バス"
      },
      {
        "ja": "地下鉄",
        "en": "subway",
        "reading": "ちかてつ"
      },
      {
        "ja": "飛行機",
        "en": "airplane",
        "reading": "ひこうき"
      }
    ]
  },
  {
    "id": "vocab-body",
    "kind": "vocab",
    "title": "Body & Feelings",
    "titleJa": "体・気持ち",
    "summary": "Body parts and simple emotional or physical states.",
    "explainer": [
      "体調 (condition) talk is common: 頭が痛いです.",
      "気持ち adjectives help describe moods: 嬉しい、悲しい."
    ],
    "examples": [
      {
        "ja": "体",
        "en": "body",
        "reading": "からだ"
      },
      {
        "ja": "頭",
        "en": "head",
        "reading": "あたま"
      },
      {
        "ja": "目",
        "en": "eye",
        "reading": "め"
      },
      {
        "ja": "耳",
        "en": "ear",
        "reading": "みみ"
      }
    ]
  },
  {
    "id": "kanji-numbers",
    "kind": "kanji",
    "title": "Numbers & Time Kanji",
    "titleJa": "数字・時間の漢字",
    "summary": "Essential number and calendar kanji.",
    "explainer": [
      "N5 kanji appear in short everyday words. Learn onyomi and kunyomi together with a sample word.",
      "Official JLPT does not publish a fixed kanji list; this set follows common community N5 ranges (~80–100 characters)."
    ],
    "examples": [
      {
        "ja": "一",
        "en": "one",
        "reading": "いち"
      },
      {
        "ja": "二",
        "en": "two",
        "reading": "に"
      },
      {
        "ja": "三",
        "en": "three",
        "reading": "さん"
      },
      {
        "ja": "四",
        "en": "four",
        "reading": "し / よん"
      }
    ]
  },
  {
    "id": "kanji-people",
    "kind": "kanji",
    "title": "People & School Kanji",
    "titleJa": "人・学校の漢字",
    "summary": "People, family, and school characters.",
    "explainer": [
      "N5 kanji appear in short everyday words. Learn onyomi and kunyomi together with a sample word.",
      "Official JLPT does not publish a fixed kanji list; this set follows common community N5 ranges (~80–100 characters)."
    ],
    "examples": [
      {
        "ja": "人",
        "en": "person",
        "reading": "ひと / じん"
      },
      {
        "ja": "男",
        "en": "man",
        "reading": "おとこ"
      },
      {
        "ja": "女",
        "en": "woman",
        "reading": "おんな"
      },
      {
        "ja": "子",
        "en": "child",
        "reading": "こ"
      }
    ]
  },
  {
    "id": "kanji-nature",
    "kind": "kanji",
    "title": "Nature & Directions",
    "titleJa": "自然・方向",
    "summary": "Nature, directions, and body-related kanji.",
    "explainer": [
      "N5 kanji appear in short everyday words. Learn onyomi and kunyomi together with a sample word.",
      "Official JLPT does not publish a fixed kanji list; this set follows common community N5 ranges (~80–100 characters)."
    ],
    "examples": [
      {
        "ja": "上",
        "en": "up / above",
        "reading": "うえ / じょう"
      },
      {
        "ja": "下",
        "en": "down / below",
        "reading": "した / か"
      },
      {
        "ja": "中",
        "en": "inside / middle",
        "reading": "なか / ちゅう"
      },
      {
        "ja": "外",
        "en": "outside",
        "reading": "そと / がい"
      }
    ]
  },
  {
    "id": "kanji-verbs",
    "kind": "kanji",
    "title": "Action Kanji",
    "titleJa": "動詞の漢字",
    "summary": "Common verbs written with kanji at N5.",
    "explainer": [
      "N5 kanji appear in short everyday words. Learn onyomi and kunyomi together with a sample word.",
      "Official JLPT does not publish a fixed kanji list; this set follows common community N5 ranges (~80–100 characters)."
    ],
    "examples": [
      {
        "ja": "電",
        "en": "electricity",
        "reading": "でん"
      },
      {
        "ja": "本",
        "en": "book / origin",
        "reading": "ほん"
      },
      {
        "ja": "白",
        "en": "white",
        "reading": "しろ / はく"
      },
      {
        "ja": "赤",
        "en": "red",
        "reading": "あか"
      }
    ]
  },
  {
    "id": "gr-desu",
    "kind": "grammar",
    "title": "です / ではありません",
    "titleJa": "です",
    "summary": "Polite copula for equating nouns and na-adjectives.",
    "explainer": [
      "です makes a polite statement: 学生です (I am a student).",
      "Negative: 学生ではありません / じゃありません. Past: でした / ではありませんでした."
    ],
    "examples": [
      {
        "ja": "私は日本人です。",
        "en": "I am Japanese.",
        "reading": "わたしは にほんじん です。"
      },
      {
        "ja": "これは本ではありません。",
        "en": "This is not a book."
      }
    ]
  },
  {
    "id": "gr-masu",
    "kind": "grammar",
    "title": "ます-form verbs",
    "titleJa": "ます形",
    "summary": "Polite present/future verb ending used throughout N5.",
    "explainer": [
      "Dictionary form 食べる → polite 食べます. Negative 食べません. Past 食べました.",
      "ます-form does not show tense the same way English does; context clarifies present vs future."
    ],
    "examples": [
      {
        "ja": "毎日日本語を勉強します。",
        "en": "I study Japanese every day."
      },
      {
        "ja": "昨日映画を見ました。",
        "en": "I watched a movie yesterday."
      }
    ]
  },
  {
    "id": "gr-wa",
    "kind": "grammar",
    "title": "Particle は (topic)",
    "titleJa": "助詞「は」",
    "summary": "Marks the topic the sentence is about.",
    "explainer": [
      "は (pronounced wa) sets the topic: 私は学生です.",
      "It is not always the grammatical subject; it frames what you are talking about."
    ],
    "examples": [
      {
        "ja": "今日は忙しいです。",
        "en": "As for today, I am busy."
      },
      {
        "ja": "この店は安いです。",
        "en": "This shop is cheap."
      }
    ]
  },
  {
    "id": "gr-ga",
    "kind": "grammar",
    "title": "Particle が (subject / object of desire)",
    "titleJa": "助詞「が」",
    "summary": "Marks the subject, new information, or object of 好き／ほしい／できる.",
    "explainer": [
      "が often marks what is being identified: 猫がいます.",
      "With 好き / 嫌い / ほしい / potential forms, が marks the thing liked/wanted."
    ],
    "examples": [
      {
        "ja": "犬が好きです。",
        "en": "I like dogs."
      },
      {
        "ja": "あそこに駅があります。",
        "en": "There is a station over there."
      }
    ]
  },
  {
    "id": "gr-wo",
    "kind": "grammar",
    "title": "Particle を (object)",
    "titleJa": "助詞「を」",
    "summary": "Marks the direct object of a transitive verb.",
    "explainer": [
      "を (o) marks what receives the action: 本を読みます.",
      "Also used with motion through a space: 公園を歩きます."
    ],
    "examples": [
      {
        "ja": "水を飲みます。",
        "en": "I drink water."
      },
      {
        "ja": "音楽を聞きます。",
        "en": "I listen to music."
      }
    ]
  },
  {
    "id": "gr-ni",
    "kind": "grammar",
    "title": "Particle に (time / destination / existence)",
    "titleJa": "助詞「に」",
    "summary": "Destination, specific time, and location of existence.",
    "explainer": [
      "Destination with motion verbs: 学校に行きます.",
      "Specific time points: 七時に起きます. Existence location: 部屋に猫がいます."
    ],
    "examples": [
      {
        "ja": "東京に行きます。",
        "en": "I will go to Tokyo."
      },
      {
        "ja": "三時に会いましょう。",
        "en": "Let's meet at three."
      }
    ]
  },
  {
    "id": "gr-de",
    "kind": "grammar",
    "title": "Particle で (place of action / means)",
    "titleJa": "助詞「で」",
    "summary": "Where an action happens, or the means used.",
    "explainer": [
      "Action location: 図書館で勉強します (study at the library).",
      "Means: バスで行きます (go by bus)."
    ],
    "examples": [
      {
        "ja": "家で映画を見ます。",
        "en": "I watch movies at home."
      },
      {
        "ja": "箸で食べます。",
        "en": "I eat with chopsticks."
      }
    ]
  },
  {
    "id": "gr-he",
    "kind": "grammar",
    "title": "Particle へ (direction)",
    "titleJa": "助詞「へ」",
    "summary": "Marks direction toward a place (read as e).",
    "explainer": [
      "へ emphasizes direction: 日本へ行きます.",
      "に and へ often overlap for destinations; に is more general at N5."
    ],
    "examples": [
      {
        "ja": "うちへ帰ります。",
        "en": "I return home."
      },
      {
        "ja": "向こうへ行ってください。",
        "en": "Please go over that way."
      }
    ]
  },
  {
    "id": "gr-to",
    "kind": "grammar",
    "title": "Particle と (and / with)",
    "titleJa": "助詞「と」",
    "summary": "Complete listing 'and', or 'together with' someone.",
    "explainer": [
      "AとB = A and B (exhaustive list for nouns).",
      "人と話します = talk with a person."
    ],
    "examples": [
      {
        "ja": "パンとミルクを買いました。",
        "en": "I bought bread and milk."
      },
      {
        "ja": "友達と映画を見ます。",
        "en": "I watch a movie with a friend."
      }
    ]
  },
  {
    "id": "gr-mo",
    "kind": "grammar",
    "title": "Particle も (also)",
    "titleJa": "助詞「も」",
    "summary": "Replaces は／が／を to mean 'also / too'.",
    "explainer": [
      "私も学生です = I am also a student.",
      "も can stack: 日本語も英語も話します."
    ],
    "examples": [
      {
        "ja": "これもください。",
        "en": "This one too, please."
      },
      {
        "ja": "昨日も雨でした。",
        "en": "It was rain yesterday too."
      }
    ]
  },
  {
    "id": "gr-no",
    "kind": "grammar",
    "title": "Particle の (possession / noun modification)",
    "titleJa": "助詞「の」",
    "summary": "Links nouns: possession, description, or noun phrases.",
    "explainer": [
      "私の本 = my book. 日本語の先生 = Japanese teacher.",
      "の can turn a clause into a noun phrase in more advanced patterns."
    ],
    "examples": [
      {
        "ja": "これは母の傘です。",
        "en": "This is my mother's umbrella."
      },
      {
        "ja": "京都の寺は古いです。",
        "en": "Kyoto's temples are old."
      }
    ]
  },
  {
    "id": "gr-ka",
    "kind": "grammar",
    "title": "Questions with か",
    "titleJa": "疑問文「か」",
    "summary": "Turn statements into polite questions.",
    "explainer": [
      "Add か at the end: 学生ですか。",
      "Question words: 何、どこ、いつ、だれ、どう."
    ],
    "examples": [
      {
        "ja": "これは何ですか。",
        "en": "What is this?"
      },
      {
        "ja": "駅はどこですか。",
        "en": "Where is the station?"
      }
    ]
  },
  {
    "id": "gr-kore",
    "kind": "grammar",
    "title": "こそあど: これ／それ／あれ／どれ",
    "titleJa": "こそあど言葉",
    "summary": "Demonstratives based on distance from speaker/listener.",
    "explainer": [
      "これ near speaker, それ near listener, あれ far from both, どれ which.",
      "Adjective forms: この／その／あの／どの + noun."
    ],
    "examples": [
      {
        "ja": "これはペンです。",
        "en": "This is a pen."
      },
      {
        "ja": "あの人は先生です。",
        "en": "That person over there is a teacher."
      }
    ]
  },
  {
    "id": "gr-arimasu",
    "kind": "grammar",
    "title": "あります / います",
    "titleJa": "存在文",
    "summary": "Existence and location of things vs living beings.",
    "explainer": [
      "あります for inanimate objects; います for people and animals.",
      "Locationに + thingが + あります／います."
    ],
    "examples": [
      {
        "ja": "机の上に本があります。",
        "en": "There is a book on the desk."
      },
      {
        "ja": "公園に子供がいます。",
        "en": "There are children in the park."
      }
    ]
  },
  {
    "id": "gr-iadj",
    "kind": "grammar",
    "title": "い-adjectives",
    "titleJa": "い形容詞",
    "summary": "Conjugation of i-adjectives in polite speech.",
    "explainer": [
      "Present: 大きいです. Negative: 大きくないです. Past: 大きかったです.",
      "いい is irregular: よくないです／よかったです."
    ],
    "examples": [
      {
        "ja": "このカバンは高いです。",
        "en": "This bag is expensive."
      },
      {
        "ja": "昨日は寒かったです。",
        "en": "Yesterday was cold."
      }
    ]
  },
  {
    "id": "gr-naadj",
    "kind": "grammar",
    "title": "な-adjectives",
    "titleJa": "な形容詞",
    "summary": "Na-adjectives with です and な before nouns.",
    "explainer": [
      "Predication: 静かです. Negative: 静かではありません.",
      "Before a noun: 静かな町."
    ],
    "examples": [
      {
        "ja": "この部屋は静かです。",
        "en": "This room is quiet."
      },
      {
        "ja": "きれいな花ですね。",
        "en": "It's a pretty flower, isn't it?"
      }
    ]
  },
  {
    "id": "gr-te",
    "kind": "grammar",
    "title": "て-form basics",
    "titleJa": "て形",
    "summary": "Connecting actions and making requests.",
    "explainer": [
      "て-form links verbs: 起きて、朝ごはんを食べます.",
      "〜てください = please do ~. Group changes: う→って, む→んで, る(ichidan)→て."
    ],
    "examples": [
      {
        "ja": "座ってください。",
        "en": "Please sit down."
      },
      {
        "ja": "手を洗って、食べます。",
        "en": "I wash my hands and then eat."
      }
    ]
  },
  {
    "id": "gr-tai",
    "kind": "grammar",
    "title": "〜たいです (want to)",
    "titleJa": "たい形",
    "summary": "Express desire to do something.",
    "explainer": [
      "Stem + たいです: 食べたいです = I want to eat.",
      "Conjugates like an i-adjective: 食べたくないです."
    ],
    "examples": [
      {
        "ja": "日本へ行きたいです。",
        "en": "I want to go to Japan."
      },
      {
        "ja": "何もしたくないです。",
        "en": "I don't want to do anything."
      }
    ]
  },
  {
    "id": "gr-mashou",
    "kind": "grammar",
    "title": "〜ましょう / 〜ませんか",
    "titleJa": "提案",
    "summary": "Suggestions and invitations.",
    "explainer": [
      "ましょう = let's ~. ませんか = won't you ~? (invitation).",
      "Both use the ます-stem."
    ],
    "examples": [
      {
        "ja": "一緒に昼ごはんを食べましょう。",
        "en": "Let's have lunch together."
      },
      {
        "ja": "映画を見ませんか。",
        "en": "Would you like to see a movie?"
      }
    ]
  },
  {
    "id": "gr-teiru",
    "kind": "grammar",
    "title": "〜ています (ongoing / state)",
    "titleJa": "ている",
    "summary": "Progressive actions and resulting states.",
    "explainer": [
      "て-form + います: 食べています = is eating.",
      "Also resultative state: 結婚しています = is married."
    ],
    "examples": [
      {
        "ja": "今、雨が降っています。",
        "en": "It is raining now."
      },
      {
        "ja": "彼は東京に住んでいます。",
        "en": "He lives in Tokyo."
      }
    ]
  },
  {
    "id": "gr-kara-made",
    "kind": "grammar",
    "title": "から / まで",
    "titleJa": "から・まで",
    "summary": "From… to… for time and place.",
    "explainer": [
      "九時から五時まで働きます.",
      "東京から大阪まで = from Tokyo to Osaka."
    ],
    "examples": [
      {
        "ja": "月よう日から金よう日まで勉強します。",
        "en": "I study from Monday to Friday."
      },
      {
        "ja": "家から駅まで歩きます。",
        "en": "I walk from home to the station."
      }
    ]
  },
  {
    "id": "gr-ya-nado",
    "kind": "grammar",
    "title": "や / など (incomplete list)",
    "titleJa": "や・など",
    "summary": "Non-exhaustive 'and' listing.",
    "explainer": [
      "や lists examples, not a complete set: りんごやバナナを買いました.",
      "など means 'and so on'."
    ],
    "examples": [
      {
        "ja": "机の上に本やペンなどがあります。",
        "en": "There are books, pens, and so on on the desk."
      }
    ]
  },
  {
    "id": "gr-yori",
    "kind": "grammar",
    "title": "Comparisons with より / のほうが",
    "titleJa": "比較",
    "summary": "Saying A is more ~ than B.",
    "explainer": [
      "AのほうがBより大きいです = A is bigger than B.",
      "一番 ~ = the most ~."
    ],
    "examples": [
      {
        "ja": "電車のほうがバスより速いです。",
        "en": "Trains are faster than buses."
      },
      {
        "ja": "この中でこれが一番安いです。",
        "en": "Among these, this is the cheapest."
      }
    ]
  },
  {
    "id": "gr-shitai",
    "kind": "grammar",
    "title": "ほしいです",
    "titleJa": "ほしい",
    "summary": "Wanting a thing (not an action).",
    "explainer": [
      "Nがほしいです = I want N.",
      "For actions, use 〜たいです instead."
    ],
    "examples": [
      {
        "ja": "新しい車がほしいです。",
        "en": "I want a new car."
      },
      {
        "ja": "今は何もほしくないです。",
        "en": "I don't want anything right now."
      }
    ]
  },
  {
    "id": "gr-permission",
    "kind": "grammar",
    "title": "〜てもいいです / 〜てはいけません",
    "titleJa": "許可・禁止",
    "summary": "Permission and prohibition.",
    "explainer": [
      "て-form + もいいです = you may ~.",
      "て-form + はいけません = you must not ~."
    ],
    "examples": [
      {
        "ja": "写真を撮ってもいいです。",
        "en": "You may take photos."
      },
      {
        "ja": "ここでタバコを吸ってはいけません。",
        "en": "You must not smoke here."
      }
    ]
  },
  {
    "id": "gr-nakereba",
    "kind": "grammar",
    "title": "〜なければいけません",
    "titleJa": "義務",
    "summary": "Must / have to.",
    "explainer": [
      "ない-form stem + なければいけません (or なきゃいけません casual).",
      "Example: 勉強しなければいけません = I have to study."
    ],
    "examples": [
      {
        "ja": "九時に来なければいけません。",
        "en": "I have to come at nine."
      }
    ]
  },
  {
    "id": "gr-count",
    "kind": "grammar",
    "title": "Counters overview",
    "titleJa": "助数詞",
    "summary": "Essential N5 counters for things, people, and flat objects.",
    "explainer": [
      "つ (general), 人 (people), 枚 (flat), 本 (long cylindrical), 冊 (books).",
      "Numbers often change reading: 一人(ひとり), 二人(ふたり), 一本(いっぽん)."
    ],
    "examples": [
      {
        "ja": "りんごを三つください。",
        "en": "Three apples, please."
      },
      {
        "ja": "学生が五人います。",
        "en": "There are five students."
      }
    ]
  },
  {
    "id": "gr-giving",
    "kind": "grammar",
    "title": "あげます / もらいます / くれます",
    "titleJa": "やりもらい",
    "summary": "Giving and receiving (basic direction).",
    "explainer": [
      "あげます: I/we give to others. もらいます: receive. くれます: someone gives to me/us.",
      "Particles: 人にNをあげます／もらいます."
    ],
    "examples": [
      {
        "ja": "友達に本をあげました。",
        "en": "I gave a book to a friend."
      },
      {
        "ja": "母に時計をもらいました。",
        "en": "I received a watch from my mother."
      }
    ]
  },
  {
    "id": "gr-already",
    "kind": "grammar",
    "title": "もう / まだ",
    "titleJa": "もう・まだ",
    "summary": "Already vs still / not yet.",
    "explainer": [
      "もう食べました = I already ate. まだ食べていません = I have not eaten yet.",
      "まだです = not yet."
    ],
    "examples": [
      {
        "ja": "宿題はもう終わりました。",
        "en": "I already finished the homework."
      },
      {
        "ja": "電車はまだ来ていません。",
        "en": "The train has not come yet."
      }
    ]
  },
  {
    "id": "gr-because",
    "kind": "grammar",
    "title": "から (because)",
    "titleJa": "から（理由）",
    "summary": "Giving a reason.",
    "explainer": [
      "Reasonから、result。寒いですから、コートを着ます.",
      "Can follow nouns/adjectives/verbs in polite form."
    ],
    "examples": [
      {
        "ja": "忙しいですから、明日行きます。",
        "en": "Because I'm busy, I'll go tomorrow."
      }
    ]
  },
  {
    "id": "gr-omou",
    "kind": "grammar",
    "title": "〜と思います",
    "titleJa": "と思います",
    "summary": "I think that…",
    "explainer": [
      "Plain form + と思います: 明日雨が降ると思います.",
      "At N5, practice converting polite → plain before と思います."
    ],
    "examples": [
      {
        "ja": "これは少し高いと思います。",
        "en": "I think this is a bit expensive."
      }
    ]
  },
  {
    "id": "gr-tsumorida",
    "kind": "grammar",
    "title": "〜つもりです",
    "titleJa": "つもりです",
    "summary": "Intention / plan to do something.",
    "explainer": [
      "Dictionary form + つもりです: 来年日本へ行くつもりです.",
      "Negative intention: 行かないつもりです."
    ],
    "examples": [
      {
        "ja": "週末は家で休むつもりです。",
        "en": "I plan to rest at home this weekend."
      }
    ]
  },
  {
    "id": "gr-tokoro",
    "kind": "grammar",
    "title": "場所の言い方 (position words)",
    "titleJa": "位置名詞",
    "summary": "上・下・中・外・前・後ろ・隣・近く.",
    "explainer": [
      "Xの上にYがあります = Y is on top of X.",
      "Combine with あります／います for location descriptions."
    ],
    "examples": [
      {
        "ja": "猫は机の下にいます。",
        "en": "The cat is under the desk."
      },
      {
        "ja": "銀行の隣に郵便局があります。",
        "en": "There is a post office next to the bank."
      }
    ]
  },
  {
    "id": "gr-frequency",
    "kind": "grammar",
    "title": "Frequency adverbs",
    "titleJa": "頻度副詞",
    "summary": "いつも、よく、ときどき、あまり、ぜんぜん.",
    "explainer": [
      "あまり／ぜんぜん pair with negatives: あまり食べません.",
      "よく = often; ときどき = sometimes."
    ],
    "examples": [
      {
        "ja": "ときどき映画を見ます。",
        "en": "I sometimes watch movies."
      },
      {
        "ja": "ぜんぜんわかりません。",
        "en": "I don't understand at all."
      }
    ]
  },
  {
    "id": "gr-please-receive",
    "kind": "grammar",
    "title": "〜てください / 〜ないでください",
    "titleJa": "依頼",
    "summary": "Polite requests and negative requests.",
    "explainer": [
      "書いてください = please write. 書かないでください = please don't write.",
      "Common on signs and in classrooms."
    ],
    "examples": [
      {
        "ja": "ゆっくり話してください。",
        "en": "Please speak slowly."
      },
      {
        "ja": "心配しないでください。",
        "en": "Please don't worry."
      }
    ]
  },
  {
    "id": "gr-can",
    "kind": "grammar",
    "title": "できます (capability / possibility)",
    "titleJa": "できます",
    "summary": "Can do / is possible.",
    "explainer": [
      "Nができます: 日本語ができます.",
      "Dictionary form + ことができます: 泳ぐことができます."
    ],
    "examples": [
      {
        "ja": "車の運転ができます。",
        "en": "I can drive a car."
      },
      {
        "ja": "ここで写真を撮ることができます。",
        "en": "You can take photos here."
      }
    ]
  },
  {
    "id": "gr-naru",
    "kind": "grammar",
    "title": "〜く／〜に なります",
    "titleJa": "なります",
    "summary": "Becoming / changing into a state.",
    "explainer": [
      "い-adj: 大きくなります. な-adj/noun: 静かになります／先生になります.",
      "Express change over time."
    ],
    "examples": [
      {
        "ja": "春になると暖かくなります。",
        "en": "When spring comes, it becomes warm."
      }
    ]
  },
  {
    "id": "gr-time-particles",
    "kind": "grammar",
    "title": "Time expressions without に",
    "titleJa": "時の表現",
    "summary": "When to use に with time words.",
    "explainer": [
      "Clock times, days of week, dates take に. Relative words like 今日、毎日、週末 usually do not.",
      "Compare: 月曜日に行きます vs 今日行きます."
    ],
    "examples": [
      {
        "ja": "毎朝ジョギングをします。",
        "en": "I jog every morning."
      },
      {
        "ja": "土曜日に友達に会います。",
        "en": "I meet a friend on Saturday."
      }
    ]
  },
  {
    "id": "gr-adverbs-degree",
    "kind": "grammar",
    "title": "Degree: とても / ちょっと / 少し",
    "titleJa": "程度副詞",
    "summary": "Softening or strengthening descriptions.",
    "explainer": [
      "とても高いです = very expensive. ちょっと待ってください = wait a moment.",
      "少し = a little (amount or degree)."
    ],
    "examples": [
      {
        "ja": "この問題は少し難しいです。",
        "en": "This problem is a little difficult."
      }
    ]
  },
  {
    "id": "gr-plain-intro",
    "kind": "grammar",
    "title": "Plain form awareness",
    "titleJa": "普通形",
    "summary": "Dictionary/plain forms appear inside quotes and before と思います.",
    "explainer": [
      "N5 is mostly です／ます, but plain forms appear in grammar patterns.",
      "食べる (plain) vs 食べます (polite)."
    ],
    "examples": [
      {
        "ja": "彼は来ないと思います。",
        "en": "I think he won't come."
      }
    ]
  },
  {
    "id": "gr-connect-ga",
    "kind": "grammar",
    "title": "が (but)",
    "titleJa": "が（逆接）",
    "summary": "Contrastive 'but' between clauses.",
    "explainer": [
      "日本料理は好きですが、刺身は食べません.",
      "Different from subject-marking が; here it connects sentences."
    ],
    "examples": [
      {
        "ja": "行きたいですが、時間がありません。",
        "en": "I want to go, but I don't have time."
      }
    ]
  },
  {
    "id": "gr-ne-yo",
    "kind": "grammar",
    "title": "ね / よ sentence endings",
    "titleJa": "ね・よ",
    "summary": "Soft confirmation vs assertive information.",
    "explainer": [
      "ね seeks agreement: いい天気ですね.",
      "よ gives new info: 本当ですよ."
    ],
    "examples": [
      {
        "ja": "このケーキはおいしいですね。",
        "en": "This cake is delicious, isn't it?"
      },
      {
        "ja": "明日は雨ですよ。",
        "en": "Just so you know, tomorrow is rain."
      }
    ]
  },
  {
    "id": "reading-notices",
    "kind": "reading",
    "title": "Notices & Signs",
    "titleJa": "お知らせ・看板",
    "summary": "Short public notices like those in N5 information-retrieval items.",
    "explainer": [
      "N5 reading includes short passages (~80 characters) and mid-size texts (~250 characters), plus information retrieval from notices.",
      "Focus on who/what/when/where and key numbers."
    ],
    "examples": []
  },
  {
    "id": "reading-daily",
    "kind": "reading",
    "title": "Daily Reading",
    "titleJa": "日常の読解",
    "summary": "Short everyday texts: memos, plans, diary-style passages.",
    "explainer": [
      "N5 reading includes short passages (~80 characters) and mid-size texts (~250 characters), plus information retrieval from notices.",
      "Focus on who/what/when/where and key numbers."
    ],
    "examples": []
  },
  {
    "id": "reading-school",
    "kind": "reading",
    "title": "School Messages",
    "titleJa": "学校の連絡",
    "summary": "Classroom announcements and school-life reading.",
    "explainer": [
      "N5 reading includes short passages (~80 characters) and mid-size texts (~250 characters), plus information retrieval from notices.",
      "Focus on who/what/when/where and key numbers."
    ],
    "examples": []
  },
  {
    "id": "listening-daily",
    "kind": "listening",
    "title": "Daily Listening",
    "titleJa": "日常の聴解",
    "summary": "Short spoken exchanges for everyday situations (browser TTS).",
    "explainer": [
      "Official N5 listening uses recorded audio. This trainer uses your browser's Japanese text-to-speech when available.",
      "Practice extracting the key fact: time, place, object, or action."
    ],
    "examples": []
  },
  {
    "id": "listening-school",
    "kind": "listening",
    "title": "School Listening",
    "titleJa": "学校の聴解",
    "summary": "Classroom instructions and school dialogues.",
    "explainer": [
      "Official N5 listening uses recorded audio. This trainer uses your browser's Japanese text-to-speech when available.",
      "Practice extracting the key fact: time, place, object, or action."
    ],
    "examples": []
  },
  {
    "id": "listening-travel",
    "kind": "listening",
    "title": "Travel Listening",
    "titleJa": "交通の聴解",
    "summary": "Station and transport prompts.",
    "explainer": [
      "Official N5 listening uses recorded audio. This trainer uses your browser's Japanese text-to-speech when available.",
      "Practice extracting the key fact: time, place, object, or action."
    ],
    "examples": []
  }
]
