/* 课文精读数据：每单元 3 篇短文（51 篇，覆盖 A1-A2 与博科尼口语实战） */
const READING = [
  {
    "unit": 1,
    "theme": "发音与自我介绍：问候、姓名、国籍与年龄",
    "textbookRef": "《AZIONE!》Unità In Azione! · Incontro sul lago",
    "key": [
      [
        "Come ti chiami? — Mi chiamo Caroline.",
        "你叫什么名字？——我叫卡罗琳。"
      ],
      [
        "Di dove sei? — Sono tedesca, di Monaco.",
        "你是哪里人？——我是德国人，来自慕尼黑。"
      ],
      [
        "Da dove vieni? — Vengo dalla Cina.",
        "你从哪里来？——我来自中国。"
      ],
      [
        "Quanti anni hai? — Ho ventitré anni.",
        "你多大了？——我二十三岁。"
      ],
      [
        "Come stai? — Bene, grazie! E tu?",
        "你好吗？——很好，谢谢！你呢？"
      ],
      [
        "Piacere di conoscerti!",
        "很高兴认识你！"
      ],
      [
        "Complimenti, parli bene italiano!",
        "真厉害，你意大利语说得很好！"
      ],
      [
        "Scusa, come si scrive il tuo nome?",
        "打扰一下，你的名字怎么拼写？"
      ]
    ],
    "texts": [
      {
        "id": "u1-lago",
        "title": "Incontro sul lago di Como",
        "zh": "科莫湖畔的偶遇",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u1-lago.m4a",
        "s": [
          [
            "Ciao! Scusa, dov'è il bar La Vignetta?",
            "你好！打扰一下，La Vignetta 咖啡馆在哪里？"
          ],
          [
            "Come? Puoi ripetere, per favore?",
            "什么？你能再说一遍吗？"
          ],
          [
            "La Vignetta: V-i-g-n-e-t-t-a.",
            "La Vignetta：V-i-g-n-e-t-t-a。"
          ],
          [
            "Ah sì, conosco questo bar! Non sei italiana, vero?",
            "啊是的，我知道这家咖啡馆！你不是意大利人吧？"
          ],
          [
            "No, sono tedesca, di Monaco. Mi chiamo Caroline.",
            "不是，我是德国人，来自慕尼黑。我叫卡罗琳。"
          ],
          [
            "Piacere, io sono Marco, di Como.",
            "很高兴认识你，我是马可，科莫人。"
          ],
          [
            "Complimenti, parli già bene italiano!",
            "真厉害，你意大利语已经说得很好了！"
          ],
          [
            "Grazie mille! Studio italiano da pochi mesi.",
            "非常感谢！我学意大利语才几个月。"
          ],
          [
            "Il bar è qui vicino: vai sempre dritto, poi a sinistra.",
            "咖啡馆就在这附近：一直往前走，然后向左转。"
          ],
          [
            "Grazie, sei molto gentile! Ciao Marco!",
            "谢谢，你真热心！再见，马可！"
          ]
        ],
        "notes": [
          {
            "word": "scusa",
            "pos": "感叹/动词命令式",
            "zh": "打扰一下；不好意思（对平辈/年轻人用）",
            "form": "平辈用 scusa；对陌生年长者礼貌用 scusi",
            "usage": "Scusa, dov'è la stazione?（不好意思，车站在哪儿？）"
          },
          {
            "word": "chiamarsi",
            "pos": "反身动词",
            "zh": "名叫……",
            "form": "mi chiamo / ti chiami / si chiama / ci chiamiamo",
            "usage": "Come ti chiami? — Mi chiamo Marco.（你叫什么名字？——我叫马可。）"
          },
          {
            "word": "tedesca",
            "pos": "形容词/名词",
            "zh": "德国的；德国女性",
            "form": "阳性单数 tedesco，阴性 tedesca；复数 tedeschi / tedesche",
            "usage": "Sono tedesca, di Monaco.（我是德国人，来自慕尼黑。）"
          },
          {
            "word": "complimenti",
            "pos": "阳复名词",
            "zh": "夸奖、真厉害、恭喜",
            "form": "常直接用复数形式 Complimenti!",
            "usage": "Complimenti, parli bene italiano!（真厉害，你意大利语说得真好！）"
          },
          {
            "word": "gentile",
            "pos": "形容词",
            "zh": "客气的、友善的、热心的",
            "form": "单数男女同形 gentile，复数 gentili",
            "usage": "Sei molto gentile, grazie mille!（你真热心，太谢谢了！）"
          },
          {
            "word": "per favore",
            "pos": "礼貌短语",
            "zh": "请、麻烦一下",
            "form": "固定搭配，也可说 per piacere",
            "usage": "Puoi ripetere, per favore?（麻烦你能重复一遍吗？）"
          }
        ],
        "patterns": [
          {
            "pattern": "Non sei + 国籍, vero?",
            "inText": "Non sei italiana, vero?",
            "explain": "句尾加上 , vero? 相当于中文的“……对吧？/……是吧？”，用来温和确认自己的猜测。",
            "examples": [
              "Sei cinese, vero? — 你是中国人，对吧？",
              "Parli italiano, vero? — 你会说意大利语吧？"
            ]
          },
          {
            "pattern": "Sono + 国籍, di + 城市",
            "inText": "No, sono tedesca, di Monaco.",
            "explain": "介绍国籍时直接用 essere + 国籍形容词（注意阴阳性配合），说明来自哪个城市则用介词 di + 城市名。",
            "examples": [
              "Sono cinese, di Shanghai. — 我是中国人，来自上海。",
              "Marco è italiano, di Como. — 马可是意大利人，来自科莫。"
            ]
          },
          {
            "pattern": "Studio italiano da + 时间段",
            "inText": "Studio italiano da pochi mesi.",
            "explain": "da + 一段时间（配合现在时），表示“从过去一直持续到现在已经学了多久”。",
            "examples": [
              "Abito a Milano da un anno. — 我在米兰住了一年了。",
              "Studio italiano da due mesi. — 我学意大利语两个月了。"
            ]
          }
        ],
        "q": [
          [
            "Di dov'è Caroline?",
            "卡罗琳来自哪里？",
            [
              "Di Como",
              "Di Monaco",
              "Di Milano"
            ],
            1,
            "卡罗琳说 Sono tedesca, di Monaco."
          ],
          [
            "Dove si trova il bar La Vignetta?",
            "咖啡馆怎么走？",
            [
              "Sempre dritto, poi a sinistra",
              "Sempre dritto, poi a destra",
              "È lontano dal lago"
            ],
            0,
            "马可说 vai sempre dritto, poi a sinistra."
          ]
        ],
        "g": [
          [
            "scusa",
            "打扰一下；不好意思（对平辈/年轻人用）（感叹/动词命令式）"
          ],
          [
            "chiamarsi",
            "名叫……（反身动词）"
          ],
          [
            "tedesca",
            "德国的；德国女性（形容词/名词）"
          ],
          [
            "complimenti",
            "夸奖、真厉害、恭喜（阳复名词）"
          ],
          [
            "gentile",
            "客气的、友善的、热心的（形容词）"
          ],
          [
            "per favore",
            "请、麻烦一下（礼貌短语）"
          ]
        ]
      },
      {
        "id": "u1-amici",
        "title": "Nuovi amici all'università",
        "zh": "大学里的新朋友",
        "kind": "单元综合短文",
        "level": "A1",
        "audio": "audio/r/u1-amici.m4a",
        "s": [
          [
            "Ciao a tutti! Mi chiamo Lin e ho ventitré anni.",
            "大家好！我叫林，今年二十三岁。"
          ],
          [
            "Sono cinese, vengo da Shanghai, ma oggi vivo a Milano.",
            "我是中国人，来自上海，但现在住在米兰。"
          ],
          [
            "La mia migliore amica qui si chiama Sara ed è italiana.",
            "我在这里最好的女性朋友叫萨拉，她是意大利人。"
          ],
          [
            "Abbiamo anche un amico francese e uno studente marocchino.",
            "我们还有一位法国男性朋友和一位摩洛哥学生。"
          ],
          [
            "Ogni lunedì e venerdì studiamo insieme la lingua italiana.",
            "每周一和周五我们一起学习意大利语。"
          ],
          [
            "«Ciao Lin, come stai oggi?» chiede sempre Sara.",
            "“嗨林，你今天好吗？”萨拉总是这样问。"
          ],
          [
            "«Molto bene, grazie! E tu?» rispondo io.",
            "“非常好，谢谢！你呢？”我回答。"
          ],
          [
            "Domani sera facciamo una cena a casa mia con pasta e gelato.",
            "明天晚上我们在我家吃晚餐，有意大利面和冰淇淋。"
          ],
          [
            "Siamo davvero felici di avere amici da tanti paesi!",
            "有来自这么多国家的朋友，我们真的非常开心！"
          ]
        ],
        "notes": [
          {
            "word": "vengo da",
            "pos": "动词短语",
            "zh": "我来自……（原形 venire）",
            "form": "vengo / vieni / viene / veniamo / venite / vengono",
            "usage": "Da dove vieni? — Vengo da Shanghai.（你从哪儿来？——我来自上海。）"
          },
          {
            "word": "avere ... anni",
            "pos": "固定表达",
            "zh": "……岁（意大利语说“拥有几岁”）",
            "form": "ho / hai / ha / abbiamo / avete / hanno + 数字 + anni",
            "usage": "Quanti anni hai? — Ho ventitré anni.（你几岁？——我二十三岁。）"
          },
          {
            "word": "amico / amica",
            "pos": "名词",
            "zh": "男性朋友 / 女性朋友",
            "form": "阳复 amici；阴复 amiche（注意加 h 保硬音 /k/）",
            "usage": "Un amico francese e un'amica italiana.（一位法国男同学和一位意大利女同学。）"
          },
          {
            "word": "marocchino",
            "pos": "形容词",
            "zh": "摩洛哥的",
            "form": "其他常见国籍：francese, russo, greco, rumeno, cinese",
            "usage": "Un amico marocchino e una studentessa greca.（一位摩洛哥朋友和一位希腊女生。）"
          },
          {
            "word": "insieme",
            "pos": "副词",
            "zh": "一起、共同",
            "form": "无词尾变化",
            "usage": "Studiamo insieme ogni lunedì.（我们每周一一起学习。）"
          },
          {
            "word": "cena",
            "pos": "阴性名词",
            "zh": "晚餐",
            "form": "复数 cene；搭配 fare una cena（聚餐吃晚饭）",
            "usage": "Domani sera facciamo una cena a casa.（明晚我们在家吃晚饭。）"
          }
        ],
        "patterns": [
          {
            "pattern": "Da dove vieni? — Vengo da + 城市",
            "inText": "Sono cinese, vengo da Shanghai.",
            "explain": "除了 Di dove sei?，也可以用 Da dove vieni? 问出身；城市名前用 da，国家名前常缩合（dalla Cina, dal Giappone）。",
            "examples": [
              "Da dove vieni? — Vengo da Pechino. — 你从哪来？——我来自北京。",
              "Vengo dalla Cina. — 我来自中国。"
            ]
          },
          {
            "pattern": "Come stai? — Molto bene, grazie! E tu?",
            "inText": "«Ciao Lin, come stai oggi?» — «Molto bene, grazie! E tu?»",
            "explain": "最常用的熟人寒暄组合：问近况用 stare（不用 essere），反问对方直接说 E tu?。",
            "examples": [
              "Ciao Marco, come stai? — Non c'è male, e tu? — 嗨马可，你好吗？——还不错，你呢？"
            ]
          },
          {
            "pattern": "Ho + 数字 + anni",
            "inText": "Mi chiamo Lin e ho ventitré anni.",
            "explain": "说年龄必须用 avere（有），千万不要直译中文或英文说 *sono 23 anni。",
            "examples": [
              "Quanti anni ha tuo fratello? — Ha venti anni. — 你哥哥多大？——他二十岁。"
            ]
          }
        ],
        "q": [
          [
            "Quando studiano italiano insieme?",
            "他们什么时候一起学意大利语？",
            [
              "Ogni lunedì e venerdì",
              "Ogni sabato e domenica",
              "Solo domani sera"
            ],
            0,
            "文中写着 Ogni lunedì e venerdì studiamo insieme."
          ],
          [
            "Cosa mangiano domani sera?",
            "他们明晚吃什么？",
            [
              "Pizza e caffè",
              "Pasta e gelato",
              "Pane e tonno"
            ],
            1,
            "文中说 facciamo una cena a casa mia con pasta e gelato."
          ]
        ],
        "g": [
          [
            "vengo da",
            "我来自……（原形 venire）（动词短语）"
          ],
          [
            "avere ... anni",
            "……岁（意大利语说“拥有几岁”）（固定表达）"
          ],
          [
            "amico / amica",
            "男性朋友 / 女性朋友（名词）"
          ],
          [
            "marocchino",
            "摩洛哥的（形容词）"
          ],
          [
            "insieme",
            "一起、共同（副词）"
          ],
          [
            "cena",
            "晚餐（阴性名词）"
          ]
        ]
      },
      {
        "id": "u1-campus",
        "title": "Il primo giorno alla Bocconi",
        "zh": "博科尼校园第一天：自我介绍与新同学",
        "kind": "实战对话",
        "level": "A1",
        "audio": "audio/r/u1-campus.m4a",
        "s": [
          [
            "Buongiorno! Scusa, è questa l'aula del corso di italiano?",
            "你好！打扰一下，这是意大利语课的教室吗？"
          ],
          [
            "Sì, è proprio questa! Entra pure, la lezione comincia tra cinque minuti.",
            "是的，就是这间！请进吧，课程五分钟后开始。"
          ],
          [
            "Grazie mille! Mi chiamo Lin, sono cinese, di Shanghai.",
            "非常感谢！我叫林，我是中国人，来自上海。"
          ],
          [
            "Piacere, io sono Giulia, sono di Torino ma abito a Milano con mio fratello.",
            "幸会，我叫朱莉娅，我是都灵人，但现在和我哥哥住在米兰。"
          ],
          [
            "Che bello! Quanti anni hai, Giulia?",
            "真不错！朱莉娅，你多大了？"
          ],
          [
            "Ho ventidue anni e studio economia. E tu, che lingue parli?",
            "我二十二岁，学经济。你呢，你会说哪些语言？"
          ],
          [
            "Parlo cinese, inglese e un po' di italiano, ma voglio imparare bene.",
            "我会说中文、英语和一点意大利语，但我想学好。"
          ],
          [
            "Sei già molto bravo! Hai una penna e un quaderno per prendere appunti?",
            "你已经很棒了！你有笔和本子记笔记吗？"
          ],
          [
            "Sì, ho una penna nera e un quaderno viola nello zaino.",
            "有，我背包里有一支黑笔和一个紫色本子。"
          ],
          [
            "Perfetto! Allora sediamoci vicino alla finestra, così vediamo bene la lavagna.",
            "太好了！那我们坐窗边吧，这样能看清黑板。"
          ]
        ],
        "notes": [
          {
            "word": "proprio",
            "pos": "副词",
            "zh": "正是；确实",
            "form": "不变形",
            "usage": "è proprio questa 正是这间；proprio bene 非常好"
          },
          {
            "word": "entra pure",
            "pos": "祈使+副词",
            "zh": "请进吧；尽管进",
            "form": "entrare 的 tu 祈使式 + pure（表客气允许）",
            "usage": "accomodati pure 请随便坐；chiedi pure 尽管问"
          },
          {
            "word": "tra cinque minuti",
            "pos": "时间短语",
            "zh": "五分钟后",
            "form": "tra / fra + 时间段",
            "usage": "la lezione comincia tra cinque minuti 课五分钟后开始"
          },
          {
            "word": "bravo / brava",
            "pos": "形容词",
            "zh": "能干的；出色的",
            "form": "阳单 bravo，阴单 brava，复数 bravi/brave",
            "usage": "Sei molto bravo! 你真厉害！（夸人学习/做事棒）"
          },
          {
            "word": "prendere appunti",
            "pos": "动词短语",
            "zh": "记笔记",
            "form": "prendere + appunti（阳性复数）",
            "usage": "un quaderno per prendere appunti 用来记笔记的本子"
          },
          {
            "word": "sediamoci",
            "pos": "反身祈使式",
            "zh": "我们坐下吧",
            "form": "sedersi 的 noi 祈使式：sediamo + ci",
            "usage": "sediamoci vicino alla finestra 我们坐窗边吧"
          }
        ],
        "patterns": [
          {
            "pattern": "È questa + 名词…?",
            "inText": "Scusa, è questa l'aula del corso di italiano?",
            "explain": "确认地点或物品是不是自己要找的那个，口语非常高频。",
            "examples": [
              "È questo il tuo zaino? 这是你的背包吗？",
              "È questa la fermata giusta? 这是正确的那一站吗？"
            ]
          },
          {
            "pattern": "Sono di + 城市, ma abito a + 城市",
            "inText": "Sono di Torino ma abito a Milano con mio fratello.",
            "explain": "口语考试自我介绍高分句：区分「老家哪里（essere di）」和「现在住哪（abitare a）」。",
            "examples": [
              "Sono di Shanghai ma abito a Milano. 我是上海人，但住在米兰。",
              "È di Roma ma studia a Bologna. 他是罗马人，但在博洛尼亚读书。"
            ]
          },
          {
            "pattern": "per + 动词原形（表目的）",
            "inText": "Hai una penna e un quaderno per prendere appunti?",
            "explain": "per 后直接跟动词原形，表示「为了…… / 用来……」。",
            "examples": [
              "Studio italiano per parlare con gli amici. 我学意大利语是为了和朋友聊天。",
              "Uso un'app per ripassare le parole. 我用一款应用复习单词。"
            ]
          }
        ],
        "q": [
          [
            "Di dov'è Giulia e dove abita adesso?",
            "朱莉娅是哪里人，现在住在哪里？",
            [
              "È di Milano e abita a Torino.",
              "È di Torino ma abita a Milano con suo fratello.",
              "È di Shanghai e abita da sola."
            ],
            1,
            "文中 Giulia 说：sono di Torino ma abito a Milano con mio fratello。"
          ],
          [
            "Che cosa ha Lin nello zaino?",
            "林的背包里有什么？",
            [
              "Un libro rosso e una chiave.",
              "Una penna nera e un quaderno viola.",
              "Solo il cellulare."
            ],
            1,
            "Lin 说：ho una penna nera e un quaderno viola nello zaino。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 2,
    "theme": "提问、名词阴阳性复数与定/不定冠词",
    "textbookRef": "《AZIONE!》Unità 1 · In classe e in città",
    "key": [
      [
        "Che cosa c'è nello zaino?",
        "书包里有什么？"
      ],
      [
        "Di chi è questo quaderno?",
        "这个笔记本是谁的？"
      ],
      [
        "A chi scrivi questa lettera?",
        "你在给谁写这封信？"
      ],
      [
        "Com'è la nuova biblioteca?",
        "新的图书馆怎么样？"
      ],
      [
        "Quanti studenti ci sono in classe?",
        "班上有多少学生？"
      ],
      [
        "Quale libro preferisci?",
        "你更喜欢哪一本书？"
      ],
      [
        "Dove si trova la farmacia?",
        "药店在哪里？"
      ],
      [
        "Perché studi l'italiano?",
        "你为什么学意大利语？"
      ]
    ],
    "texts": [
      {
        "id": "u2-classe",
        "title": "Domande del primo giorno in classe",
        "zh": "开学第一天的课堂提问",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u2-classe.m4a",
        "s": [
          [
            "Buongiorno ragazzi! Quanti studenti siamo oggi in aula?",
            "同学们早上好！今天教室里有多少位学生？"
          ],
          [
            "Siamo dodici: sette ragazze e cinque ragazzi.",
            "我们有十二个人：七个女生和五个男生。"
          ],
          [
            "Ottimo! Com'è la vostra nuova scuola? Vi piace?",
            "太棒了！你们的新学校怎么样？你们喜欢吗？"
          ],
          [
            "È molto bella! C'è una biblioteca grande e un parco vicino.",
            "非常漂亮！有一个大图书馆，附近还有一个公园。"
          ],
          [
            "Scusi professoressa, di chi è questo quaderno blu sul tavolo?",
            "请问老师，桌子上这本蓝色的笔记本是谁的？"
          ],
          [
            "È lo zaino e il quaderno di un nuovo studente cinese.",
            "那是一位新来的中国男学生的书包和笔记本。"
          ],
          [
            "E quale libro usiamo per fare i compiti a casa?",
            "那我们回家做作业用哪一本书呢？"
          ],
          [
            "Usiamo questo libro rosso: dentro ci sono molti dialoghi utili.",
            "我们用这本红书：里面有很多实用的对话。"
          ],
          [
            "Quando finisce la lezione e dove possiamo bere un caffè?",
            "课什么时候结束？我们在哪儿可以喝杯咖啡？"
          ],
          [
            "Finiamo alle undici, poi c'è un bar proprio davanti alla scuola.",
            "我们十一点下课，学校正对面就有一家咖啡馆。"
          ]
        ],
        "notes": [
          {
            "word": "lo zaino / un nuovo studente",
            "pos": "特殊定/不定冠词",
            "zh": "书包 / 一位新学生",
            "form": "z- 或 s+辅音开头的阳性名词：定冠词用 lo（复数 gli），不定冠词用 uno",
            "usage": "lo studente, gli studenti, uno zaino, lo zucchero"
          },
          {
            "word": "di chi",
            "pos": "疑问短语",
            "zh": "谁的……",
            "form": "常放在句首：Di chi è + 单数 / Di chi sono + 复数",
            "usage": "Di chi è questa matita?（这支铅笔是谁的？）"
          },
          {
            "word": "com'è",
            "pos": "疑问缩合",
            "zh": "……怎么样（come + è）",
            "form": "问单数用 com'è，问复数用 come sono",
            "usage": "Com'è il tuo professore?（你的教授怎么样？）"
          },
          {
            "word": "quanto / quanti",
            "pos": "疑问词",
            "zh": "多少（按后面名词性数变化）",
            "form": "quanto(阳单) / quanta(阴单) / quanti(阳复) / quante(阴复)",
            "usage": "Quanti studenti ci sono? / Quante ragazze ci sono?"
          },
          {
            "word": "quale / quali",
            "pos": "疑问词",
            "zh": "哪一个 / 哪一些",
            "form": "单数男女同形 quale，复数 quali",
            "usage": "Quale libro preferisci?（你更喜欢哪本书？）"
          },
          {
            "word": "compito",
            "pos": "阳性名词",
            "zh": "作业、任务",
            "form": "复数 compiti；常用搭配 fare i compiti（做作业）",
            "usage": "Ogni sera faccio i compiti d'italiano.（我每晚做意大利语作业。）"
          }
        ],
        "patterns": [
          {
            "pattern": "Quanti / Quante + 复数名词 + ci sono?",
            "inText": "Quanti studenti siamo oggi in aula?",
            "explain": "quanto 当“多少”讲时，必须跟后面的名词做性数配合（阳复 quanti，阴复 quante）。",
            "examples": [
              "Quanti libri hai nello zaino? — 你书包里有几本书？",
              "Quante finestre ha la camera? — 房间有几扇窗？"
            ]
          },
          {
            "pattern": "Di chi è + 单数 / Di chi sono + 复数?",
            "inText": "Di chi è questo quaderno blu sul tavolo?",
            "explain": "询问物品归属：单数用 è，复数用 sono；回答直接用 È di + 人名。",
            "examples": [
              "Di chi sono queste chiavi? — Sono di Sara. — 这些钥匙是谁的？——是萨拉的。"
            ]
          },
          {
            "pattern": "Com'è + 单数? / Come sono + 复数?",
            "inText": "Com'è la vostra nuova scuola?",
            "explain": "询问人或事物的特征、外貌或印象，回答一般用形容词。",
            "examples": [
              "Com'è Milano? — È grande e viva. — 米兰怎么样？——又大又有活力。"
            ]
          }
        ],
        "q": [
          [
            "Quanti studenti ci sono oggi in aula?",
            "今天教室里有多少学生？",
            [
              "Dieci",
              "Dodici",
              "Quindici"
            ],
            1,
            "文中说 Siamo dodici: sette ragazze e cinque ragazzi."
          ],
          [
            "Di chi è il quaderno blu?",
            "蓝色笔记本是谁的？",
            [
              "Della professoressa",
              "Di un nuovo studente cinese",
              "Di una ragazza italiana"
            ],
            1,
            "文中回答 È lo zaino e il quaderno di un nuovo studente cinese."
          ]
        ],
        "g": [
          [
            "lo zaino / un nuovo studente",
            "书包 / 一位新学生（特殊定/不定冠词）"
          ],
          [
            "di chi",
            "谁的……（疑问短语）"
          ],
          [
            "com'è",
            "……怎么样（come + è）（疑问缩合）"
          ],
          [
            "quanto / quanti",
            "多少（按后面名词性数变化）（疑问词）"
          ],
          [
            "quale / quali",
            "哪一个 / 哪一些（疑问词）"
          ],
          [
            "compito",
            "作业、任务（阳性名词）"
          ]
        ]
      },
      {
        "id": "u2-zaino",
        "title": "Cosa c'è nella mia giornata a Milano",
        "zh": "米兰日常里的名词与冠词",
        "kind": "单元综合短文",
        "level": "A1",
        "audio": "audio/r/u2-zaino.m4a",
        "s": [
          [
            "Ogni mattina apro la finestra e guardo l'orologio sulla parete.",
            "每天早上我打开窗户，看一眼墙上的钟。"
          ],
          [
            "Metto nello zaino un libro, due quaderni, una matita e il cellulare.",
            "我往书包里放一本书、两本笔记本、一支铅笔和手机。"
          ],
          [
            "Oggi ho un viaggio breve in treno: vado alla stazione centrale.",
            "今天我有一趟短途火车旅行：我去中央火车站。"
          ],
          [
            "Sulla strada incontro un'amica studentessa e un turista simpatico.",
            "路上我遇到一位当学生的女性朋友和一位友善的游客。"
          ],
          [
            "Il turista chiede: «Scusi, dov'è una farmacia aperta? Ho bisogno di aiuto.»",
            "游客问：“请问，开着的药店在哪儿？我需要帮忙。”"
          ],
          [
            "A Milano ci sono molte farmacie vicino al parco e al lago artificiale.",
            "在米兰的公园和人工湖附近有很多家药店。"
          ],
          [
            "Poi compriamo un'arancia, un po' di cioccolato e una bottiglia d'acqua.",
            "接着我们买了一个橙子、一点巧克力和一瓶水。"
          ],
          [
            "Mio fratello è un bravo medico, e anche i suoi amici sono medici.",
            "我哥哥是一位好医生，他的朋友们也都是医生。"
          ],
          [
            "Studiare gli articoli e i plurali sembra difficile, ma così diventa chiaro!",
            "学冠词和复数看起来有点难，但这样放在句子里就清楚多了！"
          ]
        ],
        "notes": [
          {
            "word": "l'orologio / un'amica / un'arancia",
            "pos": "省音冠词",
            "zh": "元音开头名词的冠词规则",
            "form": "定冠词男女元音开头都省音为 l'；不定冠词只有阴性省音 un'（阳性仍为 un，如 un amico）",
            "usage": "un amico（男）vs un'amica（女）；un'arancia（阴）vs un orologio（阳）"
          },
          {
            "word": "farmacia → farmacie",
            "pos": "特殊复数",
            "zh": "药店（重音在 i 上）",
            "form": "farmacìa 的 i 重读，所以复数保留 i 变成 farmacie；而 arància 的 i 不重读，复数省 i 变成 arance",
            "usage": "molte farmacie（很多药店）/ due arance（两个橙子）"
          },
          {
            "word": "medico → medici",
            "pos": "特殊复数",
            "zh": "医生",
            "form": "-co 结尾且倒数第三个音节重读，复数常变为 -ci（如 mèdico → medici, amìco → amici）",
            "usage": "un bravo medico → due bravi medici"
          },
          {
            "word": "turista",
            "pos": "男女同形名词",
            "zh": "游客（以 -ista 结尾）",
            "form": "单数靠冠词分男女：il/un turista（男），la/una turista（女）；复数 i turisti / le turiste",
            "usage": "un turista simpatico / una turista cinese"
          },
          {
            "word": "parete",
            "pos": "阴性名词",
            "zh": "内墙、墙壁",
            "form": "以 -e 结尾需记阴阳性：la parete（阴），复数 le pareti",
            "usage": "l'orologio sulla parete（墙上的钟）"
          },
          {
            "word": "stazione",
            "pos": "阴性名词",
            "zh": "车站",
            "form": "-zione 结尾的名词几乎全是阴性：la stazione / la nazione / la lezione",
            "usage": "la stazione centrale（中央火车站）"
          }
        ],
        "patterns": [
          {
            "pattern": "un + 阳性元音名词 vs un' + 阴性元音名词",
            "inText": "incontro un'amica studentessa ... compriamo un'arancia",
            "explain": "最容易写错的冠词细节：阳性元音开头不加撇号（un amico, un elefante），阴性元音开头必须加撇号（un'amica, un'arancia）。",
            "examples": [
              "un uomo gentile — 一位友善的男士",
              "un'università famosa — 一所著名的大学"
            ]
          },
          {
            "pattern": "Ho bisogno di + 名词",
            "inText": "Ho bisogno di aiuto.",
            "explain": "表示“我需要……”，比单纯说 voglio 更自然礼貌。",
            "examples": [
              "Ho bisogno di un caffè. — 我需要一杯咖啡。",
              "Hai bisogno di un quaderno? — 你需要笔记本吗？"
            ]
          }
        ],
        "q": [
          [
            "Qual è il plurale corretto di «farmacia»?",
            "farmacia 的正确复数形式是？",
            [
              "farmace",
              "farmacie",
              "farmacii"
            ],
            1,
            "farmacìa 的 i 重读，因此复数保留 i 写作 farmacie。"
          ],
          [
            "Che lavoro fa il fratello di chi parla?",
            "说话人的哥哥做什么工作？",
            [
              "È studente",
              "È turista",
              "È medico"
            ],
            2,
            "文中说 Mio fratello è un bravo medico."
          ]
        ],
        "g": [
          [
            "l'orologio / un'amica / un'arancia",
            "元音开头名词的冠词规则（省音冠词）"
          ],
          [
            "farmacia → farmacie",
            "药店（重音在 i 上）（特殊复数）"
          ],
          [
            "medico → medici",
            "医生（特殊复数）"
          ],
          [
            "turista",
            "游客（以 -ista 结尾）（男女同形名词）"
          ],
          [
            "parete",
            "内墙、墙壁（阴性名词）"
          ],
          [
            "stazione",
            "车站（阴性名词）"
          ]
        ]
      },
      {
        "id": "u2-bocconi",
        "title": "Domande pratiche prima della lezione",
        "zh": "课前实用提问：书、教室与时间",
        "kind": "口语情景",
        "level": "A1",
        "audio": "audio/r/u2-bocconi.m4a",
        "s": [
          [
            "Scusi professoressa, posso fare una domanda prima dell'esame?",
            "打扰一下教授，考试前我可以问一个问题吗？"
          ],
          [
            "Certo, dimmi pure! Qual è il tuo dubbio?",
            "当然，尽管说吧！你的疑问是什么？"
          ],
          [
            "Quali libri e quali quaderni dobbiamo portare il giorno della prova?",
            "考试那天我们需要带哪些书和哪些本子？"
          ],
          [
            "Dovete portare solo una penna blu o nera e un documento di identità.",
            "你们只需要带一支蓝笔或黑笔，还有身份证件。"
          ],
          [
            "Capisco. E quanti esercizi ci sono nella parte scritta?",
            "明白了。那笔试部分有多少道练习题？"
          ],
          [
            "Ci sono quattro esercizi: grammatica, vocabolario, lettura e un breve testo.",
            "有四道题：语法、词汇、阅读和一篇小作文。"
          ],
          [
            "Quanto tempo abbiamo per finire tutto il test?",
            "我们有多少时间完成整个测验？"
          ],
          [
            "Avete un'ora e mezza, quindi dovete gestire bene i minuti.",
            "你们有一个半小时，所以要合理安排时间。"
          ],
          [
            "Com'è invece la parte orale? È molto difficile?",
            "那口语部分怎么样？很难吗？"
          ],
          [
            "Non preoccuparti: facciamo una conversazione sugli argomenti delle lezioni.",
            "别担心：我们就课上讲过的主题进行对话。"
          ]
        ],
        "notes": [
          {
            "word": "dubbio",
            "pos": "阳性名词",
            "zh": "疑问；困惑",
            "form": "复数 dubbi",
            "usage": "Qual è il tuo dubbio? 你的疑问是什么？；senza dubbio 毫无疑问"
          },
          {
            "word": "documento di identità",
            "pos": "名词短语",
            "zh": "身份证件（护照/居留/学生证）",
            "form": "阳性单数",
            "usage": "portare un documento di identità 带身份证件"
          },
          {
            "word": "parte scritta / orale",
            "pos": "名词短语",
            "zh": "笔试部分 / 口试部分",
            "form": "la parte（阴性）+ 形容词",
            "usage": "superare la parte scritta 通过笔试部分"
          },
          {
            "word": "un'ora e mezza",
            "pos": "时间短语",
            "zh": "一个半小时",
            "form": "ora 为阴性元音开头，用 un'ora；mezza 随阴性变",
            "usage": "abbiamo un'ora e mezza 我们有一个半小时"
          },
          {
            "word": "gestire",
            "pos": "动词(-isc-)",
            "zh": "安排；管理",
            "form": "io gestisco, tu gestisci, lui gestisce",
            "usage": "gestire bene il tempo 合理安排时间"
          },
          {
            "word": "non preoccuparti",
            "pos": "否定反身祈使",
            "zh": "别担心",
            "form": "non + 动词原形（tu 否定祈使式）",
            "usage": "Non preoccuparti, andrà bene! 别担心，会顺利的！"
          }
        ],
        "patterns": [
          {
            "pattern": "Qual è + 单数 / Quali + 复数",
            "inText": "Quali libri e quali quaderni dobbiamo portare il giorno della prova?",
            "explain": "提问「哪一个 / 哪些」。注意 Qual è 不加撇号，复数一律用 quali。",
            "examples": [
              "Qual è l'aula giusta? 哪间是正确的教室？",
              "Quali argomenti escono all'esame? 考试会考哪些主题？"
            ]
          },
          {
            "pattern": "Quanto / Quanta / Quanti / Quante + 名词",
            "inText": "Quanti esercizi ci sono nella parte scritta? / Quanto tempo abbiamo?",
            "explain": "quanto 必须和后面名词保持性数一致：tempo(阳单)→quanto，esercizi(阳复)→quanti。",
            "examples": [
              "Quante pagine dobbiamo studiare? 我们要学多少页？",
              "Quanta acqua bevi al giorno? 你每天喝多少水？"
            ]
          },
          {
            "pattern": "Com'è + 单数名词？",
            "inText": "Com'è invece la parte orale?",
            "explain": "询问某人/某事「怎么样」，是口语考官最爱用来引导描述的问句。",
            "examples": [
              "Com'è la tua università? 你的大学怎么样？",
              "Com'è il professore di italiano? 意大利语老师怎么样？"
            ]
          }
        ],
        "q": [
          [
            "Che cosa devono portare gli studenti all'esame?",
            "学生考试必须带什么？",
            [
              "Il dizionario e il libro.",
              "Una penna blu o nera e un documento di identità.",
              "Il computer e gli appunti."
            ],
            1,
            "教授说：Dovete portare solo una penna blu o nera e un documento di identità。"
          ],
          [
            "Quanto dura la parte scritta del test?",
            "笔试部分持续多长时间？",
            [
              "Un'ora.",
              "Un'ora e mezza.",
              "Due ore."
            ],
            1,
            "教授回答：Avete un'ora e mezza。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 3,
    "theme": "现在时变位（规则、-isc-、不规则）与 a + 不定式",
    "textbookRef": "《AZIONE!》Unità 3 · La giornata di Lele",
    "key": [
      [
        "Che cosa fai di solito la mattina?",
        "你早上通常做什么？"
      ],
      [
        "Abito a Como ma lavoro a Milano.",
        "我住在科莫，但在米兰工作。"
      ],
      [
        "Quando finisci di lavorare?",
        "你什么时候下班？"
      ],
      [
        "Preferisco bere un caffè senza zucchero.",
        "我更喜欢喝不加糖的咖啡。"
      ],
      [
        "Comincio a studiare alle nove.",
        "我九点开始学习。"
      ],
      [
        "Non capisco bene, puoi parlare più piano?",
        "我不太懂，你能说慢一点吗？"
      ],
      [
        "Esco con gli amici il sabato sera.",
        "我周六晚上和朋友们出门。"
      ],
      [
        "Riesco a leggere testi brevi in italiano.",
        "我能读懂简短的意大利语文章了。"
      ]
    ],
    "texts": [
      {
        "id": "u3-lele",
        "title": "La giornata di Lele tra Como e Milano",
        "zh": "莱莱在科莫与米兰之间的一天",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u3-lele.m4a",
        "s": [
          [
            "Lele abita a Como, ma dal lunedì al venerdì lavora a Milano.",
            "莱莱住在科莫，但周一到周五在米兰工作。"
          ],
          [
            "La mattina presto fa colazione, beve un caffè e poi esce di casa.",
            "一大早他吃早饭、喝一杯咖啡，然后出门。"
          ],
          [
            "Prende sempre il treno delle sette e mezza e legge le notizie sul telefono.",
            "他总是坐七点半的火车，并在手机上看新闻。"
          ],
          [
            "In ufficio parla con molte persone, ascolta le richieste e risponde al telefono.",
            "在办公室他和很多人通话，倾听需求并接听电话。"
          ],
          [
            "A mezzogiorno pranza con i colleghi: preferisce un piatto di pasta o un panino.",
            "中午他和同事吃午饭：他更喜欢一盘意面或一个三明治。"
          ],
          [
            "Finisce di lavorare alle cinque del pomeriggio e torna a casa.",
            "他下午五点下班回家。"
          ],
          [
            "La sera cucina una cena semplice, pulisce la cucina e ascolta una canzone.",
            "晚上他做一顿简单的晚饭，收拾厨房，再听一首歌。"
          ],
          [
            "Il sabato viene a Milano con gli amici: vanno al museo o camminano in centro.",
            "周六他和朋友们来米兰：他们去博物馆或者在市中心散步。"
          ],
          [
            "Lele dice sempre: «La mia giornata è piena, ma sto molto bene!»",
            "莱莱总是说：“我的一天很充实，但我过得很开心！”"
          ]
        ],
        "notes": [
          {
            "word": "esce",
            "pos": "不规则动词",
            "zh": "出门、离开（原形 uscire）",
            "form": "esco / esci / esce / usciamo / uscite / escono",
            "usage": "Esco di casa alle otto.（我八点出门。）"
          },
          {
            "word": "beve",
            "pos": "不规则动词",
            "zh": "喝（原形 bere）",
            "form": "bevo / bevi / beve / beviamo / bevete / bevono",
            "usage": "Beviamo un caffè insieme?（我们一起喝杯咖啡吗？）"
          },
          {
            "word": "preferisce / finisce / pulisce",
            "pos": "-isc- 类动词",
            "zh": "更喜欢 / 结束 / 打扫",
            "form": "单数三人称及复数第三人称加 -isc-：preferisco, preferisci, preferisce, preferiamo, preferite, preferiscono",
            "usage": "Capire, finire, preferire, pulire, spedire 都属于这一类！"
          },
          {
            "word": "viene",
            "pos": "不规则动词",
            "zh": "来（原形 venire）",
            "form": "vengo / vieni / viene / veniamo / venite / vengono",
            "usage": "Vieni con noi al museo?（你跟我们一起去博物馆吗？）"
          },
          {
            "word": "dice",
            "pos": "不规则动词",
            "zh": "说（原形 dire）",
            "form": "dico / dici / dice / diciamo / dite / dicono",
            "usage": "Che cosa dici?（你说什么？）"
          },
          {
            "word": "vanno",
            "pos": "不规则动词",
            "zh": "他们去（原形 andare）",
            "form": "vado / vai / va / andiamo / andate / vanno",
            "usage": "Andiamo al centro a piedi.（我们走路去市中心。）"
          }
        ],
        "patterns": [
          {
            "pattern": "dal lunedì al venerdì / la mattina / il sabato",
            "inText": "dal lunedì al venerdì lavora a Milano ... Il sabato viene a Milano",
            "explain": "星期前加定冠词 il（如 il sabato）表示“每逢周六”；时间区间“从……到……”用 dal … al …。",
            "examples": [
              "Il martedì e il giovedì vado in palestra. — 每周二和周四我去健身房。"
            ]
          },
          {
            "pattern": "finire di + 动词原形",
            "inText": "Finisce di lavorare alle cinque del pomeriggio.",
            "explain": "表示“结束做某事”，finire 后面接介词 di + 动词原形（注意：cominciare 用 a，finire 用 di）。",
            "examples": [
              "Quando finisci di studiare? — 你什么时候学完？"
            ]
          }
        ],
        "q": [
          [
            "Dove lavora Lele?",
            "莱莱在哪里工作？",
            [
              "A Como",
              "A Milano",
              "A Roma"
            ],
            1,
            "文中说 Lele abita a Como, ma dal lunedì al venerdì lavora a Milano."
          ],
          [
            "A che ora finisce di lavorare?",
            "他几点下班？",
            [
              "Alle sette e mezza",
              "A mezzogiorno",
              "Alle cinque del pomeriggio"
            ],
            2,
            "文中写着 Finisce di lavorare alle cinque del pomeriggio."
          ]
        ],
        "g": [
          [
            "esce",
            "出门、离开（原形 uscire）（不规则动词）"
          ],
          [
            "beve",
            "喝（原形 bere）（不规则动词）"
          ],
          [
            "preferisce / finisce / pulisce",
            "更喜欢 / 结束 / 打扫（-isc- 类动词）"
          ],
          [
            "viene",
            "来（原形 venire）（不规则动词）"
          ],
          [
            "dice",
            "说（原形 dire）（不规则动词）"
          ],
          [
            "vanno",
            "他们去（原形 andare）（不规则动词）"
          ]
        ]
      },
      {
        "id": "u3-imparare",
        "title": "Imparare a parlare italiano ogni giorno",
        "zh": "每天练习说意大利语",
        "kind": "单元综合短文",
        "level": "A1",
        "audio": "audio/r/u3-imparare.m4a",
        "s": [
          [
            "Ogni martedì e giovedì mattina vado a studiare in biblioteca.",
            "每周二和周四早上我去图书馆学习。"
          ],
          [
            "All'inizio comincio a leggere ad alta voce dieci parole nuove.",
            "一开始我会先大声朗读十个新单词。"
          ],
          [
            "Poi provo a scrivere cinque frasi corte e le leggo alla mia amica.",
            "然后我试着写五个短句，读给我的朋友听。"
          ],
          [
            "Lei mi insegna a pronunciare bene i suoni difficili.",
            "她教我怎么把难发的音读标准。"
          ],
          [
            "Piano piano mi abituo a pensare direttamente in italiano.",
            "慢慢地，我习惯了直接用意大利语思考。"
          ],
          [
            "Quando non capisco una parola, chiedo subito e non ho paura di sbagliare.",
            "遇到不懂的词我就立刻问，不怕犯错。"
          ],
          [
            "Il mercoledì pomeriggio suono la chitarra e canto canzoni italiane.",
            "周三下午我弹吉他，还唱意大利语歌。"
          ],
          [
            "Se continuo a praticare così ogni settimana, riesco a parlare sempre meglio!",
            "只要我每周继续这样练习，我就能说得越来越好！"
          ]
        ],
        "notes": [
          {
            "word": "comincio a / continuo a",
            "pos": "动词 + a + 不定式",
            "zh": "开始做…… / 继续做……",
            "form": "cominciare a + 原形；continuare a + 原形",
            "usage": "Comincio a capire i dialoghi!（我开始听懂对话了！）"
          },
          {
            "word": "provo a",
            "pos": "动词 + a + 不定式",
            "zh": "尝试做……（原形 provare）",
            "form": "provo / provi / prova / proviamo / provate / provano",
            "usage": "Provo a cucinare la pasta.（我试着做意面。）"
          },
          {
            "word": "insegna a",
            "pos": "动词 + a + 不定式",
            "zh": "教某人做……（原形 insegnare）",
            "form": "搭配：insegnare a qualcuno a fare qualcosa",
            "usage": "Mi insegna a suonare la chitarra.（她教我弹吉他。）"
          },
          {
            "word": "mi abituo a",
            "pos": "反身动词 + a",
            "zh": "习惯于做……（原形 abituarsi）",
            "form": "mi abituo / ti abitui / si abitua",
            "usage": "Mi abituo a svegliarmi presto.（我习惯早起。）"
          },
          {
            "word": "riesco a",
            "pos": "不规则动词 + a",
            "zh": "设法做到、能够成功做到（原形 riuscire）",
            "form": "riesco / riesci / riesce / riusciamo / riuscite / riescono",
            "usage": "Riesco a finire tutto oggi.（我今天能把所有事做完。）"
          },
          {
            "word": "capisco",
            "pos": "-isc- 动词",
            "zh": "明白、听懂（原形 capire）",
            "form": "capisco / capisci / capisce / capiamo / capite / capiscono",
            "usage": "Non capisco questa frase.（我没看懂这句话。）"
          }
        ],
        "patterns": [
          {
            "pattern": "动词 + a + 不定式（本单元核心句式群）",
            "inText": "vado a studiare / comincio a leggere / provo a scrivere / insegna a pronunciare / mi abituo a pensare / continuo a praticare / riesco a parlare",
            "explain": "这 8 个动词后面接动作时，中间必须加介词 a：andare a, cominciare a, continuare a, imparare a, insegnare a, abituarsi a, provare a, riuscire a。",
            "examples": [
              "Imparo a cucinare italiano. — 我学做意大利菜。",
              "Riesci a venire domani? — 你明天能来吗？"
            ]
          }
        ],
        "q": [
          [
            "Che cosa fa l'autore il mercoledì pomeriggio?",
            "作者周三下午做什么？",
            [
              "Va in biblioteca",
              "Suona la chitarra e canta",
              "Lavora in ufficio"
            ],
            1,
            "文中说 Il mercoledì pomeriggio suono la chitarra e canto canzoni italiane."
          ],
          [
            "Quale preposizione si usa dopo «provare», «riuscire» e «cominciare»?",
            "provare、riuscire、cominciare 后面接动词原形要用哪个介词？",
            [
              "di",
              "a",
              "per"
            ],
            1,
            "这组高频动词后面接不定式都用介词 a。"
          ]
        ],
        "g": [
          [
            "comincio a / continuo a",
            "开始做…… / 继续做……（动词 + a + 不定式）"
          ],
          [
            "provo a",
            "尝试做……（原形 provare）（动词 + a + 不定式）"
          ],
          [
            "insegna a",
            "教某人做……（原形 insegnare）（动词 + a + 不定式）"
          ],
          [
            "mi abituo a",
            "习惯于做……（原形 abituarsi）（反身动词 + a）"
          ],
          [
            "riesco a",
            "设法做到、能够成功做到（原形 riuscire）（不规则动词 + a）"
          ],
          [
            "capisco",
            "明白、听懂（原形 capire）（-isc- 动词）"
          ]
        ]
      },
      {
        "id": "u3-routine",
        "title": "Una giornata tipica da studente a Milano",
        "zh": "米兰留学生的典型一天",
        "kind": "拓展精读",
        "level": "A1",
        "audio": "audio/r/u3-routine.m4a",
        "s": [
          [
            "Ogni mattina apro la finestra, preparo un caffè e ascolto un podcast in italiano.",
            "每天早上我打开窗户，煮一杯咖啡，听一集意大利语播客。"
          ],
          [
            "Prima di uscire controllo l'orario delle lezioni e metto i libri nello zaino.",
            "出门前我查看课程表，把书放进背包。"
          ],
          [
            "Alle otto e mezzo prendo il tram e arrivo in università in venti minuti.",
            "八点半我坐有轨电车，二十分钟到大学。"
          ],
          [
            "Durante la lezione seguo con attenzione, leggo i testi e scrivo molte parole nuove.",
            "上课时我认真听讲，读课文并记下很多新词。"
          ],
          [
            "A mezzogiorno pranzo con i miei coinquilini e parliamo dei nostri progetti.",
            "中午我和室友吃午饭，聊聊我们的计划。"
          ],
          [
            "Nel pomeriggio vado in biblioteca perché preferisco studiare in un posto silenzioso.",
            "下午我去图书馆，因为我更喜欢在安静的地方学习。"
          ],
          [
            "Quando finisco i compiti, comincio a ripassare i verbi irregolari ad alta voce.",
            "做完作业后，我开始大声复习不规则动词。"
          ],
          [
            "La sera torno a casa, cucino la pasta e guardo una serie italiana con i sottotitoli.",
            "晚上我回家，煮意面，看带字幕的意大利剧。"
          ],
          [
            "Dopo cena continuo a leggere dieci pagine del libro e poi dormo subito.",
            "晚饭后我继续读十页书，然后马上睡觉。"
          ]
        ],
        "notes": [
          {
            "word": "prima di + 不定式",
            "pos": "介词短语",
            "zh": "在……之前",
            "form": "prima di 后接动词原形",
            "usage": "prima di uscire 出门前；prima di dormire 睡觉前"
          },
          {
            "word": "coinquilini",
            "pos": "阳性复数名词",
            "zh": "室友们",
            "form": "单数 coinquilino / coinquilina",
            "usage": "abito con due coinquilini 我和两个室友同住"
          },
          {
            "word": "preferisco",
            "pos": "动词(-isc-)",
            "zh": "我更喜欢",
            "form": "preferire 的 io 现在时（加 -isc-）",
            "usage": "preferisco studiare in biblioteca 我更喜欢在图书馆学习"
          },
          {
            "word": "finisco",
            "pos": "动词(-isc-)",
            "zh": "我完成/结束",
            "form": "finire 的 io 现在时（加 -isc-）",
            "usage": "quando finisco i compiti 当我做完作业"
          },
          {
            "word": "comincio a + 不定式",
            "pos": "动词搭配",
            "zh": "开始做……",
            "form": "cominciare a + 原形",
            "usage": "comincio a ripassare 我开始复习"
          },
          {
            "word": "continuo a + 不定式",
            "pos": "动词搭配",
            "zh": "继续做……",
            "form": "continuare a + 原形",
            "usage": "continuo a leggere 我继续读"
          }
        ],
        "patterns": [
          {
            "pattern": "cominciare a / continuare a / imparare a + 原形",
            "inText": "Comincio a ripassare i verbi irregolari ad alta voce.",
            "explain": "本单元核心句型：表示开始、继续、学会做某事时，动词后必须加介词 a 再接原形。",
            "examples": [
              "Continuo a studiare anche la domenica. 我周日也继续学习。",
              "Imparo a cucinare piatti italiani. 我学着做意大利菜。"
            ]
          },
          {
            "pattern": "preferire + 动词原形 / 名词",
            "inText": "Preferisco studiare in un posto silenzioso.",
            "explain": "-isc- 类高频动词 preferire 直接接动词原形，表达个人偏好，口语考官常问。",
            "examples": [
              "Preferisco il tè al caffè. 比起咖啡我更喜欢茶。",
              "Preferisci studiare da solo o in gruppo? 你更喜欢独自学还是小组学？"
            ]
          },
          {
            "pattern": "in + 时间段（表花费时长）",
            "inText": "Arrivo in università in venti minuti.",
            "explain": "用 in 表示「花多长时间完成某动作」，区别于 tra（多长时间之后）。",
            "examples": [
              "Faccio la spesa in mezz'ora. 我半小时买完菜。",
              "Arrivo a piedi in dieci minuti. 我走路十分钟到。"
            ]
          }
        ],
        "q": [
          [
            "Perché lo studente va in biblioteca nel pomeriggio?",
            "为什么这位学生下午去图书馆？",
            [
              "Perché lì c'è il caffè gratuito.",
              "Perché preferisce studiare in un posto silenzioso.",
              "Perché non ha libri a casa."
            ],
            1,
            "文中说：vado in biblioteca perché preferisco studiare in un posto silenzioso。"
          ],
          [
            "Che cosa fa la sera per praticare l'italiano?",
            "他晚上做什么来练习意大利语？",
            [
              "Guarda una serie italiana con i sottotitoli e legge dieci pagine.",
              "Va al cinema con il professore.",
              "Ascolta solo musica inglese."
            ],
            0,
            "文中提到：guardo una serie italiana con i sottotitoli 和 continuo a leggere dieci pagine。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 4,
    "theme": "描述人物、物品与颜色（形容词性数配合）",
    "textbookRef": "《AZIONE!》Unità 5 · Che bel vestito!",
    "key": [
      [
        "Che bel vestito azzurro!",
        "多漂亮的天蓝色连衣裙啊！"
      ],
      [
        "Di che colore è la tua borsa?",
        "你的包是什么颜色的？"
      ],
      [
        "Le scarpe bianche sono molto comode.",
        "那双白鞋很舒服。"
      ],
      [
        "I pantaloni blu non cambiano al plurale.",
        "蓝色的裤子（blu 复数不变词尾）。"
      ],
      [
        "Il professore è alto, gentile e molto simpatico.",
        "教授很高、很友善，也非常招人喜欢。"
      ],
      [
        "Questo esercizio è facile, non è difficile.",
        "这道练习很简单，不难。"
      ],
      [
        "La camera è ampia e luminosa.",
        "房间宽敞又明亮。"
      ],
      [
        "Oggi il cielo è grigio e fa freddo.",
        "今天天空灰蒙蒙的，天气很冷。"
      ]
    ],
    "texts": [
      {
        "id": "u4-negozio",
        "title": "In negozio: che bel vestito!",
        "zh": "在服装店：多漂亮的衣服！",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u4-negozio.m4a",
        "s": [
          [
            "Buongiorno! Posso aiutarla?",
            "您好！有什么可以帮您？"
          ],
          [
            "Sì, cerco un abito elegante per una festa speciale.",
            "是的，我想找一条参加特别派对的优雅裙子。"
          ],
          [
            "Guardi questo vestito azzurro: è nuovo e molto bello.",
            "您看这条天蓝色连衣裙：是新款，非常漂亮。"
          ],
          [
            "Mi piace il colore, ma preferisco una camicia bianca e una gonna blu.",
            "我喜欢这个颜色，但我更想要一件白衬衫和一条深蓝色裙子。"
          ],
          [
            "Ecco una camicia bianca di cotone e due gonne blu molto leggere.",
            "给您，这是一件白色纯棉衬衫和两条很轻便的深蓝裙子。"
          ],
          [
            "Ha anche delle scarpe comode? Magari marroni o beige?",
            "您这儿还有舒服的鞋子吗？也许棕色或者米色的？"
          ],
          [
            "Certo! Abbiamo scarpe marroni, sandali verdi e borse rosa.",
            "当然！我们有棕色的鞋、绿色的凉鞋和粉色的包。"
          ],
          [
            "Queste scarpe beige sono perfette, e la borsa arancione è davvero originale!",
            "这双米色鞋太合适了，那个橙色的包也真有个性！"
          ],
          [
            "Allora prendo la camicia bianca e le scarpe beige. Grazie mille!",
            "那我就买这件白衬衫和这双米色鞋了。非常感谢！"
          ]
        ],
        "notes": [
          {
            "word": "azzurro / bianco / giallo",
            "pos": "四尾形容词",
            "zh": "天蓝 / 白 / 黄（四形变化）",
            "form": "-o(阳单) / -a(阴单) / -i(阳复) / -e(阴复)：bianco, bianca, bianchi, bianche",
            "usage": "una camicia bianca（一件白衬衫）；le scarpe bianche（白色的鞋）"
          },
          {
            "word": "verde / marrone / arancione",
            "pos": "两尾颜色词",
            "zh": "绿 / 棕 / 橙（男女同形）",
            "form": "单数 -e，复数 -i：scarpe marroni, sandali verdi, borse arancioni",
            "usage": "una borsa arancione → due borse arancioni"
          },
          {
            "word": "blu / rosa / beige",
            "pos": "不变颜色词",
            "zh": "深蓝 / 粉红 / 米色",
            "form": "无论单复数、阴阳性，词尾永远不变！",
            "usage": "due gonne blu, borse rosa, scarpe beige"
          },
          {
            "word": "elegante / gentile / veloce",
            "pos": "两尾形容词",
            "zh": "优雅的 / 友善的 / 快的",
            "form": "单数男女同形 -e，复数统一 -i：un abito elegante / due borse eleganti",
            "usage": "un ragazzo elegante / una ragazza elegante"
          },
          {
            "word": "bel vestito",
            "pos": "特殊形容词",
            "zh": "漂亮的衣服（bello 放在名词前）",
            "form": "bello 放在名词前像定冠词一样变：un bel vestito, una bella borsa, dei bei libri",
            "usage": "Che bel vestito!（多漂亮的裙子啊！）"
          },
          {
            "word": "abito / vestito",
            "pos": "阳性名词",
            "zh": "连衣裙；正装、服装",
            "form": "日常买衣服两者常互换，复数 abiti / vestiti",
            "usage": "cerco un abito elegante（我在找一件优雅的礼服）"
          }
        ],
        "patterns": [
          {
            "pattern": "Che bel / bella + 名词!",
            "inText": "In negozio: che bel vestito!",
            "explain": "用 Che + 形容词 + 名词! 表示感叹“多么……啊！”。",
            "examples": [
              "Che bella giornata! — 多好的一天啊！",
              "Che bei colori! — 多好看的颜色啊！"
            ]
          },
          {
            "pattern": "Posso aiutarla?（服务行业尊称 Lei）",
            "inText": "Buongiorno! Posso aiutarla?",
            "explain": "在意大利商店里，店员会对顾客使用尊称 Lei（动词用第三人称单数，代词用 la/Le）。",
            "examples": [
              "Guardi questo vestito. — 您看看这条裙子。",
              "Ha delle scarpe marroni? — 您有棕色的鞋吗？"
            ]
          }
        ],
        "q": [
          [
            "Quali colori non cambiano mai al plurale?",
            "下面哪组颜色词在复数时永远不变形？",
            [
              "bianco, rosso, giallo",
              "blu, rosa, beige",
              "verde, marrone, arancione"
            ],
            1,
            "blu、rosa、beige 无论阴阳性、单复数都保持原形。"
          ],
          [
            "Che cosa compra alla fine la cliente?",
            "顾客最后买了什么？",
            [
              "Il vestito azzurro e la borsa rosa",
              "La camicia bianca e le scarpe beige",
              "Solo le gonne blu"
            ],
            1,
            "最后一句说 prendo la camicia bianca e le scarpe beige."
          ]
        ],
        "g": [
          [
            "azzurro / bianco / giallo",
            "天蓝 / 白 / 黄（四形变化）（四尾形容词）"
          ],
          [
            "verde / marrone / arancione",
            "绿 / 棕 / 橙（男女同形）（两尾颜色词）"
          ],
          [
            "blu / rosa / beige",
            "深蓝 / 粉红 / 米色（不变颜色词）"
          ],
          [
            "elegante / gentile / veloce",
            "优雅的 / 友善的 / 快的（两尾形容词）"
          ],
          [
            "bel vestito",
            "漂亮的衣服（bello 放在名词前）（特殊形容词）"
          ],
          [
            "abito / vestito",
            "连衣裙；正装、服装（阳性名词）"
          ]
        ]
      },
      {
        "id": "u4-aula",
        "title": "Il nostro professore e l'aula nuova",
        "zh": "我们的教授与新教室",
        "kind": "单元综合短文",
        "level": "A1",
        "audio": "audio/r/u4-aula.m4a",
        "s": [
          [
            "Il nostro professore di filosofia è giovane, alto e molto intelligente.",
            "我们的哲学教授很年轻，个子高，也非常聪明。"
          ],
          [
            "È sempre gentile e simpatico, mai cattivo o antipatico.",
            "他总是温和又亲切，从不凶也不讨厌。"
          ],
          [
            "La sua voce è chiara e i suoi racconti sono interessanti.",
            "他的声音清晰，讲的故事也很有意思。"
          ],
          [
            "La nostra aula è ampia, luminosa e ha grandi finestre sul giardino.",
            "我们的教室宽敞明亮，有面向花园的大窗户。"
          ],
          [
            "La mattina alle nove l'aula è piena, ma alle sei di sera è vuota.",
            "早上九点教室坐得满满的，但晚上六点就空荡荡的。"
          ],
          [
            "Sul tavolo c'è una lampada vecchia, una bottiglia d'acqua fredda e degli occhiali.",
            "桌子上有一盏旧台灯、一瓶冰水和一副眼镜。"
          ],
          [
            "Alcune domande dell'esame sono difficili, ma molte sono facili.",
            "考试里有些问题挺难，但很多都很简单。"
          ],
          [
            "Fuori il sole è caldo, l'erba è verde e una bicicletta rossa è vicino all'albero.",
            "外面阳光温暖，草地碧绿，树旁停着一辆红色自行车。"
          ],
          [
            "Quando finiamo la lezione siamo un po' stanchi, ma sempre felici!",
            "下课的时候我们有点累，但总是很开心！"
          ]
        ],
        "notes": [
          {
            "word": "simpatico / antipatico",
            "pos": "反义形容词",
            "zh": "讨人喜欢的 / 讨厌的",
            "form": "复数 simpatici / simpatiche（注意阴性复数加 h）",
            "usage": "Una persona simpatica（一个讨人喜欢的人）"
          },
          {
            "word": "pieno / vuoto",
            "pos": "反义形容词",
            "zh": "满的 / 空的",
            "form": "四形变化：pieno, piena, pieni, piene；vuoto, vuota, vuoti, vuote",
            "usage": "L'aula è piena di studenti.（教室里挤满了学生。）"
          },
          {
            "word": "ampio",
            "pos": "形容词",
            "zh": "宽敞的、广阔的",
            "form": "阳复 ampi（只留一个 i），阴单 ampia，阴复 ampie",
            "usage": "Una camera ampia e comoda.（一个宽敞舒适的房间。）"
          },
          {
            "word": "occhiali",
            "pos": "阳复名词",
            "zh": "眼镜（永远用复数）",
            "form": "gli occhiali / degli occhiali（一副眼镜）",
            "usage": "Dove sono i miei occhiali?（我的眼镜在哪儿？）"
          },
          {
            "word": "esame",
            "pos": "阳性名词",
            "zh": "考试",
            "form": "l'esame（阳单），gli esami（阳复）；搭配 fare un esame",
            "usage": "Le domande dell'esame sono facili.（考试题很简单。）"
          },
          {
            "word": "veloce / lento",
            "pos": "反义形容词",
            "zh": "快的 / 慢的",
            "form": "veloce 两尾（复数 veloci），lento 四尾（lento/a/i/e）",
            "usage": "Il treno veloce / l'autobus lento"
          }
        ],
        "patterns": [
          {
            "pattern": "È sempre + 形容词, mai + 反义词",
            "inText": "È sempre gentile e simpatico, mai cattivo o antipatico.",
            "explain": "用反义形容词成对记忆（alto/basso, facile/difficile, pieno/vuoto, vecchio/nuovo），口语描述人物特别地道。",
            "examples": [
              "Il treno è sempre veloce, mai lento. — 这趟火车总是很快，从不慢。"
            ]
          },
          {
            "pattern": "Alcuni / Alcune + 复数名词（有一些……）",
            "inText": "Alcune domande dell'esame sono difficili, ma molte sono facili.",
            "explain": "alcuni（阳复）/ alcune（阴复）表示“一些、若干”，常与 molti/molte（很多）对比使用。",
            "examples": [
              "Alcuni studenti sono cinesi, molti sono italiani. — 有些学生是中国人，很多是意大利人。"
            ]
          }
        ],
        "q": [
          [
            "Com'è l'aula alle sei di sera?",
            "晚上六点教室是什么状态？",
            [
              "È piena",
              "È vuota",
              "È chiusa"
            ],
            1,
            "文中说 alle sei di sera è vuota."
          ],
          [
            "Come viene descritto il professore?",
            "教授被描述成什么样？",
            [
              "Vecchio e antipatico",
              "Giovane, alto, gentile e intelligente",
              "Triste e stanco"
            ],
            1,
            "第一、二句描述他 giovane, alto, intelligente, gentile e simpatico."
          ]
        ],
        "g": [
          [
            "simpatico / antipatico",
            "讨人喜欢的 / 讨厌的（反义形容词）"
          ],
          [
            "pieno / vuoto",
            "满的 / 空的（反义形容词）"
          ],
          [
            "ampio",
            "宽敞的、广阔的（形容词）"
          ],
          [
            "occhiali",
            "眼镜（永远用复数）（阳复名词）"
          ],
          [
            "esame",
            "考试（阳性名词）"
          ],
          [
            "veloce / lento",
            "快的 / 慢的（反义形容词）"
          ]
        ]
      },
      {
        "id": "u4-armadio",
        "title": "Cosa metto oggi? Un invito speciale",
        "zh": "今天穿什么？参加一场特别的聚会",
        "kind": "实战对话",
        "level": "A1",
        "audio": "audio/r/u4-armadio.m4a",
        "s": [
          [
            "Stasera c'è la festa del club di danza, ma non so cosa mettere!",
            "今晚有舞蹈社的聚会，但我不知道穿什么！"
          ],
          [
            "Apri l'armadio e guardiamo insieme. Vuoi uno stile elegante o comodo?",
            "打开衣柜我们一起看。你想要优雅风还是舒适风？"
          ],
          [
            "Vorrei qualcosa di comodo ma carino, perché balliamo per tutta la sera.",
            "我想要舒服又好看的，因为我们要跳一整晚舞。"
          ],
          [
            "Che ne dici di questa camicia bianca e di quei pantaloni neri molto ampi?",
            "这件白衬衫配那条很宽松的黑裤子怎么样？"
          ],
          [
            "La camicia bianca è bella, però è un po' leggera e fuori fa freddo.",
            "白衬衫很好看，但有点薄，外面很冷。"
          ],
          [
            "Hai ragione! Allora sopra puoi mettere il cappotto lungo blu scuro.",
            "你说得对！那外面你可以穿那件深蓝色长外套。"
          ],
          [
            "E le scarpe? Quelle vecchie sono basse e comode, ma un po' brutte.",
            "那鞋子呢？那双旧的低跟又舒服，但有点丑。"
          ],
          [
            "Prendi gli stivali marroni: sono moderni, caldi e vanno bene con tutto.",
            "穿那双棕色靴子吧：时尚、暖和，而且百搭。"
          ],
          [
            "Ottima idea! Aggiungo anche una sciarpa rosa chiaro per dare un po' di colore.",
            "好主意！我再加一条浅粉色围巾提亮一下颜色。"
          ],
          [
            "Perfetto! Sei davvero elegante e pronta per una serata fantastica.",
            "完美！你真的很优雅，准备好迎接美妙的夜晚了。"
          ]
        ],
        "notes": [
          {
            "word": "qualcosa di + 阳单形容词",
            "pos": "固定结构",
            "zh": "某种……的东西",
            "form": "qualcosa di 后形容词固定用阳性单数",
            "usage": "qualcosa di comodo 舒服的东西；qualcosa di caldo 热的东西"
          },
          {
            "word": "Che ne dici di…?",
            "pos": "口语惯用语",
            "zh": "你觉得……怎么样？",
            "form": "征求意见的最高频表达",
            "usage": "Che ne dici di questa camicia? 你觉得这件衬衫怎么样？"
          },
          {
            "word": "blu scuro / rosa chiaro",
            "pos": "颜色形容词",
            "zh": "深蓝 / 浅粉",
            "form": "blu、rosa、viola 不变；颜色+chiaro/scuro 时整个词组不变",
            "usage": "pantaloni blu scuro 深蓝裤子；una sciarpa rosa chiaro 浅粉围巾"
          },
          {
            "word": "ampi",
            "pos": "形容词",
            "zh": "宽敞的；宽松的",
            "form": "原形 ampio（阳复 ampi，阴单 ampia，阴复 ampie）",
            "usage": "pantaloni ampi 宽松裤子；un'aula ampia 宽敞的教室"
          },
          {
            "word": "andare bene con tutto",
            "pos": "动词短语",
            "zh": "百搭；配什么都好看",
            "form": "andare bene con + 名词",
            "usage": "Le scarpe nere vanno bene con tutto. 黑鞋百搭。"
          },
          {
            "word": "avere ragione",
            "pos": "动词短语",
            "zh": "有道理；说得对",
            "form": "avere + ragione（无冠词）",
            "usage": "Hai ragione! 你说得对！反义：avere torto"
          }
        ],
        "patterns": [
          {
            "pattern": "qualcosa di + 阳性单数形容词",
            "inText": "Vorrei qualcosa di comodo ma carino.",
            "explain": "意大利语里 qualcosa（某事/某物）后面接形容词，必须加介词 di，且形容词固定用阳性单数。",
            "examples": [
              "Cerco qualcosa di semplice ma elegante. 我在找简单但优雅的东西。",
              "C'è qualcosa di nuovo? 有什么新鲜事吗？"
            ]
          },
          {
            "pattern": "Che ne dici di + 名词/动词原形？",
            "inText": "Che ne dici di questa camicia bianca e di quei pantaloni neri?",
            "explain": "提出建议或征求对方意见的万能口语，比 Ti piace 更地道。",
            "examples": [
              "Che ne dici di mangiare una pizza? 去吃披萨怎么样？",
              "Che ne dici di questo colore? 你觉得这个颜色怎么样？"
            ]
          },
          {
            "pattern": "形容词性数配合 + 特殊不变颜色",
            "inText": "Aggiungo anche una sciarpa rosa chiaro.",
            "explain": "普通形容词随名词性数变（pantaloni neri, scarpe vecchie），但 blu/rosa/viola 及带 chiaro/scuro 的复合色永远不变。",
            "examples": [
              "Due gonne viola 两条紫色裙子",
              "Degli stivali verde scuro 几双深绿靴子"
            ]
          }
        ],
        "q": [
          [
            "Perché non sceglie solo la camicia bianca?",
            "为什么她不只穿白衬衫？",
            [
              "Perché è troppo stretta.",
              "Perché è un po' leggera e fuori fa freddo.",
              "Perché non le piace il bianco."
            ],
            1,
            "文中说：è un po' leggera e fuori fa freddo，所以外面加了深蓝长外套。"
          ],
          [
            "Quali scarpe decide di indossare alla fine?",
            "最后她决定穿哪双鞋？",
            [
              "Le scarpe vecchie e basse.",
              "Gli stivali marroni.",
              "Le scarpe da ginnastica rosse."
            ],
            1,
            "朋友建议穿 gli stivali marroni，她回答 Ottima idea!。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 5,
    "theme": "城市、地点与介词（a/in/da/di 与缩合介词）",
    "textbookRef": "《AZIONE!》Unità 9 · La tua città",
    "key": [
      [
        "Abito in centro, vicino alla piazza.",
        "我住在市中心，靠近广场。"
      ],
      [
        "Vado all'università a piedi ogni giorno.",
        "我每天走路去大学。"
      ],
      [
        "Nel weekend andiamo al lago o in montagna.",
        "周末我们去湖边或者去山里。"
      ],
      [
        "Devo passare in farmacia e in posta.",
        "我得去一趟药店和邮局。"
      ],
      [
        "Ci vediamo davanti alla biblioteca tra dieci minuti.",
        "十分钟后我们在图书馆门口见。"
      ],
      [
        "Vengo da Roma ma ora studio a Milano.",
        "我来自罗马，但现在在米兰读书。"
      ],
      [
        "Il libro è sul tavolo, nella mia borsa.",
        "书在桌子上，在我的包里。"
      ],
      [
        "In periferia è più tranquillo che in centro.",
        "郊区比市中心安静得多。"
      ]
    ],
    "texts": [
      {
        "id": "u5-citta",
        "title": "La tua città: Milano o Bologna?",
        "zh": "你的城市：米兰还是博洛尼亚？",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u5-citta.m4a",
        "s": [
          [
            "In Italia ogni città ha il suo carattere speciale.",
            "在意大利，每座城市都有自己独特的性格。"
          ],
          [
            "Io vivo a Milano, in un quartiere tranquillo non lontano dal centro.",
            "我住在米兰，在一个离市中心不远的安静街区。"
          ],
          [
            "A Milano ci sono tanti musei, negozi, uffici e una bella vita culturale.",
            "米兰有很多博物馆、商店、写字楼，还有丰富的文化生活。"
          ],
          [
            "Molti studenti vanno all'università in metro, ma io vado spesso a piedi.",
            "很多学生坐地铁去大学，但我经常步行去。"
          ],
          [
            "La mia amica Chiara invece abita a Bologna, in centro storico.",
            "而我的朋友基娅拉住在博洛尼亚的老城区。"
          ],
          [
            "Lei dice che a Bologna si cammina bene sotto i portici, senza prendere l'auto.",
            "她说在博洛尼亚不用开车，在拱廊下散步非常舒服。"
          ],
          [
            "La sera gli studenti si incontrano in piazza o vanno al cinema e a teatro.",
            "晚上学生们在广场碰头，或者去看电影、看戏剧。"
          ],
          [
            "Nel fine settimana partiamo da Milano per andare al lago o in montagna.",
            "周末我们从米兰出发，去湖边或者去山里玩。"
          ],
          [
            "Tra una grande città e una città piccola, tu quale preferisci?",
            "在大城市和小城市之间，你更喜欢哪一种？"
          ]
        ],
        "notes": [
          {
            "word": "a Milano / in Italia",
            "pos": "核心介词规则",
            "zh": "城市用 a，国家/大区用 in",
            "form": "a + 城市（a Milano, a Roma, a Bologna）；in + 国家（in Italia, in Cina）",
            "usage": "Vivo a Milano, in Italia.（我住在意大利米兰。）"
          },
          {
            "word": "in centro / in piazza / in via",
            "pos": "地点固定搭配",
            "zh": "在市中心 / 在广场 / 在某条街",
            "form": "这些地点习惯直接用简单介词 in，不加冠词（除非后面有具体修饰语）",
            "usage": "Ci vediamo in piazza! / Abito in via Torino."
          },
          {
            "word": "a piedi",
            "pos": "交通方式短语",
            "zh": "步行、走路",
            "form": "固定用 a piedi；而坐交通工具用 in（in metro, in treno, in autobus）",
            "usage": "Vado a scuola a piedi.（我走路去上学。）"
          },
          {
            "word": "dal centro / all'università / nel fine settimana",
            "pos": "缩合介词",
            "zh": "da+il=dal / a+l'=all' / in+il=nel",
            "form": "a, da, di, in, su 遇到定冠词必须缩合成一个词！",
            "usage": "al parco, alla stazione, nel museo, sul tavolo, della città"
          },
          {
            "word": "quartiere",
            "pos": "阳性名词",
            "zh": "街区、社区",
            "form": "il quartiere，复数 i quartieri",
            "usage": "Un quartiere tranquillo e sicuro.（一个安静安全的街区。）"
          },
          {
            "word": "senza",
            "pos": "介词",
            "zh": "没有、不……",
            "form": "后面可直接接名词或动词原形（senza + 不定式）",
            "usage": "Cammino senza prendere l'auto.（我走路，不开车。）"
          }
        ],
        "patterns": [
          {
            "pattern": "a + 城市 / in + 国家 / in + 固定场所",
            "inText": "vivo a Milano ... in Italia ... si incontrano in piazza ... vanno a teatro",
            "explain": "高频场所介词口诀：a casa, a scuola, a teatro, a letto, a piedi；in centro, in periferia, in piazza, in banca, in ufficio, in biblioteca, in palestra, in farmacia。",
            "examples": [
              "Vado in biblioteca a studiare. — 我去图书馆学习。",
              "Stasera restiamo a casa. — 今晚我们待在家里。"
            ]
          },
          {
            "pattern": "Tra A e B, quale preferisci?",
            "inText": "Tra una grande città e una città piccola, tu quale preferisci?",
            "explain": "tra / fra 表示“在两者之间”，也可接时间表示“再过多久”（tra dieci minuti = 十分钟后）。",
            "examples": [
              "Tra il mare e la montagna, preferisco il mare. — 在海边和山里之间，我更喜欢海边。"
            ]
          }
        ],
        "q": [
          [
            "Come va all'università chi parla?",
            "说话人经常怎么去大学？",
            [
              "In macchina",
              "A piedi",
              "In bicicletta"
            ],
            1,
            "文中说 io vado spesso a piedi."
          ],
          [
            "Quale preposizione si usa prima di un nome di città?",
            "城市名称前通常用哪个介词？",
            [
              "in",
              "a",
              "su"
            ],
            1,
            "城市前固定用 a（如 a Milano, a Bologna）。"
          ]
        ],
        "g": [
          [
            "a Milano / in Italia",
            "城市用 a，国家/大区用 in（核心介词规则）"
          ],
          [
            "in centro / in piazza / in via",
            "在市中心 / 在广场 / 在某条街（地点固定搭配）"
          ],
          [
            "a piedi",
            "步行、走路（交通方式短语）"
          ],
          [
            "dal centro / all'università / nel fine settimana",
            "da+il=dal / a+l'=all' / in+il=nel（缩合介词）"
          ],
          [
            "quartiere",
            "街区、社区（阳性名词）"
          ],
          [
            "senza",
            "没有、不……（介词）"
          ]
        ]
      },
      {
        "id": "u5-giornata",
        "title": "Una giornata piena di commissioni",
        "zh": "跑遍全城办事情的一天",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u5-giornata.m4a",
        "s": [
          [
            "Oggi ho mille cose da fare in città, ma parto presto da casa.",
            "今天我在城里有一堆事要办，但我很早就出门了。"
          ],
          [
            "Prima vado in banca e poi in posta per spedire un pacco in Cina.",
            "我先去银行，再去邮局寄一个包裹回中国。"
          ],
          [
            "In via Dante entro in farmacia e compro delle vitamine per la mia amica.",
            "在但丁街我进了药店，给我的朋友买了些维生素。"
          ],
          [
            "A mezzogiorno vado a pranzo con Luca in un piccolo bar vicino alla libreria.",
            "中午我和卢卡在书店附近的一家小咖啡馆吃午饭。"
          ],
          [
            "Nel pomeriggio studio in biblioteca per due ore, poi vado in palestra.",
            "下午我在图书馆学习两个小时，然后去健身房。"
          ],
          [
            "In borsa ho sempre una bottiglia d'acqua, le chiavi e il telefono in tasca.",
            "我包里总装着一瓶水、钥匙，手机放在口袋里。"
          ],
          [
            "Alle sette sono stanco, ma passo al supermercato per comprare la cena.",
            "七点的时候我很累，但我还是顺路去了超市买晚饭。"
          ],
          [
            "Tra mezz'ora torno finalmente a casa e vado subito a letto!",
            "再过半小时我终于能回家，然后立刻上床睡觉！"
          ]
        ],
        "notes": [
          {
            "word": "in banca / in posta / in farmacia / in libreria / in palestra",
            "pos": "in 地点群",
            "zh": "在银行/邮局/药店/书店/健身房",
            "form": "这些公共场所泛指时全部用简单介词 in（不加冠词）",
            "usage": "Devo andare in banca e poi in posta.（我得去银行，再去邮局。）"
          },
          {
            "word": "per + 不定式",
            "pos": "目的介词",
            "zh": "为了做……",
            "form": "per + 动词原形表示目的；per + 时间表示持续时长（per due ore）",
            "usage": "Vado in posta per spedire un pacco.（我去邮局为了寄包裹。）"
          },
          {
            "word": "in borsa / in tasca",
            "pos": "空间搭配",
            "zh": "在包里 / 在口袋里",
            "form": "泛指“随身包里/兜里”常省冠词，直接用 in borsa, in tasca",
            "usage": "Ho le chiavi in tasca.（钥匙在我口袋里。）"
          },
          {
            "word": "tra mezz'ora",
            "pos": "时间介词",
            "zh": "半小时后",
            "form": "tra / fra + 时间段 = 从现在起再过多久",
            "usage": "Parto tra due giorni.（我两天后出发。）"
          },
          {
            "word": "stanco",
            "pos": "形容词",
            "zh": "累的、疲倦的",
            "form": "stanco / stanca / stanchi / stanche（复数加 h）",
            "usage": "La sera siamo un po' stanchi.（晚上我们有点累。）"
          },
          {
            "word": "a pranzo / a cena / a letto",
            "pos": "a 固定搭配",
            "zh": "去吃午饭/晚饭/去睡觉",
            "form": "固定不加冠词：andare a pranzo, andare a cena, andare a letto",
            "usage": "Andiamo a cena fuori stasera?（今晚我们出去吃晚饭吗？）"
          }
        ],
        "patterns": [
          {
            "pattern": "Vado in + 场所 + per + 动词原形",
            "inText": "vado in posta per spedire un pacco in Cina.",
            "explain": "串联“去哪里”和“去干什么”的最常用骨架。",
            "examples": [
              "Vado in biblioteca per preparare l'esame. — 我去图书馆准备考试。",
              "Vado in palestra per allenarmi. — 我去健身房锻炼。"
            ]
          },
          {
            "pattern": "tra / fra + 时间段",
            "inText": "Tra mezz'ora torno finalmente a casa.",
            "explain": "表示“再过……时间之后”，常配现在时或将来时。",
            "examples": [
              "Ci vediamo tra dieci minuti. — 我们十分钟后见。"
            ]
          }
        ],
        "q": [
          [
            "Perché va in posta?",
            "他为什么去邮局？",
            [
              "Per comprare un libro",
              "Per spedire un pacco in Cina",
              "Per incontrare Luca"
            ],
            1,
            "文中说 in posta per spedire un pacco in Cina."
          ],
          [
            "Dove tiene il telefono?",
            "他把手机放在哪里？",
            [
              "In borsa",
              "Sul tavolo",
              "In tasca"
            ],
            2,
            "文中说 il telefono in tasca."
          ]
        ],
        "g": [
          [
            "in banca / in posta / in farmacia / in libreria / in palestra",
            "在银行/邮局/药店/书店/健身房（in 地点群）"
          ],
          [
            "per + 不定式",
            "为了做……（目的介词）"
          ],
          [
            "in borsa / in tasca",
            "在包里 / 在口袋里（空间搭配）"
          ],
          [
            "tra mezz'ora",
            "半小时后（时间介词）"
          ],
          [
            "stanco",
            "累的、疲倦的（形容词）"
          ],
          [
            "a pranzo / a cena / a letto",
            "去吃午饭/晚饭/去睡觉（a 固定搭配）"
          ]
        ]
      },
      {
        "id": "u5-quartiere",
        "title": "Il mio quartiere a Milano: tra parco e negozi",
        "zh": "我在米兰的街区：公园与商店之间",
        "kind": "拓展精读",
        "level": "A1",
        "audio": "audio/r/u5-quartiere.m4a",
        "s": [
          [
            "Abito in un quartiere tranquillo a sud del centro, molto vicino all'Università Bocconi.",
            "我住在市中心以南一个安静的街区，离博科尼大学非常近。"
          ],
          [
            "Sotto casa c'è una piccola piazza con una chiesa antica e due bar sempre aperti.",
            "楼下有一个小广场，里面有一座古老的教堂和两家总是开着的咖啡馆。"
          ],
          [
            "Di fronte alla piazza si trova un grande parco verde dove la gente corre ogni mattina.",
            "广场对面有一个大绿地公园，人们每天早上在那里跑步。"
          ],
          [
            "Accanto al parco ci sono una farmacia, un ufficio postale e un supermercato aperto fino alle nove.",
            "公园旁边有一家药店、一家邮局和一家开到九点的超市。"
          ],
          [
            "Se cammino per dieci minuti verso il centro, arrivo ai Navigli, pieni di ristoranti e librerie.",
            "如果我往市中心走十分钟，就到了运河区，满是餐馆和书店。"
          ],
          [
            "Nel weekend molte famiglie vanno fuori città, in campagna, al mare o in montagna.",
            "周末很多家庭去城外，去乡村、海边或山上。"
          ],
          [
            "Io invece resto spesso nel quartiere perché mi piace passeggiare tra i negozi locali.",
            "而我经常留在街区里，因为我喜欢在本地小店之间散步。"
          ],
          [
            "L'unico difetto della zona è il traffico del mattino vicino all'ospedale e alle scuole.",
            "这片区域唯一的缺点是早上医院和学校附近的交通拥堵。"
          ],
          [
            "Nel complesso però è un posto comodissimo per vivere e studiare.",
            "但总体来说，这里是个生活和学习都非常方便的地方。"
          ]
        ],
        "notes": [
          {
            "word": "a sud del centro",
            "pos": "方位短语",
            "zh": "在市中心以南",
            "form": "a nord / sud / est / ovest di + 地点",
            "usage": "a nord di Milano 在米兰以北；nel sud dell'Italia 在意大利南部"
          },
          {
            "word": "di fronte alla",
            "pos": "缩合介词短语",
            "zh": "在……对面",
            "form": "di fronte a + la = di fronte alla",
            "usage": "di fronte alla stazione 在车站对面"
          },
          {
            "word": "si trova",
            "pos": "反身动词",
            "zh": "位于；在",
            "form": "trovarsi 的第三人称单数（复数 si trovano）",
            "usage": "Il museo si trova in centro. 博物馆位于市中心。"
          },
          {
            "word": "in campagna / al mare / in montagna",
            "pos": "地点介词搭配",
            "zh": "去乡村 / 去海边 / 去山上",
            "form": "固定介词：campagna 和 montagna 用 in，mare 用 a+il=al",
            "usage": "D'estate vado al mare, d'inverno in montagna."
          },
          {
            "word": "difetto",
            "pos": "阳性名词",
            "zh": "缺点；不足",
            "form": "复数 difetti；反义 pregio（优点）",
            "usage": "L'unico difetto è il traffico. 唯一的缺点是交通。"
          },
          {
            "word": "nel complesso",
            "pos": "连接短语",
            "zh": "总体来说；总的来说",
            "form": "口语总结高分表达",
            "usage": "Nel complesso è una città molto vivibile. 总的来说这是一座宜居城市。"
          }
        ],
        "patterns": [
          {
            "pattern": "方位短语 + 缩合介词（di fronte alla, accanto al, vicino all'）",
            "inText": "Di fronte alla piazza si trova un grande parco; accanto al parco ci sono una farmacia e un ufficio.",
            "explain": "方位词（di fronte a, accanto a, vicino a）遇定冠词必须缩合：a+la=alla, a+il=al, a+l'=all'。",
            "examples": [
              "Vicino all'università c'è la metro. 大学附近有地铁。",
              "Accanto alla banca c'è un bar. 银行旁边有咖啡馆。"
            ]
          },
          {
            "pattern": "in + 区域/大地点 vs a + 城市/小地点",
            "inText": "Molte famiglie vanno in campagna, al mare o in montagna.",
            "explain": "口语考试极易丢分的介词搭配：in città, in centro, in periferia, in campagna, in montagna；a Milano, al mare, al parco。",
            "examples": [
              "Vado in ufficio a piedi. 我走路去办公室。",
              "Andiamo al parco domenica? 我们周日去公园吗？"
            ]
          },
          {
            "pattern": "L'unico difetto è… / Nel complesso però…",
            "inText": "L'unico difetto della zona è il traffico. Nel complesso però è un posto comodissimo.",
            "explain": "口语评价城市或街区的「辩证高分模板」：先说优点，再提一个小缺点，最后用 nel complesso 总结。",
            "examples": [
              "L'unico difetto è che gli affitti sono cari. 唯一缺点是房租贵。",
              "Nel complesso mi trovo benissimo qui. 总体而言我在这里过得很开心。"
            ]
          }
        ],
        "q": [
          [
            "Che cosa si trova di fronte alla piazza?",
            "广场对面有什么？",
            [
              "Un ospedale.",
              "Un grande parco verde.",
              "Una stazione ferroviaria."
            ],
            1,
            "文中说：Di fronte alla piazza si trova un grande parco verde。"
          ],
          [
            "Qual è l'unico difetto del quartiere?",
            "这个街区唯一的缺点是什么？",
            [
              "Non ci sono supermercati.",
              "È troppo lontano dall'università.",
              "Il traffico del mattino vicino all'ospedale e alle scuole."
            ],
            2,
            "文中指出：L'unico difetto della zona è il traffico del mattino vicino all'ospedale e alle scuole。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 6,
    "theme": "吃喝、点单与喜好（vorrei、piacere 与 mancare）",
    "textbookRef": "《AZIONE!》Unità 1 · Colazione al bar",
    "key": [
      [
        "Buongiorno, vorrei un cappuccino e un cornetto, per favore.",
        "早上好，我想要一杯卡布奇诺和一个牛角包，谢谢。"
      ],
      [
        "Per me un caffè macchiato e un succo d'arancia.",
        "我要一杯玛奇朵咖啡和一杯橙汁。"
      ],
      [
        "Posso avere un bicchiere d'acqua, per favore?",
        "麻烦能给我一杯水吗？"
      ],
      [
        "Mi piace molto la pasta, e mi piacciono tantissimo i gelati!",
        "我非常喜欢意面，也超级喜欢冰淇淋！"
      ],
      [
        "Anche a me! — A me invece non piace per niente.",
        "我也是！——而我一点也不喜欢。"
      ],
      [
        "Mi manca tanto la cucina di casa.",
        "我好想念家里的饭菜。"
      ],
      [
        "Grazie mille! — Non c'è di che / Il piacere è mio.",
        "非常感谢！——不客气 / 这是我的荣幸。"
      ],
      [
        "Scusi, manca una forchetta sul tavolo.",
        "不好意思，桌上少了一把叉子。"
      ]
    ],
    "texts": [
      {
        "id": "u6-bar",
        "title": "Colazione al bar con gli amici",
        "zh": "和朋友在咖啡馆吃早餐",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u6-bar.m4a",
        "s": [
          [
            "«Ciao Caroline! Anche tu qui?» chiede Marco entrando al bar.",
            "“嗨卡罗琳！你也在这儿？”马可走进咖啡馆问。"
          ],
          [
            "«Sì! Ti presento le mie amiche Riitta e Sara. Siediti con noi!»",
            "“对呀！给你介绍我的朋友丽塔和萨拉。跟我们一起坐吧！”"
          ],
          [
            "«Volentieri! Ho molta sete e anche un po' di fame!»",
            "“很乐意！我特别渴，也有点饿了！”"
          ],
          [
            "Arriva il cameriere: «Buongiorno ragazzi, che cosa prendete?»",
            "服务员走过来：“早上好年轻人，你们点些什么？”"
          ],
          [
            "«Per me un cappuccino e un cornetto alla crema, grazie» dice Sara.",
            "“我要一杯卡布奇诺和一个奶油牛角包，谢谢。”萨拉说。"
          ],
          [
            "«Io invece vorrei un tè al limone e un panino al prosciutto» risponde Marco.",
            "“我想要一杯柠檬茶和一个火腿三明治。”马可回答。"
          ],
          [
            "«Posso avere un succo d'arancia e un caffè, per favore?» chiede Caroline.",
            "“麻烦能给我一杯橙汁和一杯浓缩咖啡吗？”卡罗琳问。"
          ],
          [
            "«Subito! Vi porto anche dei bicchieri d'acqua e dei tovaglioli.»",
            "“马上来！我也给你们拿几杯水和餐巾纸。”"
          ],
          [
            "«Che buono questo cornetto! Mi piace da morire!» — «Anche a me!»",
            "“这个牛角包真好吃！我喜欢得不得了！”——“我也是！”"
          ]
        ],
        "notes": [
          {
            "word": "vorrei",
            "pos": "礼貌点单动词",
            "zh": "我想要……（volere 的条件式）",
            "form": "比 voglio 客气得多，点单、购物首选！",
            "usage": "Vorrei un caffè e un bicchiere d'acqua, per favore."
          },
          {
            "word": "per me / prendo",
            "pos": "地道点单表达",
            "zh": "我要……（轮流点单时）",
            "form": "服务员问 Che cosa prende/prendete? 时直接说 Per me... 或 Prendo...",
            "usage": "Per me un cornetto; per lui un cappuccino."
          },
          {
            "word": "ho fame / ho sete",
            "pos": "avere 生理表达",
            "zh": "我饿了 / 我渴了",
            "form": "意大利语说“有饥饿/有口渴”，程度加 molto/molta 或 un po' di",
            "usage": "Ho molta sete e un po' di fame.（我特别渴，也有点饿。）"
          },
          {
            "word": "mi piace / mi piacciono",
            "pos": "喜好动词",
            "zh": "我喜欢（单数/动作） / 我喜欢（复数）",
            "form": "主语是被喜欢的东西！单数或动词原形用 piace，复数用 piacciono",
            "usage": "Mi piace il gelato. / Mi piacciono gli spaghetti."
          },
          {
            "word": "da morire / un sacco / per niente",
            "pos": "程度副词",
            "zh": "喜欢得要命 / 超级多 / 一点也不",
            "form": "口语高频程度表达，让语气更地道自然",
            "usage": "Mi piace un sacco! / Non mi piace per niente."
          },
          {
            "word": "anche a me / a me no",
            "pos": "附和与反驳",
            "zh": "我也是 / 我不是",
            "form": "肯定附和：Anche a me（配 piacere）/ Anch'io（配普通动词）；否定附和：Neanche a me",
            "usage": "Mi piace il caffè! — Anche a me! / A me no!"
          }
        ],
        "patterns": [
          {
            "pattern": "Vorrei… / Posso avere… / Per me…",
            "inText": "Per me un cappuccino ... Io invece vorrei un tè al limone ... Posso avere un succo d'arancia",
            "explain": "意大利咖啡馆与餐厅点单三件套，礼貌自然，记牢就能走遍意大利。",
            "examples": [
              "Vorrei un gelato al cioccolato, per favore. — 请给我来一个巧克力冰淇淋。",
              "Posso avere il conto? — 请问能结账吗？"
            ]
          },
          {
            "pattern": "Mi piace + 单数/动词 vs Mi piacciono + 复数",
            "inText": "Che buono questo cornetto! Mi piace da morire!",
            "explain": "piacere 的逻辑是“某物令我喜欢”，所以一定要看后面的名词是单数还是复数来决定用 piace 还是 piacciono。",
            "examples": [
              "Mi piace cucinare. — 我喜欢做饭。",
              "Ti piacciono le patatine fritte? — 你喜欢薯条吗？"
            ]
          }
        ],
        "q": [
          [
            "Che cosa ordina Marco al bar?",
            "马可在咖啡馆点了什么？",
            [
              "Un cappuccino e un cornetto",
              "Un tè al limone e un panino al prosciutto",
              "Un succo d'arancia e un caffè"
            ],
            1,
            "马可说 vorrei un tè al limone e un panino al prosciutto."
          ],
          [
            "Se un amico dice «Mi piacciono i cornetti» e anche a te piacciono, cosa rispondi?",
            "朋友说“我喜欢牛角包”，你也喜欢，怎么回答最准确？",
            [
              "Anch'io!",
              "Anche a me!",
              "Neanche a me!"
            ],
            1,
            "回应 mi piace / mi piacciono 必须用 Anche a me!（因为原句是 a me）。"
          ]
        ],
        "g": [
          [
            "vorrei",
            "我想要……（volere 的条件式）（礼貌点单动词）"
          ],
          [
            "per me / prendo",
            "我要……（轮流点单时）（地道点单表达）"
          ],
          [
            "ho fame / ho sete",
            "我饿了 / 我渴了（avere 生理表达）"
          ],
          [
            "mi piace / mi piacciono",
            "我喜欢（单数/动作） / 我喜欢（复数）（喜好动词）"
          ],
          [
            "da morire / un sacco / per niente",
            "喜欢得要命 / 超级多 / 一点也不（程度副词）"
          ],
          [
            "anche a me / a me no",
            "我也是 / 我不是（附和与反驳）"
          ]
        ]
      },
      {
        "id": "u6-cena",
        "title": "A cena insieme: gusti diversi e nostalgia di casa",
        "zh": "一起吃晚饭：不同口味与想家",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u6-cena.m4a",
        "s": [
          [
            "Stasera prepariamo la cena a casa e apparecchiamo la tavola con cura.",
            "今晚我们在家做晚饭，还认真摆好了餐桌。"
          ],
          [
            "Mettiamo la tovaglia pulita, i piatti, i bicchieri, le forchette e i coltelli.",
            "我们铺上干净的桌布，摆好盘子、杯子、叉子和刀子。"
          ],
          [
            "«Scusa, manca un cucchiaio per la zuppa e manca anche il sale!»",
            "“不好意思，桌上少了一把喝汤的勺子，也少了盐！”"
          ],
          [
            "«Ecco subito il cucchiaio! Vuoi anche dell'olio o del vino rosso?»",
            "“勺子马上来！你还要橄榄油还是红酒吗？”"
          ],
          [
            "A me piacciono tantissimo gli spaghetti, l'insalata fresca e il pesce.",
            "我超级喜欢意大利细面、新鲜沙拉和鱼。"
          ],
          [
            "Alla mia coinquilina invece piacciono i fagiolini e le patatine fritte.",
            "而我的室友喜欢四季豆和炸薯条。"
          ],
          [
            "«Ti piace questo dolce? È una torta fatta in casa con la marmellata!»",
            "“你喜欢这个甜点吗？这是自家做的果酱蛋糕！”"
          ],
          [
            "«Sì, è buonissima! Non è troppo dolce, è perfetta.»",
            "“喜欢，太好吃了！不会太甜，刚刚好。”"
          ],
          [
            "Ogni tanto però mi manca molto il cibo cinese e mi mancano i miei genitori.",
            "不过有时候我还是非常想念中国菜，也很想念我的父母。"
          ],
          [
            "«Ti capisco bene! Ma con gli amici qui ci divertiamo un sacco.»",
            "“我很理解你！不过在这里有朋友陪着，我们玩得超级开心。”"
          ]
        ],
        "notes": [
          {
            "word": "manca / mancano",
            "pos": "特殊动词 mancare",
            "zh": "缺少……；想念……",
            "form": "跟 piacere 一样倒装！主语是“缺少/被想念的人或物”：Mi manca la pasta / Mi mancano i miei genitori",
            "usage": "Manca una forchetta.（少一把叉子。）/ Mi manchi!（我想你！）"
          },
          {
            "word": "forchetta / coltello / cucchiaio",
            "pos": "餐具名词",
            "zh": "叉子 / 刀子 / 勺子",
            "form": "la forchetta（阴）, il coltello（阳）, il cucchiaio（阳，复数 i cucchiai）",
            "usage": "tovaglia（桌布）, tovagliolo（餐巾纸）, piatto（盘子）, bicchiere（杯子）"
          },
          {
            "word": "buonissima",
            "pos": "绝对最高级",
            "zh": "极其好吃的（buono + -issimo）",
            "form": "-issimo/a/i/e 表示“非常、极其”，要跟名词性数配合",
            "usage": "La torta è buonissima! / Gli spaghetti sono buonissimi!"
          },
          {
            "word": "troppo",
            "pos": "副词/形容词",
            "zh": "太、过于",
            "form": "作副词修饰形容词不变（troppo dolce）；作形容词修饰名词变化（troppi libri）",
            "usage": "Non è troppo dolce.（不会太甜。）"
          },
          {
            "word": "coinquilina",
            "pos": "阴性名词",
            "zh": "女室友",
            "form": "男室友 coinquilino，女室友 coinquilina",
            "usage": "La mia coinquilina cucina benissimo.（我的室友做饭超好吃。）"
          },
          {
            "word": "marmellata",
            "pos": "阴性名词",
            "zh": "果酱",
            "form": "una torta con la marmellata（果酱蛋糕）",
            "usage": "Pane, burro e marmellata per colazione.（早餐吃面包、黄油和果酱。）"
          }
        ],
        "patterns": [
          {
            "pattern": "Mi manca + 单数 / Mi mancano + 复数",
            "inText": "mi manca molto il cibo cinese e mi mancano i miei genitori.",
            "explain": "表达“我想念……”时，千万别用中文语序直译！主语是被想念的对象，单数用 manca，复数用 mancano。",
            "examples": [
              "Mi manca la mia città. — 我想念我的城市。",
              "Mi mancano i miei amici di Shanghai. — 我想念上海的朋友们。"
            ]
          }
        ],
        "q": [
          [
            "Che cosa manca sulla tavola all'inizio?",
            "一开始餐桌上少了什么？",
            [
              "Una forchetta e un bicchiere",
              "Un cucchiaio e il sale",
              "La tovaglia e i piatti"
            ],
            1,
            "文中说 manca un cucchiaio per la zuppa e manca anche il sale."
          ],
          [
            "Come si dice «我想念我的父母» in italiano?",
            "“我想念我的父母”用意大利语怎么说？",
            [
              "Mi manca i miei genitori",
              "Mi mancano i miei genitori",
              "Manco i miei genitori"
            ],
            1,
            "i miei genitori 是复数主语，所以动词用 mancano。"
          ]
        ],
        "g": [
          [
            "manca / mancano",
            "缺少……；想念……（特殊动词 mancare）"
          ],
          [
            "forchetta / coltello / cucchiaio",
            "叉子 / 刀子 / 勺子（餐具名词）"
          ],
          [
            "buonissima",
            "极其好吃的（buono + -issimo）（绝对最高级）"
          ],
          [
            "troppo",
            "太、过于（副词/形容词）"
          ],
          [
            "coinquilina",
            "女室友（阴性名词）"
          ],
          [
            "marmellata",
            "果酱（阴性名词）"
          ]
        ]
      },
      {
        "id": "u6-mensa",
        "title": "A pranzo in mensa: gusti e piatti preferiti",
        "zh": "在食堂吃午饭：聊聊口味与最爱的菜",
        "kind": "实战对话",
        "level": "A1",
        "audio": "audio/r/u6-mensa.m4a",
        "s": [
          [
            "Che fame! Cosa prendi oggi a pranzo?",
            "好饿啊！你今天午饭点什么？"
          ],
          [
            "Penso di prendere un piatto di pasta al pesto e un'insalata mista.",
            "我打算要一份青酱意面和一份综合沙拉。"
          ],
          [
            "A me invece non piace molto il pesto: preferisco il risotto allo zafferano.",
            "而我不太喜欢青酱：我更喜欢藏红花烩饭。"
          ],
          [
            "Buonissimo! È il piatto tipico di Milano, ti piacciono i piatti cremosi?",
            "超好吃！这是米兰特色菜，你喜欢奶油口感的菜吗？"
          ],
          [
            "Sì, mi piacciono moltissimo! Però qualche volta mi manca la cucina cinese.",
            "是的，我非常喜欢！不过有时候我想念中餐。"
          ],
          [
            "Ti capisco bene! Quali piatti di casa ti mancano di più?",
            "我非常理解你！你最想念家乡的哪些菜？"
          ],
          [
            "Mi mancano i ravioli fatti a mano e le zuppe calde di mia madre.",
            "我想念手工饺子和我妈妈做的热汤。"
          ],
          [
            "Allora sabato cuciniamo insieme! Io porto il vino e un dolce al caffè.",
            "那周六我们一起做饭吧！我带葡萄酒和一份咖啡甜点。"
          ],
          [
            "Che bella idea! Posso avere intanto una bottiglia d'acqua naturale?",
            "真棒的主意！那现在我可以先要一瓶不带气的矿泉水吗？"
          ],
          [
            "Certo, prendiamo anche due bicchieri e sediamoci lì vicino alla finestra.",
            "当然，我们再拿两个杯子，坐那边窗边吧。"
          ]
        ],
        "notes": [
          {
            "word": "Che fame!",
            "pos": "感叹句",
            "zh": "好饿啊！",
            "form": "che + 无冠词名词（表强烈感叹）",
            "usage": "Che sete! 好渴！；Che caldo! 好热！；Che bella idea! 真棒的主意！"
          },
          {
            "word": "penso di + 不定式",
            "pos": "动词结构",
            "zh": "我打算……；我想……",
            "form": "pensare di + 动词原形（主语相同时）",
            "usage": "Penso di prendere una pizza. 我打算点个披萨。"
          },
          {
            "word": "mi piace / mi piacciono",
            "pos": "特殊动词",
            "zh": "我喜欢（单数 / 复数）",
            "form": "被喜欢的东西是主语：单数或原形用 piace，复数用 piacciono",
            "usage": "Non mi piace il pesto. / Mi piacciono i piatti cremosi."
          },
          {
            "word": "mi manca / mi mancano",
            "pos": "特殊动词",
            "zh": "我想念 / 缺少（单数 / 复数）",
            "form": "语法和 piacere 完全一致",
            "usage": "Mi manca la cucina cinese. / Mi mancano i ravioli."
          },
          {
            "word": "fatti a mano",
            "pos": "过去分词短语",
            "zh": "手工做的",
            "form": "fatto 随 ravioli(阳复) 变 fatti",
            "usage": "pasta fatta a mano 手工意面；ravioli fatti a mano 手工饺子"
          },
          {
            "word": "acqua naturale / frizzante",
            "pos": "餐饮高频词",
            "zh": "不带气矿泉水 / 气泡水",
            "form": "在意大利餐厅必被问的二选一",
            "usage": "Una bottiglia d'acqua naturale, per favore."
          }
        ],
        "patterns": [
          {
            "pattern": "A me (invece) piace / non piace + 单数；piacciono + 复数",
            "inText": "A me invece non piace molto il pesto. / Sì, mi piacciono moltissimo!",
            "explain": "对比「我喜欢 vs 你喜欢」时用重读形式 A me / A te，不可与 mi / ti 同时叠用（不能说 A me mi piace）。",
            "examples": [
              "A me piace il caffè amaro, a te? 我喜欢黑咖啡，你呢？",
              "A noi piacciono i dolci italiani. 我们喜欢意大利甜点。"
            ]
          },
          {
            "pattern": "mi manca + 单数 / mi mancano + 复数",
            "inText": "Mi manca la cucina cinese. / Mi mancano i ravioli fatti a mano.",
            "explain": "口语考试谈留学生活必用：想念人、家乡菜或某物，动词按「被想念的对象」定单复数。",
            "examples": [
              "Mi manca la mia famiglia. 我想念我的家人。",
              "Mi mancano i miei amici di Shanghai. 我想念上海的朋友们。"
            ]
          },
          {
            "pattern": "Posso avere… / Vorrei…（礼貌点单）",
            "inText": "Posso avere intanto una bottiglia d'acqua naturale?",
            "explain": "点单或要东西时避免直接用 Voglio（太生硬），改用 Vorrei 或 Posso avere。",
            "examples": [
              "Vorrei un cappuccino senza zucchero. 我想要一杯无糖卡布奇诺。",
              "Posso avere il conto, per favore? 请问可以结账吗？"
            ]
          }
        ],
        "q": [
          [
            "Che cosa preferisce il secondo studente al posto del pesto?",
            "第二位学生比起青酱更喜欢什么？",
            [
              "La pizza margherita.",
              "Il risotto allo zafferano.",
              "La carne alla griglia."
            ],
            1,
            "文中说：preferisco il risotto allo zafferano。"
          ],
          [
            "Quali piatti di casa gli mancano di più?",
            "他最想念家乡的哪些食物？",
            [
              "Il riso fritto e il tè verde.",
              "I ravioli fatti a mano e le zuppe calde di sua madre.",
              "I panini e la frutta."
            ],
            1,
            "文中说：Mi mancano i ravioli fatti a mano e le zuppe calde di mia madre。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 7,
    "theme": "购物、商店、物主形容词、部分冠词与地点代词 ci",
    "textbookRef": "《AZIONE!》Unità 6 · Al supermercato (Esselunga)",
    "key": [
      [
        "Vorrei del pane fresco e della frutta, per favore.",
        "我想要一些新鲜面包和一些水果，谢谢。"
      ],
      [
        "Quanto costa al chilo? — Costa tre euro.",
        "这个多少钱一公斤？——三欧元。"
      ],
      [
        "Vado spesso all'Esselunga: ci compro tutto!",
        "我经常去 Esselunga 超市：我在那里买所有东西！"
      ],
      [
        "Ecco il resto. — Grazie mille!",
        "这是找您的零钱。——非常感谢！"
      ],
      [
        "Oggi pago io, non ti preoccupare!",
        "今天我请客，别客气！"
      ],
      [
        "Il mio negozio preferito è il panificio sotto casa.",
        "我最喜欢的店是楼下的面包房。"
      ],
      [
        "Questo palazzo è antico ma molto luminoso.",
        "这栋楼很古老但非常明亮。"
      ],
      [
        "In pasticceria prendiamo dei biscotti e una torta.",
        "我们在甜品店买些饼干和一个蛋糕。"
      ]
    ],
    "texts": [
      {
        "id": "u7-supermercato",
        "title": "La spesa all'Esselunga",
        "zh": "去 Esselunga 超市大采购",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u7-supermercato.m4a",
        "s": [
          [
            "Il sabato mattina vado di solito all'ipermercato Esselunga con la mia amica.",
            "周六早上我通常和朋友一起去 Esselunga 大超市。"
          ],
          [
            "Ci andiamo presto perché alle nove il negozio è ancora tranquillo.",
            "我们早早就去那里，因为九点的时候店里还很安静。"
          ],
          [
            "Al reparto frutta e verdura compriamo delle mele, dei pomodori e dell'insalata.",
            "在蔬果区我们买了一些苹果、一些番茄和一些生菜。"
          ],
          [
            "Poi passiamo dal banco della carne: «Buongiorno, vorrei della carne magra.»",
            "接着我们走到肉类柜台：“您好，我想要一些瘦肉。”"
          ],
          [
            "Il commesso sorride: «Ecco a lei, signora! Desidera anche del pane o della pasta fresca?»",
            "店员笑着说：“给您，女士！您还要一些面包或者新鲜意面吗？”"
          ],
          [
            "«Sì, grazie! Prendo anche dei biscotti al cioccolato e dell'acqua naturale.»",
            "“要的，谢谢！我再拿些巧克力饼干和一些无气矿泉水。”"
          ],
          [
            "Alla cassa la mia amica dice: «Oggi è il tuo compleanno, quindi pago io!»",
            "在收银台，我朋友说：“今天是你的生日，所以我买单！”"
          ],
          [
            "«Ma no, è troppo caro!» — «Insomma, non discutere! Ecco il resto, andiamo!»",
            "“别呀，太贵了！”——“好啦别争了！零钱找好了，我们走吧！”"
          ]
        ],
        "notes": [
          {
            "word": "ci andiamo",
            "pos": "地点代词 ci",
            "zh": "我们去那里（ci 代替前文的 all'Esselunga）",
            "form": "ci 放在变位动词前面，代替“在那里 / 去那里”，避免重复地点名词",
            "usage": "Conosci Milano? — Sì, ci vado spesso!（你知道米兰吗？——知道，我常去那儿！）"
          },
          {
            "word": "del / della / dell' / dei / delle",
            "pos": "部分冠词",
            "zh": "一些……（di + 定冠词）",
            "form": "不可数单数：del pane, della carne, dell'acqua；可数复数：dei biscotti, delle mele",
            "usage": "Compro del pane, della frutta e dei libri.（我买些面包、水果和几本书。）"
          },
          {
            "word": "pago io",
            "pos": "地道口语",
            "zh": "我来付钱 / 我请客",
            "form": "把主语 io 放到动词后，用来强调“由我来付，不用你付”",
            "usage": "Il caffè oggi lo pago io!（今天的咖啡我请客！）"
          },
          {
            "word": "resto",
            "pos": "阳性名词",
            "zh": "找回的零钱；剩余部分",
            "form": "注意别与动词 restare（停留）混淆：Ecco il resto!（这是找零！）",
            "usage": "Può tenere il resto.（零钱不用找了。）"
          },
          {
            "word": "caro",
            "pos": "形容词",
            "zh": "贵的；亲爱的",
            "form": "修饰物常指“昂贵的”（caro/a/i/e）；放人名前指“亲爱的”（Caro amico）",
            "usage": "Questo vestito è troppo caro.（这件衣服太贵了。）"
          },
          {
            "word": "insomma",
            "pos": "语篇连接词",
            "zh": "总之、好啦、算了",
            "form": "意大利人极高频口头禅，用于总结或催促",
            "usage": "Insomma, decidiamo subito!（总之，咱们马上定吧！）"
          }
        ],
        "patterns": [
          {
            "pattern": "部分冠词（del / della / dell' / dei / delle）表达“买/吃一些”",
            "inText": "compriamo delle mele, dei pomodori ... vorrei della carne ... del pane ... dei biscotti ... dell'acqua",
            "explain": "意大利语买东西、吃东西时非常习惯加“部分冠词”表示“不确定的量（一些/若干）”，形式与缩合介词 di + 定冠词完全一致。",
            "examples": [
              "Prendo dello zucchero e del caffè. — 我买些糖和咖啡。",
              "Hai dei soldi? — 你带了些钱吗？"
            ]
          },
          {
            "pattern": "地点代词 ci + 动词（代替前面提过的地点）",
            "inText": "vado di solito all'ipermercato Esselunga ... Ci andiamo presto",
            "explain": "只要前文刚提到一个地点，下一句就用 ci 放动词前代替它，句子立刻变地道。",
            "examples": [
              "Abiti a Roma? — Sì, ci abito da tre anni. — 你住罗马吗？——对，我在那儿住了三年了。"
            ]
          }
        ],
        "q": [
          [
            "Che cosa sostituisce «ci» nella frase «Ci andiamo presto»?",
            "句中 Ci andiamo presto 里的 ci 指代什么？",
            [
              "La mia amica",
              "All'ipermercato Esselunga",
              "Il sabato mattina"
            ],
            1,
            "ci 是地点代词，指代前一句的 all'ipermercato Esselunga。"
          ],
          [
            "Quale articolo partitivo si usa davanti a «acqua»?",
            "acqua 前面表达“一些水”要用哪个部分冠词？",
            [
              "del acqua",
              "dell'acqua",
              "dei acqua"
            ],
            1,
            "acqua 是元音开头的阴性单数名词，di + l' = dell'acqua。"
          ]
        ],
        "g": [
          [
            "ci andiamo",
            "我们去那里（ci 代替前文的 all'Esselunga）（地点代词 ci）"
          ],
          [
            "del / della / dell' / dei / delle",
            "一些……（di + 定冠词）（部分冠词）"
          ],
          [
            "pago io",
            "我来付钱 / 我请客（地道口语）"
          ],
          [
            "resto",
            "找回的零钱；剩余部分（阳性名词）"
          ],
          [
            "caro",
            "贵的；亲爱的（形容词）"
          ],
          [
            "insomma",
            "总之、好啦、算了（语篇连接词）"
          ]
        ]
      },
      {
        "id": "u7-negozi",
        "title": "Un giro nei negozi del mio quartiere",
        "zh": "逛一逛我家附近的各种小店",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u7-negozi.m4a",
        "s": [
          [
            "Nel mio quartiere ci sono tanti piccoli negozi: ecco i miei preferiti.",
            "在我住的街区有很多小店：这几家是我的最爱。"
          ],
          [
            "Sotto il nostro palazzo antico c'è il panificio dove compro ogni mattina il pane caldo.",
            "在我们古老的公寓楼下有面包房，我每天早上都在那里买热面包。"
          ],
          [
            "Accanto c'è la pasticceria: i loro biscotti e la loro torta alla crema sono famosi.",
            "旁边是甜品店：他们家的饼干和奶油蛋糕很有名。"
          ],
          [
            "La mia coinquilina va spesso dal fruttivendolo e in pescheria per la cena.",
            "我室友经常去蔬果店和海鲜店买晚饭食材。"
          ],
          [
            "Per l'università invece passo in cartoleria: compro un astuccio, una gomma e due pennarelli.",
            "至于大学用品，我会去文具店：买一个笔袋、一块橡皮和两支彩笔。"
          ],
          [
            "Poi entro in libreria per prendere un libro in italiano e un'amica compra il suo.",
            "然后我进书店买一本意大利语书，朋友也买了她那本。"
          ],
          [
            "In via Verdi c'è anche una piccola enoteca e una gelateria sempre piena di gente.",
            "威尔第街上还有一家小酒庄和一家总是挤满人的冰淇淋店。"
          ],
          [
            "Il quartiere è un po' rumoroso di giorno, ma la sera diventa silenzioso e comodo!",
            "这个街区白天有点吵，不过到了晚上就变得安静又舒服！"
          ]
        ],
        "notes": [
          {
            "word": "panificio / pasticceria / pescheria / macelleria / cartoleria / libreria / enoteca",
            "pos": "商店名词群",
            "zh": "面包房 / 甜品店 / 鱼店 / 肉店 / 文具店 / 书店 / 葡萄酒专卖店",
            "form": "注意 -eria 结尾多为阴性商店名；去这些店通常用 in（in libreria, in pasticceria）或 al/alla",
            "usage": "fruttivendolo（水果蔬菜摊主/店，用 dal fruttivendolo）"
          },
          {
            "word": "il mio / la mia / i miei / le mie",
            "pos": "物主形容词",
            "zh": "我的（按被拥有物变性数）",
            "form": "意大利语物主形容词前一般必须加定冠词：il mio libro, i miei amici, la loro torta（loro 本身不变词尾）",
            "usage": "il nostro palazzo（我们的楼）/ i loro biscotti（他们的饼干）"
          },
          {
            "word": "gente",
            "pos": "阴性单数集合名词",
            "zh": "人们（语法上永远是阴性单数！）",
            "form": "la gente è（不是 *sono！），例如 molta gente, piena di gente",
            "usage": "C'è tanta gente in gelateria.（冰淇淋店里有很多人。）"
          },
          {
            "word": "palazzo",
            "pos": "阳性名词",
            "zh": "公寓楼、大厦、宫殿",
            "form": "在意大利语里不仅指皇宫，日常也常指一栋居民楼",
            "usage": "Un palazzo antico ma luminoso.（一栋古老但明亮的楼。）"
          },
          {
            "word": "silenzioso / rumoroso",
            "pos": "反义形容词",
            "zh": "安静的 / 吵闹的",
            "form": "同组环境形容词：buio（暗）/ luminoso（亮），comodo（方便舒适）/ scomodo（不方便）",
            "usage": "Una casa silenziosa e luminosa.（安静明亮的房子。）"
          },
          {
            "word": "astuccio / gomma / pennarello",
            "pos": "文具名词",
            "zh": "笔袋 / 橡皮 / 马克笔",
            "form": "同组：righello（尺子）, forbici（剪刀，复数）, temperino（卷笔刀）",
            "usage": "In cartoleria compro una gomma e un righello."
          }
        ],
        "patterns": [
          {
            "pattern": "定冠词 + 物主形容词 + 名词（loro 例外不变形）",
            "inText": "Nel mio quartiere ... i miei preferiti ... il nostro palazzo ... i loro biscotti e la loro torta",
            "explain": "物主形容词必须跟着“后面那个名词”变性数，且通常带定冠词；只有 loro 永远不变词尾（il loro, la loro, i loro, le loro）。",
            "examples": [
              "La tua borsa è bellissima. — 你的包真好看。",
              "I vostri amici sono molto simpatici. — 你们的朋友都很招人喜欢。"
            ]
          }
        ],
        "q": [
          [
            "Dove si comprano un astuccio, una gomma e dei pennarelli?",
            "笔袋、橡皮和彩笔在哪里买？",
            [
              "In libreria",
              "In cartoleria",
              "In pasticceria"
            ],
            1,
            "cartoleria 是文具店，libreria 是书店。"
          ],
          [
            "Quale frase usa correttamente il possessivo «loro»?",
            "哪一句正确使用了 loro？",
            [
              "I lori biscotti",
              "I loro biscotti",
              "Loro biscotti"
            ],
            1,
            "loro 永远不变词尾，而且前面要加定冠词：i loro biscotti。"
          ]
        ],
        "g": [
          [
            "panificio / pasticceria / pescheria / macelleria / cartoleria / libreria / enoteca",
            "面包房 / 甜品店 / 鱼店 / 肉店 / 文具店 / 书店 / 葡萄酒专卖店（商店名词群）"
          ],
          [
            "il mio / la mia / i miei / le mie",
            "我的（按被拥有物变性数）（物主形容词）"
          ],
          [
            "gente",
            "人们（语法上永远是阴性单数！）（阴性单数集合名词）"
          ],
          [
            "palazzo",
            "公寓楼、大厦、宫殿（阳性名词）"
          ],
          [
            "silenzioso / rumoroso",
            "安静的 / 吵闹的（反义形容词）"
          ],
          [
            "astuccio / gomma / pennarello",
            "笔袋 / 橡皮 / 马克笔（文具名词）"
          ]
        ]
      },
      {
        "id": "u7-mercato",
        "title": "Al mercato rionale con i coinquilini",
        "zh": "和室友逛社区露天市场",
        "kind": "口语情景",
        "level": "A1",
        "audio": "audio/r/u7-mercato.m4a",
        "s": [
          [
            "Il sabato mattina andiamo sempre al mercato del nostro quartiere.",
            "周六早上我们总是去我们街区的露天市场。"
          ],
          [
            "Ci andiamo presto, perché verso le nove la frutta e la verdura sono freschissime.",
            "我们去得很早，因为九点左右水果和蔬菜最新鲜。"
          ],
          [
            "Prima ci fermiamo al banco del fruttivendolo per comprare delle mele e delle arance.",
            "我们先在水果摊停下，买一些苹果和橙子。"
          ],
          [
            "Prendiamo anche mezzo chilo di pomodori maturi e un po' di basilico profumato.",
            "我们还买半公斤熟番茄和一点清香的罗勒。"
          ],
          [
            "Poi passiamo dal panettiere: il loro pane integrale è caldo e croccante.",
            "然后我们去面包摊：他们家的全麦面包热乎又酥脆。"
          ],
          [
            "Io compro dello yogurt, della marmellata di fragole e del formaggio per la nostra colazione.",
            "我买了一些酸奶、草莓果酱和奶酪，留着做我们的早餐。"
          ],
          [
            "Il mio coinquilino invece preferisce comprare del pesce fresco per cucinare la sera.",
            "而我的室友更喜欢买新鲜的鱼，晚上做菜用。"
          ],
          [
            "Alla fine finiamo la spesa in meno di un'ora e spendiamo molto meno che al supermercato.",
            "最后我们不到一小时就买完菜，花得比在超市少得多。"
          ],
          [
            "Quando torniamo a casa, puliamo le verdure e prepariamo un grande pranzo insieme.",
            "回到家后，我们洗好蔬菜，一起做一顿丰盛的午饭。"
          ]
        ],
        "notes": [
          {
            "word": "ci andiamo",
            "pos": "地点代词 ci",
            "zh": "我们去那里",
            "form": "ci 代替前文提过的地点（al mercato）",
            "usage": "Vai spesso al mercato? Sì, ci vado ogni sabato."
          },
          {
            "word": "delle mele / dello yogurt / del formaggio",
            "pos": "部分冠词",
            "zh": "一些苹果 / 一些酸奶 / 一些奶酪",
            "form": "di + 定冠词，表不定量「一些」",
            "usage": "compro del pane, della frutta, degli spinaci"
          },
          {
            "word": "mezzo chilo di",
            "pos": "数量表达",
            "zh": "半公斤……",
            "form": "mezzo/a + 单位 + di + 无冠词名词",
            "usage": "due etti di prosciutto 200克火腿；un litro di latte 一升牛奶"
          },
          {
            "word": "freschissime",
            "pos": "绝对最高级",
            "zh": "极其新鲜的",
            "form": "fresco → freschissimo（注意加 h 保硬音，随阴复变 -e）",
            "usage": "verdure freschissime 超级新鲜的蔬菜"
          },
          {
            "word": "il loro pane",
            "pos": "物主形容词",
            "zh": "他们的面包",
            "form": "loro 永远不变形，且前面必须带定冠词",
            "usage": "la loro casa, i loro amici"
          },
          {
            "word": "puliamo",
            "pos": "动词(-isc-)",
            "zh": "我们打扫/清洗",
            "form": "pulire 是 -isc- 动词，但 noi/voi 不加 -isc-（io pulisco, noi puliamo）",
            "usage": "pulire le verdure 洗菜；pulire la casa 打扫屋子"
          }
        ],
        "patterns": [
          {
            "pattern": "部分冠词 del / dello / della / dell' / dei / degli / delle",
            "inText": "Compro dello yogurt, della marmellata di fragole e del formaggio.",
            "explain": "表示不可数名词的「一点/一些」或复数名词的「几个/一些」，变形规则与缩合介词 di+定冠词完全一样。",
            "examples": [
              "Prendo del caffè e dei biscotti. 我拿点咖啡和几块饼干。",
              "Compriamo dell'olio d'oliva. 我们买点橄榄油。"
            ]
          },
          {
            "pattern": "ci 代地点（代替 a / in / da + 地点）",
            "inText": "Andiamo sempre al mercato. Ci andiamo presto.",
            "explain": "避免重复说 al mercato，把地点换成 ci 放在变位动词前面，是意大利语地道连贯的关键。",
            "examples": [
              "Conosci Roma? Sì, ci vado spesso. 你了解罗马吗？是的，我常去那里。",
              "Quando vai in biblioteca? Ci vado domani. 你什么时候去图书馆？我明天去。"
            ]
          },
          {
            "pattern": "物主形容词 + 定冠词（il nostro / la nostra / il loro）",
            "inText": "Al mercato del nostro quartiere; per la nostra colazione.",
            "explain": "意大利语物主形容词前面几乎总要加定冠词（仅单数近亲称谓例外，如 mio fratello）。",
            "examples": [
              "La mia stanza è luminosa. 我的房间很亮堂。",
              "I nostri professori sono gentili. 我们的教授们很友善。"
            ]
          }
        ],
        "q": [
          [
            "Perché vanno al mercato presto il sabato mattina?",
            "为什么他们周六一早就去市场？",
            [
              "Perché il mercato chiude alle nove.",
              "Perché verso le nove la frutta e la verdura sono freschissime.",
              "Perché vogliono incontrare il professore."
            ],
            1,
            "文中说：Ci andiamo presto, perché verso le nove la frutta e la verdura sono freschissime。"
          ],
          [
            "Qual è un vantaggio del mercato rispetto al supermercato?",
            "和超市相比，市场有什么优点？",
            [
              "È aperto tutta la notte.",
              "Spendono molto meno che al supermercato.",
              "Non devono camminare."
            ],
            1,
            "文中说：spendiamo molto meno che al supermercato。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 8,
    "theme": "情态动词（volere/potere/dovere）、sapere 与 c'è/ci sono",
    "textbookRef": "《AZIONE!》Unità 3 · Lele ed Elisa in stazione",
    "key": [
      [
        "Scusi, mi può aiutare per piacere?",
        "打扰一下，您能帮我一下吗？"
      ],
      [
        "Devo sapere l'orario del treno per Milano.",
        "我必须查一下去米兰的火车时刻表。"
      ],
      [
        "C'è un treno alle sedici e sedici.",
        "下午四点十六分有一班火车。"
      ],
      [
        "Ci sono molti negozi dentro la stazione.",
        "车站里面有很多商店。"
      ],
      [
        "Voglio imparare bene l'italiano.",
        "我想把意大利语学好。"
      ],
      [
        "Sai cucinare la pasta? — Sì, so cucinare abbastanza bene.",
        "你会做意面吗？——会，我做得还不错。"
      ],
      [
        "Non posso uscire stasera, devo studiare.",
        "我今晚不能出门，我必须学习。"
      ],
      [
        "Che cosa vuoi bere? — Possiamo prendere un caffè.",
        "你想喝什么？——我们可以喝杯咖啡。"
      ]
    ],
    "texts": [
      {
        "id": "u8-stazione",
        "title": "In stazione: mi può aiutare?",
        "zh": "在火车站：您能帮我一下吗？",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u8-stazione.m4a",
        "s": [
          [
            "«Scusi! Mi dispiace tanto!» dice Elisa dopo un piccolo scontro in stazione.",
            "“对不起！真抱歉！”艾丽莎在车站不小心撞到人后说。"
          ],
          [
            "«Deve fare attenzione quando cammina!» risponde Lele, poi sorride.",
            "“走路的时候您可得小心点！”莱莱回答，随后笑了笑。"
          ],
          [
            "«Ha ragione, mi scusi ancora. Posso aiutarla in qualche modo?»",
            "“您说得对，再次抱歉。有什么我能帮您的吗？”"
          ],
          [
            "«Sì, grazie! Devo sapere l'orario del treno per Milano. C'è un tabellone qui?»",
            "“有的，谢谢！我得知道去米兰的火车时刻表。这里有时刻牌吗？”"
          ],
          [
            "«Sì, c'è un orario proprio qui di fronte! C'è un treno alle sedici e sedici.»",
            "“有，正对面就有一块时刻牌！四点十六分有一班车。”"
          ],
          [
            "«Perfetto, e ci sono altri treni dopo?» — «Sì, c'è un altro treno alle diciassette.»",
            "“太好了，那之后还有别的车吗？”——“有，五点还有一班。”"
          ],
          [
            "«Benissimo! Adesso devo cercare un bancomat perché voglio prelevare.»",
            "“太棒了！现在我得找一台取款机，因为我想取点钱。”"
          ],
          [
            "«Allora usciamo insieme: so dov'è il bancomat e posso accompagnarla!»",
            "“那我们一起出去吧：我知道取款机在哪儿，我可以陪您去！”"
          ],
          [
            "«Lei è davvero gentile! Possiamo darci del tu?» — «Certo, io sono Elisa!»",
            "“您真热心！咱们可以互相用‘你’称呼吗？”——“当然，我叫艾丽莎！”"
          ]
        ],
        "notes": [
          {
            "word": "devo / deve",
            "pos": "情态动词 dovere",
            "zh": "必须、应该",
            "form": "devo / devi / deve / dobbiamo / dovete / devono + 动词原形",
            "usage": "Devo sapere l'orario.（我必须知道时刻表。）"
          },
          {
            "word": "posso / può / possiamo",
            "pos": "情态动词 potere",
            "zh": "能够、可以",
            "form": "posso / puoi / può / possiamo / potete / possono + 动词原形",
            "usage": "Mi può aiutare?（您能帮帮我吗？）"
          },
          {
            "word": "voglio",
            "pos": "情态动词 volere",
            "zh": "想要、愿意",
            "form": "voglio / vuoi / vuole / vogliamo / volete / vogliono + 动词原形",
            "usage": "Voglio prelevare al bancomat.（我想在取款机取钱。）"
          },
          {
            "word": "so",
            "pos": "不规则动词 sapere",
            "zh": "知道（某事实）；会做（某技能）",
            "form": "so / sai / sa / sappiamo / sapete / sanno",
            "usage": "So dov'è il bancomat.（我知道取款机在哪。）/ Sai nuotare?（你会游泳吗？）"
          },
          {
            "word": "c'è / ci sono",
            "pos": "存在句",
            "zh": "（某地）有……",
            "form": "后接单数用 c'è，后接复数用 ci sono；否定：non c'è / non ci sono",
            "usage": "C'è un treno alle 17. / Ci sono molti treni oggi."
          },
          {
            "word": "darci del tu",
            "pos": "文化习惯表达",
            "zh": "互相用你（tu）称呼、拉近距离",
            "form": "dare del Lei（用尊称您）vs dare del tu（用平辈称呼你）",
            "usage": "Possiamo darci del tu?（我们可以互相称“你”吗？）"
          }
        ],
        "patterns": [
          {
            "pattern": "情态动词（volere / potere / dovere）+ 动词原形",
            "inText": "Devo sapere l'orario / Posso aiutarla / voglio prelevare / posso accompagnarla",
            "explain": "三个情态动词后面直接接动词原形，中间绝对不加任何介词！",
            "examples": [
              "Oggi devo studiare, non posso uscire. — 我今天必须学习，不能出门。",
              "Vuoi bere un tè? — 你想喝茶吗？"
            ]
          },
          {
            "pattern": "C'è + 单数名词 vs Ci sono + 复数名词",
            "inText": "C'è un tabellone qui? ... ci sono altri treni dopo?",
            "explain": "表达“某处存在某人/某物”用 c'è / ci sono；注意不要和 avere（某人拥有）混用！",
            "examples": [
              "In centro c'è un bel museo. — 市中心有一座漂亮的博物馆。",
              "In aula ci sono dieci studenti. — 教室里有十名学生。"
            ]
          }
        ],
        "q": [
          [
            "Quale verbo modale significa «必须»?",
            "哪个情态动词的意思是“必须”？",
            [
              "potere",
              "volere",
              "dovere"
            ],
            2,
            "dovere = 必须，potere = 能够/可以，volere = 想要。"
          ],
          [
            "Che cosa significa «Possiamo darci del tu?»",
            "Possiamo darci del tu? 是什么意思？",
            [
              "我们可以一起坐车吗？",
              "我们可以互相用“你”称呼吗？",
              "我们可以喝杯咖啡吗？"
            ],
            1,
            "从礼貌的 Lei 切换到亲切的 tu 称呼时，意大利人常问这句话。"
          ]
        ],
        "g": [
          [
            "devo / deve",
            "必须、应该（情态动词 dovere）"
          ],
          [
            "posso / può / possiamo",
            "能够、可以（情态动词 potere）"
          ],
          [
            "voglio",
            "想要、愿意（情态动词 volere）"
          ],
          [
            "so",
            "知道（某事实）；会做（某技能）（不规则动词 sapere）"
          ],
          [
            "c'è / ci sono",
            "（某地）有……（存在句）"
          ],
          [
            "darci del tu",
            "互相用你（tu）称呼、拉近距离（文化习惯表达）"
          ]
        ]
      },
      {
        "id": "u8-weekend",
        "title": "Cosa possiamo fare questo weekend?",
        "zh": "这个周末我们能做什么？",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u8-weekend.m4a",
        "s": [
          [
            "«Ragazzi, che cosa vogliamo fare sabato?» chiede Marco ai suoi amici.",
            "“伙计们，周六我们想干点什么？”马可问朋友们。"
          ],
          [
            "«Io devo finire un compito la mattina, ma nel pomeriggio posso uscire!» dice Sara.",
            "“我早上必须写完一份作业，不过下午我可以出门！”萨拉说。"
          ],
          [
            "«Anch'io voglio venire! Ma chi sa preparare una buona torta per il picnic?»",
            "“我也想来！不过谁会做个好吃的野餐蛋糕呀？”"
          ],
          [
            "«Io so cucinare bene, quindi posso dare una mano a tutti!» risponde Lin.",
            "“我很会做饭，所以我可以帮大家搭把手！”林回答。"
          ],
          [
            "«Fantastico! Al parco ci sono grandi alberi e c'è anche un bel lago.»",
            "“太棒了！公园里有大树，还有一个漂亮的湖。”"
          ],
          [
            "«Che cosa dobbiamo portare da bere? C'è un bar vicino al parco?»",
            "“我们得带点什么喝的？公园附近有咖啡馆吗？”"
          ],
          [
            "«Sì, c'è un bar, ma possiamo comprare dell'acqua e del succo al supermercato.»",
            "“有咖啡馆，但我们可以在超市买点水和果汁。”"
          ],
          [
            "«Allora è deciso: sabato pomeriggio ci vediamo davanti al parco!»",
            "“那就这么定了：周六下午我们在公园门口见！”"
          ]
        ],
        "notes": [
          {
            "word": "sa / so（sapere vs potere）",
            "pos": "易混动词辨析",
            "zh": "会做某技能用 sapere，有条件/允许做用 potere",
            "form": "So nuotare（我会游泳，技能）vs Oggi non posso nuotare（今天不能游，客观条件）",
            "usage": "Chi sa preparare una torta?（谁会做蛋糕？）"
          },
          {
            "word": "dare una mano",
            "pos": "高频习语",
            "zh": "帮一把、搭把手",
            "form": "dare 变位：do / dai / dà / diamo / date / danno",
            "usage": "Posso dare una mano!（我可以帮一把！）"
          },
          {
            "word": "venire",
            "pos": "不规则动词",
            "zh": "来（去对方所在或一起去某地）",
            "form": "意大利语说“我也一起去”常说 Anch'io voglio venire!（用 venire 不用 andare）",
            "usage": "Vieni con noi al parco?（你跟我们一起去公园吗？）"
          },
          {
            "word": "dobbiamo",
            "pos": "情态动词变位",
            "zh": "我们必须（dovere 的 noi 变位）",
            "form": "注意双写 b：dobbiamo",
            "usage": "Che cosa dobbiamo portare?（我们得带些什么？）"
          },
          {
            "word": "da bere / da mangiare",
            "pos": "介词短语",
            "zh": "喝的东西 / 吃的东西",
            "form": "qualcosa da bere（喝的东西）；portare da mangiare（带吃的）",
            "usage": "Portiamo qualcosa da bere!（我们带点喝的吧！）"
          }
        ],
        "patterns": [
          {
            "pattern": "sapere + 原形（会某种技能） vs potere + 原形（可以/有空做）",
            "inText": "chi sa preparare una buona torta ... nel pomeriggio posso uscire",
            "explain": "中文都翻译成“能/会”，但意大利语分得很清：学来的本领用 sapere，时间或客观允许用 potere。",
            "examples": [
              "Sai suonare la chitarra? — 你会弹吉他吗？（技能）",
              "Puoi venire domani? — 你明天能来吗？（时间允许）"
            ]
          }
        ],
        "q": [
          [
            "Perché Sara non può uscire sabato mattina?",
            "萨拉为什么周六早上不能出门？",
            [
              "Perché deve lavorare",
              "Perché deve finire un compito",
              "Perché non sa dove è il parco"
            ],
            1,
            "萨拉说 Io devo finire un compito la mattina."
          ],
          [
            "Quale frase esprime un'abilità imparata?",
            "哪一句表达“学来的本领/技能”？",
            [
              "Posso uscire stasera",
              "So cucinare bene",
              "Devo studiare"
            ],
            1,
            "表示技能要用 sapere + 动词原形：So cucinare bene."
          ]
        ],
        "g": [
          [
            "sa / so（sapere vs potere）",
            "会做某技能用 sapere，有条件/允许做用 potere（易混动词辨析）"
          ],
          [
            "dare una mano",
            "帮一把、搭把手（高频习语）"
          ],
          [
            "venire",
            "来（去对方所在或一起去某地）（不规则动词）"
          ],
          [
            "dobbiamo",
            "我们必须（dovere 的 noi 变位）（情态动词变位）"
          ],
          [
            "da bere / da mangiare",
            "喝的东西 / 吃的东西（介词短语）"
          ]
        ]
      },
      {
        "id": "u8-biblioteca",
        "title": "In biblioteca: organizzare un lavoro di gruppo",
        "zh": "在图书馆：安排小组作业",
        "kind": "实战对话",
        "level": "A1",
        "audio": "audio/r/u8-biblioteca.m4a",
        "s": [
          [
            "Ragazzi, dobbiamo finire la presentazione di marketing entro venerdì!",
            "同学们，我们必须在周五前完成市场营销的展示！"
          ],
          [
            "Hai ragione. Qui al secondo piano ci sono delle sale studio libere?",
            "你说得对。二楼这边有空着的自习室吗？"
          ],
          [
            "Sì, in fondo al corridoio c'è una sala grande con una lavagna e sei sedie.",
            "有，走廊尽头有一间大自习室，里面有一块白板和六把椅子。"
          ],
          [
            "Benissimo! Prima però devo stampare le slide: sapete dov'è la stampante?",
            "太好了！不过我得先打印幻灯片：你们知道打印机在哪里吗？"
          ],
          [
            "Sì, c'è una stampante al piano terra, proprio accanto all'ingresso.",
            "知道，一楼有一台打印机，就在入口旁边。"
          ],
          [
            "Perfetto. Scusa Marco, puoi venire con me? Non so usare bene questa macchina.",
            "太好了。马可不好意思，你能跟我一起去吗？我不太会用这台机器。"
          ],
          [
            "Certo, posso aiutarti subito! Anna, tu invece puoi preparare i grafici?",
            "当然，我可以马上帮你！安娜，那你能准备图表吗？"
          ],
          [
            "Volentieri, so usare Excel molto bene, quindi li preparo in mezz'ora.",
            "很乐意，我很会用 Excel，所以我半小时就能做好。"
          ],
          [
            "Grazie! Dopo vogliamo fare una pausa e prendere un caffè al bar?",
            "谢谢！之后我们想休息一下去咖啡馆喝杯咖啡吗？"
          ],
          [
            "Sì, ottima idea! Ma prima dobbiamo controllare tutti i dati con attenzione.",
            "好主意！不过我们得先仔细核对所有数据。"
          ]
        ],
        "notes": [
          {
            "word": "entro venerdì",
            "pos": "时间介词",
            "zh": "在周五之前（截止）",
            "form": "entro + 日期/时间点",
            "usage": "consegnare il lavoro entro lunedì 周一前交作业"
          },
          {
            "word": "piano terra / secondo piano",
            "pos": "楼层表达",
            "zh": "一楼（底层）/ 三楼（欧洲二层）",
            "form": "意大利一楼叫 piano terra，primo piano 是中国二楼",
            "usage": "la stampante è al piano terra 打印机在一楼"
          },
          {
            "word": "sapete / so usare",
            "pos": "动词 sapere",
            "zh": "知道 / 会（技能）",
            "form": "sapere + 疑问句表「知道」；sapere + 不定式表「会某技能」",
            "usage": "So usare Excel. 我会用 Excel。/ Sai dov'è? 你知道在哪吗？"
          },
          {
            "word": "posso aiutarti",
            "pos": "情态动词+代词",
            "zh": "我能帮你",
            "form": "代词 ti 可贴在原形后（aiutarti）或放情态动词前（ti posso aiutare）",
            "usage": "Puoi aiutarmi? = Mi puoi aiutare? 你能帮我吗？"
          },
          {
            "word": "volentieri",
            "pos": "副词",
            "zh": "很乐意；非常愿意",
            "form": "接受邀请或请求的高分礼貌回应",
            "usage": "Vuoi un caffè? Sì, volentieri! 想喝咖啡吗？好啊，很乐意！"
          },
          {
            "word": "c'è / ci sono",
            "pos": "存在句型",
            "zh": "有（单数 / 复数）",
            "form": "单数名词用 c'è，复数名词用 ci sono",
            "usage": "C'è una sala grande. / Ci sono delle sale libere."
          }
        ],
        "patterns": [
          {
            "pattern": "dovere / potere / volere + 动词原形",
            "inText": "Dobbiamo finire la presentazione. / Puoi venire con me? / Vogliamo fare una pausa?",
            "explain": "三大情态动词后直接接动词原形（不加介词！）。口语里几乎每句话都会用到。",
            "examples": [
              "Devo studiare per l'esame. 我必须为考试学习。",
              "Posso aprire la finestra? 我可以开窗吗？"
            ]
          },
          {
            "pattern": "sapere + 不定式（会某种技能） vs potere + 不定式（客观上可以）",
            "inText": "Non so usare bene questa macchina. / So usare Excel molto bene.",
            "explain": "考试高频区分：「会游泳/会做饭/会用软件」用 sapere，不用 potere；potere 表允许或客观条件允许。",
            "examples": [
              "Sai nuotare? 你会游泳吗？",
              "Oggi non posso uscire perché piove. 今天因为下雨我不能出门。"
            ]
          },
          {
            "pattern": "C'è + 单数 / Ci sono + 复数（表某地存在）",
            "inText": "Qui al secondo piano ci sono delle sale studio libere? Sì, c'è una sala grande.",
            "explain": "说「某处有某物」绝对不能用 ha，必须用 c'è / ci sono。",
            "examples": [
              "In biblioteca c'è molto silenzio. 图书馆里很安静。",
              "Sul tavolo ci sono due libri. 桌子上有两本书。"
            ]
          }
        ],
        "q": [
          [
            "Dove si trova la stampante?",
            "打印机在哪里？",
            [
              "Al secondo piano.",
              "Al piano terra, accanto all'ingresso.",
              "Fuori dalla biblioteca."
            ],
            1,
            "文中说：c'è una stampante al piano terra, proprio accanto all'ingresso。"
          ],
          [
            "Che cosa fa Anna per il lavoro di gruppo?",
            "安娜为小组作业做什么？",
            [
              "Stampa le slide.",
              "Prepara i grafici con Excel.",
              "Compra il caffè."
            ],
            1,
            "安娜说：so usare Excel molto bene, quindi li preparo in mezz'ora。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 9,
    "theme": "问路、方位词与交通出行",
    "textbookRef": "《AZIONE!》Unità 0 & 3 · Chiedere indicazioni e viaggiare",
    "key": [
      [
        "Scusi, mi può dire come arrivare alla stazione?",
        "请问，您能告诉我怎么去火车站吗？"
      ],
      [
        "Vada sempre dritto fino al semaforo, poi giri a sinistra.",
        "一直往前走到红绿灯，然后向左转。"
      ],
      [
        "La fermata dell'autobus è dietro l'angolo.",
        "公交车站在拐角后面。"
      ],
      [
        "Scendo alla prossima fermata, permesso!",
        "我下一站下车，借过一下！"
      ],
      [
        "Da quale binario parte il treno per Venezia?",
        "去威尼斯的火车在几号站台发车？"
      ],
      [
        "La farmacia è di fronte alla banca, accanto al bar.",
        "药店在银行正对面，咖啡馆旁边。"
      ],
      [
        "Se non sbaglio, è la seconda traversa a destra.",
        "如果我没记错的话，是右边第二条横街。"
      ],
      [
        "Grazie dell'aiuto! — Figurati / Di niente! Buon viaggio!",
        "谢谢帮忙！——不客气！旅途愉快！"
      ]
    ],
    "texts": [
      {
        "id": "u9-strada",
        "title": "Scusi, mi può dire come arrivare in centro?",
        "zh": "请问，怎么去市中心？",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u9-strada.m4a",
        "s": [
          [
            "«Scusi signore, credo di essermi perso! Mi può dire come arrivare al Duomo?»",
            "“打扰一下先生，我想我迷路了！您能告诉我怎么去大教堂吗？”"
          ],
          [
            "«Nessun problema! Adesso ci troviamo davanti alla stazione.»",
            "“没问题！我们现在就在火车站前面。”"
          ],
          [
            "«Deve andare sempre dritto fino al grande incrocio con il semaforo.»",
            "“您要一直往前走，直到有红绿灯的大十字路口。”"
          ],
          [
            "«Poi attraversi la strada e prenda la seconda traversa a sinistra.»",
            "“然后穿过马路，拐进左边第二条横街。”"
          ],
          [
            "«A quel punto vede un parco sulla destra e una libreria proprio dietro l'angolo.»",
            "“到那儿您会看到右边有个公园，拐角后面就有一家书店。”"
          ],
          [
            "«Se preferisce, può prendere la metropolitana in direzione di Duomo: sono solo tre fermate!»",
            "“如果您愿意，也可以坐开往 Duomo 方向的地铁：只有三站！”"
          ],
          [
            "«Ah, perfetto! Quindi scendo alla terza fermata, se non sbaglio?»",
            "“啊，太好了！那如果我没弄错的话，我在第三站下车？”"
          ],
          [
            "«Esatto! La fermata della metro è qui accanto, proprio di fronte alla farmacia.»",
            "“没错！地铁站就在这旁边，正对着药店。”"
          ],
          [
            "«Ho capito tutto, grazie mille dell'aiuto!» — «Figurati, buona passeggiata!»",
            "“我都明白了，非常感谢您的帮忙！”——“别客气，散步愉快！”"
          ]
        ],
        "notes": [
          {
            "word": "mi può dire come arrivare a…",
            "pos": "问路万能句",
            "zh": "您能告诉我怎么去……吗？",
            "form": "礼貌尊称用 mi può dire；平辈用 mi puoi dire",
            "usage": "Mi può dire come arrivare all'aeroporto?（请问去机场怎么走？）"
          },
          {
            "word": "fino a",
            "pos": "介词短语",
            "zh": "一直到……为止",
            "form": "后面遇到定冠词要缩合：fino al semaforo, fino alla piazza",
            "usage": "Vai dritto fino all'incrocio.（直走到十字路口。）"
          },
          {
            "word": "incrocio / semaforo / traversa",
            "pos": "道路词汇",
            "zh": "十字路口 / 红绿灯 / 横街岔路",
            "form": "la prima traversa a destra（右边第一条横街）",
            "usage": "Gira a sinistra al semaforo.（在红绿灯向左转。）"
          },
          {
            "word": "dietro l'angolo / di fronte a / accanto a / davanti a",
            "pos": "方位短语群",
            "zh": "拐角后面 / 正对面 / 旁边 / 前面",
            "form": "注意哪些要接 a（di fronte a, accanto a, davanti a, vicino a），哪些不接（dietro, sopra, sotto, dentro）",
            "usage": "Il bar è di fronte alla banca e accanto alla posta."
          },
          {
            "word": "scendere",
            "pos": "动词",
            "zh": "下车、下来",
            "form": "scendo / scendi / scende；反义词 salire（上车、上去）",
            "usage": "Scendo alla prossima fermata.（我下一站下车。）"
          },
          {
            "word": "figurati / di niente",
            "pos": "礼貌回应",
            "zh": "别客气、小事一桩",
            "form": "比 prego 更口语亲切（对平辈用 figurati，尊称用 si figuri）",
            "usage": "Grazie dell'aiuto! — Figurati!"
          }
        ],
        "patterns": [
          {
            "pattern": "Sempre dritto fino a… + poi girare a destra/sinistra",
            "inText": "andare sempre dritto fino al grande incrocio ... la seconda traversa a sinistra.",
            "explain": "指路核心四步：直走（sempre dritto）→ 到某处（fino a）→ 过马路（attraversare）→ 左/右转（girare a sinistra/destra）。",
            "examples": [
              "Vai dritto fino alla chiesa, poi gira a destra. — 直走到教堂，然后向右转。"
            ]
          },
          {
            "pattern": "in direzione di + 终点站 / se non sbaglio",
            "inText": "prendere la metropolitana in direzione di Duomo ... se non sbaglio?",
            "explain": "坐地铁/公交必问“往哪个方向”（in direzione di）；确认自己没听错用 se non sbaglio（如果我没记错）。",
            "examples": [
              "L'autobus va in direzione del centro, se non sbaglio. — 如果我没记错，这路公交是开往市中心的。"
            ]
          }
        ],
        "q": [
          [
            "Quante fermate di metro ci sono fino al Duomo?",
            "坐地铁到大教堂有几站？",
            [
              "Due fermate",
              "Tre fermate",
              "Cinque fermate"
            ],
            1,
            "文中说 sono solo tre fermate!"
          ],
          [
            "Quale espressione NON richiede la preposizione «a»?",
            "下面哪个方位词后面一般不加介词 a？",
            [
              "di fronte",
              "accanto",
              "dietro"
            ],
            2,
            "dietro 直接接名词（dietro l'angolo, dietro la casa），而 di fronte a / accanto a 需要加 a。"
          ]
        ],
        "g": [
          [
            "mi può dire come arrivare a…",
            "您能告诉我怎么去……吗？（问路万能句）"
          ],
          [
            "fino a",
            "一直到……为止（介词短语）"
          ],
          [
            "incrocio / semaforo / traversa",
            "十字路口 / 红绿灯 / 横街岔路（道路词汇）"
          ],
          [
            "dietro l'angolo / di fronte a / accanto a / davanti a",
            "拐角后面 / 正对面 / 旁边 / 前面（方位短语群）"
          ],
          [
            "scendere",
            "下车、下来（动词）"
          ],
          [
            "figurati / di niente",
            "别客气、小事一桩（礼貌回应）"
          ]
        ]
      },
      {
        "id": "u9-viaggio",
        "title": "Un viaggio in treno e in aereo",
        "zh": "乘火车与飞机去旅行",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u9-viaggio.m4a",
        "s": [
          [
            "Domani parto per un breve viaggio in Sicilia e sono molto emozionata.",
            "明天我要出发去西西里岛短途旅行，我特别激动。"
          ],
          [
            "Di mattina vado in stazione in autobus, perché con la valigia è più comodo che in bici.",
            "早上我坐公交车去火车站，因为拖着行李箱比骑车方便。"
          ],
          [
            "Dalla stazione centrale prendo il treno veloce per l'aeroporto di Malpensa.",
            "从中央火车站我坐快车去马尔彭萨机场。"
          ],
          [
            "Controllo sempre il biglietto e il numero del binario prima di salire.",
            "上车前我总是会核对车票和站台号。"
          ],
          [
            "Spero di trovare un posto vicino al finestrino per guardare il paesaggio.",
            "我希望能找到一个靠窗的座位看看风景。"
          ],
          [
            "Non devo cambiare treno: per fortuna non c'è nessuna coincidenza stretta!",
            "我不用换乘火车：幸好没有赶得很紧的转车衔接！"
          ],
          [
            "In aeroporto preparo subito il passaporto e la carta d'imbarco sul cellulare.",
            "到了机场我立刻准备好护照和手机上的登机牌。"
          ],
          [
            "Il mio volo parte in orario alle undici e arriva al mare per l'ora di pranzo.",
            "我的航班十一点准时起飞，午饭时间就能到达海边。"
          ],
          [
            "«Buon viaggio!» mi scrive mia sorella. «Grazie, anche a te buona giornata!»",
            "“旅途愉快！”姐姐发消息给我。“谢谢，也祝你今天愉快！”"
          ]
        ],
        "notes": [
          {
            "word": "binario",
            "pos": "阳性名词",
            "zh": "（火车）站台、轨道",
            "form": "复数 binari；常问 Da quale binario parte il treno?（火车几号站台发车？）",
            "usage": "Il treno parte dal binario 5.（火车从 5 号站台发车。）"
          },
          {
            "word": "coincidenza",
            "pos": "阴性名词",
            "zh": "换乘衔接、转车；巧合",
            "form": "prendere / perdere la coincidenza（赶上/错过换乘）",
            "usage": "Abbiamo solo dieci minuti per la coincidenza!（我们只有十分钟换乘！）"
          },
          {
            "word": "finestrino",
            "pos": "阳性名词",
            "zh": "车窗、机窗（区别于房间窗户 finestra）",
            "form": "posto vicino al finestrino（靠窗座位）",
            "usage": "Preferisco il posto vicino al finestrino."
          },
          {
            "word": "carta d'imbarco / volo",
            "pos": "航空高频词",
            "zh": "登机牌 / 航班",
            "form": "la carta d'imbarco（阴）；il volo（阳）；in orario（准点）/ in ritardo（晚点）",
            "usage": "Il volo è in orario!（航班准点！）"
          },
          {
            "word": "in autobus / in treno / in aereo / in bici",
            "pos": "交通方式介词",
            "zh": "乘公交/火车/飞机/骑自行车",
            "form": "乘交通工具统一用 in（不加冠词），只有步行用 a piedi",
            "usage": "Vado al lavoro in metro o in macchina."
          }
        ],
        "patterns": [
          {
            "pattern": "prima di + 动词原形（在做……之前）",
            "inText": "Controllo sempre il biglietto e il numero del binario prima di salire.",
            "explain": "prima di 后接动词原形表示“在……之前”，dopo 接过去不定式或名词表示“在……之后”。",
            "examples": [
              "Prima di partire controllo il passaporto. — 出发前我检查护照。"
            ]
          }
        ],
        "q": [
          [
            "Come va alla stazione centrale la mattina?",
            "她早上怎么去中央火车站？",
            [
              "In bici",
              "In autobus",
              "A piedi"
            ],
            1,
            "文中说 vado in stazione in autobus."
          ],
          [
            "Quale documento serve insieme al passaporto in aeroporto?",
            "在机场除了护照还需要准备什么？",
            [
              "Il binario",
              "La carta d'imbarco",
              "La fermata"
            ],
            1,
            "文中说 preparo subito il passaporto e la carta d'imbarco."
          ]
        ],
        "g": [
          [
            "binario",
            "（火车）站台、轨道（阳性名词）"
          ],
          [
            "coincidenza",
            "换乘衔接、转车；巧合（阴性名词）"
          ],
          [
            "finestrino",
            "车窗、机窗（区别于房间窗户 finestra）（阳性名词）"
          ],
          [
            "carta d'imbarco / volo",
            "登机牌 / 航班（航空高频词）"
          ],
          [
            "in autobus / in treno / in aereo / in bici",
            "乘公交/火车/飞机/骑自行车（交通方式介词）"
          ]
        ]
      },
      {
        "id": "u9-metro",
        "title": "Come arrivare alla stazione Centrale con i mezzi",
        "zh": "坐公共交通怎么去米兰中央车站",
        "kind": "口语情景",
        "level": "A2",
        "audio": "audio/r/u9-metro.m4a",
        "s": [
          [
            "Scusi, mi sono perso! Mi può dire come arrivare alla stazione Centrale?",
            "打扰一下，我迷路了！您能告诉我怎么去中央车站吗？"
          ],
          [
            "Non si preoccupi, è molto semplice con la metropolitana.",
            "别担心，坐地铁非常简单。"
          ],
          [
            "Prima vada sempre dritto per questa strada fino al semaforo grande.",
            "您先沿着这条街一直往前走，走到大红绿灯那里。"
          ],
          [
            "Al semaforo giri a sinistra e attraversi la piazza: vedrà subito l'ingresso della metro gialla.",
            "在红绿灯向左转，穿过广场：您马上就能看到黄线地铁入口。"
          ],
          [
            "Perfetto! E quale direzione devo prendere sulla linea gialla?",
            "太好了！那我在黄线上应该坐哪个方向？"
          ],
          [
            "Prenda il treno in direzione Comasina e scenda dopo cinque fermate, a Centrale.",
            "坐往 Comasina 方向的车，坐五站后在 Centrale 站下车。"
          ],
          [
            "Quanto costa il biglietto urbano? Posso pagarlo con la carta?",
            "市内单程票多少钱？我可以用银行卡支付吗？"
          ],
          [
            "Costa due euro e venti e vale novanta minuti: può pagare direttamente ai tornelli con la carta.",
            "两欧二十，有效期九十分钟：您可以直接在闸机刷卡。"
          ],
          [
            "E se invece volessi andare in autobus o in tram, ci metterei di più?",
            "那如果我想坐公交车或电车去，会花更长时间吗？"
          ],
          [
            "Sì, a quest'ora c'è traffico; la metro è sicuramente il mezzo più rapido e comodo.",
            "是的，这个点很堵车；地铁肯定是最快最方便的交通工具。"
          ]
        ],
        "notes": [
          {
            "word": "mi sono perso",
            "pos": "反身近过去时",
            "zh": "我迷路了",
            "form": "perdersi（女生说 mi sono persa）",
            "usage": "Scusi, mi sono perso! 不好意思，我迷路了！"
          },
          {
            "word": "vada dritto / giri / attraversi",
            "pos": "尊称 Lei 祈使式",
            "zh": "请直走 / 请转弯 / 请穿过",
            "form": "对陌生人指路用尊称 Lei 祈使式（区别于 tu：vai, gira, attraversa）",
            "usage": "Giri a destra al secondo incrocio. 请在第二个路口右转。"
          },
          {
            "word": "scenda",
            "pos": "尊称祈使式",
            "zh": "请下车",
            "form": "scendere（tu: scendi; Lei: scenda），反义 salire（上车）",
            "usage": "scendere alla fermata Duomo 在 Duomo 站下车"
          },
          {
            "word": "vale novanta minuti",
            "pos": "动词 valere",
            "zh": "有效期 90 分钟",
            "form": "valere（价值/有效）的第三人称单数",
            "usage": "Il biglietto vale tutto il giorno. 这张票全天有效。"
          },
          {
            "word": "ci metterei di più",
            "pos": "固定动词 metterci",
            "zh": "我会花更长时间",
            "form": "metterci = 花费（时间），ci metto dieci minuti 我花十分钟",
            "usage": "Quanto tempo ci metti ad arrivare? 你到那要花多久？"
          },
          {
            "word": "il mezzo più rapido",
            "pos": "最高级",
            "zh": "最快的交通工具",
            "form": "il + 名词 + più + 形容词",
            "usage": "i mezzi pubblici 公共交通工具"
          }
        ],
        "patterns": [
          {
            "pattern": "Mi può dire come arrivare a…?",
            "inText": "Mi può dire come arrivare alla stazione Centrale?",
            "explain": "最地道礼貌的问路句型，尊称用 Mi può dire，平辈用 Mi puoi dire。",
            "examples": [
              "Mi può dire dov'è la fermata del tram? 您能告诉我电车站在哪吗？",
              "Sai come arrivare al museo? 你知道怎么去博物馆吗？"
            ]
          },
          {
            "pattern": "in + 交通工具（无冠词）vs a piedi",
            "inText": "Se volessi andare in autobus o in tram / con la metropolitana.",
            "explain": "「坐某种交通工具」用 in + 无冠词名词（in treno, in metro, in autobus, in aereo, in bici），但「步行」永远是 a piedi。",
            "examples": [
              "Vado all'università in tram o a piedi. 我坐电车或走路去大学。",
              "Viaggio spesso in treno in Italia. 我在意大利常坐火车旅行。"
            ]
          },
          {
            "pattern": "指路三连：dritto → girare a destra/sinistra → attraversare",
            "inText": "Vada sempre dritto fino al semaforo, giri a sinistra e attraversi la piazza.",
            "explain": "口语考试常考「给游客指路」，记住直走、转弯、穿过广场/马路、第几站下车这四个动作。",
            "examples": [
              "Vai dritto e poi gira a destra. 直走然后右转。",
              "Scendi alla terza fermata. 在第三站下车。"
            ]
          }
        ],
        "q": [
          [
            "Dopo quante fermate bisogna scendere per la stazione Centrale?",
            "坐几站后需要在中央车站下车？",
            [
              "Dopo tre fermate.",
              "Dopo cinque fermate.",
              "Alla prima fermata."
            ],
            1,
            "文中说：scenda dopo cinque fermate, a Centrale。"
          ],
          [
            "Perché la metropolitana è consigliata rispetto all'autobus?",
            "为什么比公交车更推荐坐地铁？",
            [
              "Perché la metro è gratuita.",
              "Perché a quest'ora c'è traffico e la metro è più rapida.",
              "Perché non ci sono autobus."
            ],
            1,
            "文中说：a quest'ora c'è traffico; la metro è sicuramente il mezzo più rapido e comodo。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 10,
    "theme": "家居房间、家具家电、数字序数与钟点表达",
    "textbookRef": "《AZIONE!》Unità 4 · La casa di Lele",
    "key": [
      [
        "Com'è fatta la tua casa?",
        "你家房子是什么格局？"
      ],
      [
        "Al primo piano ci sono la cucina, il soggiorno e un bagno.",
        "一楼有厨房、客厅和一个卫生间。"
      ],
      [
        "Al secondo piano ci sono due camere da letto e un balcone.",
        "二楼有两间卧室和一个阳台。"
      ],
      [
        "Che ora è? / Che ore sono? — Sono le otto e mezzo.",
        "几点了？——八点半。"
      ],
      [
        "È mezzogiorno / È mezzanotte / È l'una e un quarto.",
        "中午十二点了 / 午夜十二点了 / 一点一刻。"
      ],
      [
        "Lavoro dalle nove alle diciotto.",
        "我从九点工作到十八点。"
      ],
      [
        "In cucina abbiamo il frigorifero, il forno e la lavastoviglie.",
        "厨房里有冰箱、烤箱和洗碗机。"
      ],
      [
        "Abito al terzo piano senza ascensore.",
        "我住在四楼（意大利三楼），没有电梯。"
      ]
    ],
    "texts": [
      {
        "id": "u10-casa",
        "title": "La casa di Lele su due piani",
        "zh": "莱莱的两层小楼",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u10-casa.m4a",
        "s": [
          [
            "«Lele, com'è fatta la tua casa?» chiede Elisa con curiosità.",
            "“莱莱，你家房子是什么样子的？”艾丽莎好奇地问。"
          ],
          [
            "«È una casa comoda su due piani, con un piccolo ingresso e un bel giardino.»",
            "“是一栋舒适的两层房子，有个小门厅和一个漂亮的花园。”"
          ],
          [
            "«Quando entri dalla porta, sulla destra trovi subito la cucina.»",
            "“当你从门进去，右手边马上就是厨房。”"
          ],
          [
            "«In cucina ci sono i fornelli, il lavandino, il frigorifero, il forno a microonde e la lavastoviglie.»",
            "“厨房里有灶台、水槽、冰箱、微波炉和洗碗机。”"
          ],
          [
            "«Più avanti c'è un piccolo ripostiglio dove tengo i libri, le scarpe e l'aspirapolvere.»",
            "“再往前是一个小储藏室，我把书、鞋子和吸尘器放在那里。”"
          ],
          [
            "«Dritto invece c'è una sala ampia con un divano morbido, due poltrone, un tappeto e un tavolino.»",
            "“直走则是一个宽敞的客厅，里面有一张软沙发、两把扶手椅、一块地毯和一张茶几。”"
          ],
          [
            "«Salendo le scale arriviamo al secondo piano: lì ci sono due camere da letto e un bagno grande con la doccia.»",
            "“走上楼梯就到了二楼：那里有两间卧室和一个带淋浴的大卫生间。”"
          ],
          [
            "«Anche la lavatrice ha dei piccoli simboli in rilievo, così posso usarla facilmente da solo!»",
            "“连洗衣机上都有凸起的小符号，这样我自己一个人也能轻松操作！”"
          ]
        ],
        "notes": [
          {
            "word": "lavatrice / lavastoviglie",
            "pos": "易混家电词",
            "zh": "洗衣机 / 洗碗机",
            "form": "千万别搞混！lavatrice = 洗衣服的；lavastoviglie（stoviglie=餐具）= 洗碗机",
            "usage": "Accendo la lavatrice la domenica.（我周日开洗衣机。）"
          },
          {
            "word": "forno / microonde / fornello",
            "pos": "厨房电器词",
            "zh": "烤箱 / 微波炉 / 灶眼炉灶",
            "form": "il forno a microonde（微波炉）；i fornelli（灶台，常用复数）",
            "usage": "Scaldo la pasta nel microonde.（我用微波炉热意面。）"
          },
          {
            "word": "ripostiglio / ingresso / corridoio",
            "pos": "房屋空间词",
            "zh": "储藏室 / 门厅玄关 / 走廊",
            "form": "同组房间：soggiorno/salotto/sala（客厅）, studio（书房）, camera da letto（卧室）",
            "usage": "Nel ripostiglio c'è l'aspirapolvere.（储藏室里有吸尘器。）"
          },
          {
            "word": "divano / poltrona / tappeto",
            "pos": "客厅家具",
            "zh": "沙发 / 单人扶手椅 / 地毯",
            "form": "il divano（阳）, la poltrona（阴）, il tappeto（阳）, la tenda（窗帘）",
            "usage": "Mi rilasso sul divano.（我在沙发上放松。）"
          },
          {
            "word": "su due piani / al secondo piano",
            "pos": "楼层表达",
            "zh": "两层的 / 在二楼",
            "form": "注意意大利“地面层”叫 piano terra，primo piano 相当于中国二楼，secondo piano 相当于三楼！",
            "usage": "Abito al terzo piano con ascensore.（我住在有电梯的三楼/中国四楼。）"
          },
          {
            "word": "da solo",
            "pos": "固定短语",
            "zh": "独自、靠自己一个人",
            "form": "按性别变化：da solo（男）/ da sola（女）",
            "usage": "Posso farlo da sola!（我自己一个人能搞定！）"
          }
        ],
        "patterns": [
          {
            "pattern": "Com'è fatta la tua casa?（询问格局/外观）",
            "inText": "«Lele, com'è fatta la tua casa?»",
            "explain": "问房子格局、物品构造，意大利语常说 Com'è fatto/fatta…？（怎么构成的/长什么样？）。",
            "examples": [
              "Com'è fatto il tuo appartamento? — 你的公寓是什么格局？"
            ]
          }
        ],
        "q": [
          [
            "Qual è la differenza tra «lavatrice» e «lavastoviglie»?",
            "lavatrice 和 lavastoviglie 的区别是什么？",
            [
              "lavatrice 洗碗，lavastoviglie 洗衣",
              "lavatrice 洗衣，lavastoviglie 洗碗",
              "两者意思完全相同"
            ],
            1,
            "stoviglie 是餐具，所以 lavastoviglie 是洗碗机，lavatrice 是洗衣机。"
          ],
          [
            "Dove si trovano le camere da letto nella casa di Lele?",
            "莱莱家的卧室在哪一层？",
            [
              "Al piano terra",
              "Al secondo piano",
              "In giardino"
            ],
            1,
            "文中说 arriviamo al secondo piano: lì ci sono due camere da letto."
          ]
        ],
        "g": [
          [
            "lavatrice / lavastoviglie",
            "洗衣机 / 洗碗机（易混家电词）"
          ],
          [
            "forno / microonde / fornello",
            "烤箱 / 微波炉 / 灶眼炉灶（厨房电器词）"
          ],
          [
            "ripostiglio / ingresso / corridoio",
            "储藏室 / 门厅玄关 / 走廊（房屋空间词）"
          ],
          [
            "divano / poltrona / tappeto",
            "沙发 / 单人扶手椅 / 地毯（客厅家具）"
          ],
          [
            "su due piani / al secondo piano",
            "两层的 / 在二楼（楼层表达）"
          ],
          [
            "da solo",
            "独自、靠自己一个人（固定短语）"
          ]
        ]
      },
      {
        "id": "u10-orologio",
        "title": "Che ore sono? La casa dalle sette alle ventitré",
        "zh": "几点了？从早七点到晚十一点的家",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u10-orologio.m4a",
        "s": [
          [
            "La mia giornata in casa segue sempre l'orologio con precisione.",
            "我在家的一天总是严格跟着钟点走。"
          ],
          [
            "Alle sette e un quarto apro le tende della camera e guardo il balcone.",
            "七点一刻我拉开卧室窗帘，看一眼阳台。"
          ],
          [
            "Alle otto meno dieci preparo la colazione: una tazza di latte e un piatto con la frutta.",
            "七点五十（八点差十分）我准备早饭：一杯牛奶和一盘水果。"
          ],
          [
            "Dalle nove alle dodici studio alla scrivania, vicino alla grande libreria.",
            "从九点到十二点我在大书架旁的书桌前学习。"
          ],
          [
            "A mezzogiorno e mezzo metto la pentola sul fornello e cucino la pasta con una padella di sugo.",
            "十二点半我把汤锅放到灶台上，再用平底锅做酱汁煮意面。"
          ],
          [
            "All'una e mezza mangio con le posate pulite e poi lavo subito i bicchieri nel lavandino.",
            "一点半我用干净的餐具吃饭，吃完立刻在水槽里洗杯子。"
          ],
          [
            "Nel nostro palazzo io abito al terzo piano, mentre il mio amico vive al quinto.",
            "在我们这栋楼里我住三楼，而我朋友住五楼。"
          ],
          [
            "Se non c'è l'ascensore, salire settanta gradini con la spesa è un ottimo esercizio!",
            "要是没电梯，拎着菜爬七十级台阶简直是绝佳锻炼！"
          ],
          [
            "Alle ventidue e quarantacinque spengo la lampada, e a mezzanotte dormo già profondamente.",
            "晚上十点四十五分我关掉台灯，到午夜十二点就已经熟睡了。"
          ]
        ],
        "notes": [
          {
            "word": "alle sette e un quarto / alle otto meno dieci",
            "pos": "钟点核心规则",
            "zh": "七点一刻 / 七点五十（八点差十分）",
            "form": "整点：alle + 数字；半点：e mezzo / e mezza；一刻：e un quarto；差几分：下一点 + meno + 分钟",
            "usage": "Sono le nove meno un quarto.（八点四十五 / 九点差一刻。）"
          },
          {
            "word": "all'una / a mezzogiorno / a mezzanotte",
            "pos": "单数钟点例外",
            "zh": "在一点 / 在正午 / 在午夜",
            "form": "只有 1 点、正午、午夜用单数动词 È：È l'una, È mezzogiorno, È mezzanotte；其余几点全部用复数 Sono le…",
            "usage": "All'una e mezza pranzo.（我一点半吃午饭。）"
          },
          {
            "word": "dalle … alle …",
            "pos": "时间区间",
            "zh": "从几点到几点",
            "form": "固定缩合：dalle nove alle dodici（注意 1 点用 dall'una alle tre）",
            "usage": "Il museo è aperto dalle 9 alle 18.（博物馆 9 点到 18 点开放。）"
          },
          {
            "word": "pentola / padella / posate",
            "pos": "厨具名词",
            "zh": "深口汤锅 / 平底炒锅 / 刀叉勺餐具总称",
            "form": "煮意面用 la pentola，炒菜煎东西用 la padella，le posate 常用复数",
            "usage": "Metto l'acqua nella pentola.（我往锅里加水。）"
          },
          {
            "word": "terzo / quinto",
            "pos": "序数词",
            "zh": "第三 / 第五",
            "form": "1–10 需单背：primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo；11 起去尾加 -esimo（undicesimo, ventesimo）",
            "usage": "Al primo piano, al terzo piano, al ventesimo secolo."
          }
        ],
        "patterns": [
          {
            "pattern": "Che ora è? / Che ore sono? — Sono le… / È l'una",
            "inText": "Alle sette e un quarto ... Alle otto meno dieci ... A mezzogiorno e mezzo ... All'una e mezza",
            "explain": "问时间单复数皆可；答时间 2–24 点用 Sono le…，在几点用 alle…；只有 1 点/正午/午夜用单数。",
            "examples": [
              "Che ore sono? — Sono le tre e venti. — 几点了？——三点二十。",
              "A che ora inizia la lezione? — Alle nove. — 几点上课？——九点。"
            ]
          }
        ],
        "q": [
          [
            "Come si dice «七点五十（八点差十分）» in italiano?",
            "“七点五十”地道表达是？",
            [
              "Le sette meno dieci",
              "Le otto meno dieci",
              "Le otto e dieci"
            ],
            1,
            "差几分到下一个整点用“下一个整点 + meno + 分钟”：le otto meno dieci。"
          ],
          [
            "Quale frase è grammaticalmente corretta?",
            "哪一句的时间动词单复数正确？",
            [
              "Sono l'una e mezza",
              "È le due e mezza",
              "È l'una e mezza"
            ],
            2,
            "只有 1 点、正午、午夜用单数动词 È：È l'una e mezza。"
          ]
        ],
        "g": [
          [
            "alle sette e un quarto / alle otto meno dieci",
            "七点一刻 / 七点五十（八点差十分）（钟点核心规则）"
          ],
          [
            "all'una / a mezzogiorno / a mezzanotte",
            "在一点 / 在正午 / 在午夜（单数钟点例外）"
          ],
          [
            "dalle … alle …",
            "从几点到几点（时间区间）"
          ],
          [
            "pentola / padella / posate",
            "深口汤锅 / 平底炒锅 / 刀叉勺餐具总称（厨具名词）"
          ],
          [
            "terzo / quinto",
            "第三 / 第五（序数词）"
          ]
        ]
      },
      {
        "id": "u10-stanza",
        "title": "Cercare una stanza in affitto a Milano",
        "zh": "在米兰找合租房间：格局、家具与房租",
        "kind": "实战对话",
        "level": "A2",
        "audio": "audio/r/u10-stanza.m4a",
        "s": [
          [
            "Buongiorno! Chiamo per l'annuncio della stanza singola vicino a Porta Romana.",
            "你好！我打电话是问 Porta Romana 附近那个单间广告的。"
          ],
          [
            "Buongiorno! Sì, la stanza è ancora libera dal primo settembre.",
            "你好！是的，这个房间从九月一日起还空着。"
          ],
          [
            "Mi può descrivere com'è l'appartamento e a che piano si trova?",
            "您能给我介绍一下公寓怎么样、在几楼吗？"
          ],
          [
            "L'appartamento è al terzo piano con ascensore: ha un corridoio lungo, una cucina grande e due bagni.",
            "公寓在四楼（意语三层）有电梯：有一条长走廊、一个大厨房和两个卫生间。"
          ],
          [
            "La stanza invece è luminosa? Che mobili ci sono dentro?",
            "那房间采光好吗？里面有哪些家具？"
          ],
          [
            "È molto luminosa perché ha una grande finestra sul giardino interno.",
            "采光非常好，因为有一扇面向内院的大窗户。"
          ],
          [
            "Dentro ci sono un letto matrimoniale, una scrivania con la sedia, un armadio spazioso e uno specchio.",
            "里面有一张双人床、一张带椅子的书桌、一个宽敞的衣柜和一面镜子。"
          ],
          [
            "Quanto costa l'affitto al mese? Le spese sono incluse?",
            "每月房租多少钱？水电物业费包含在内吗？"
          ],
          [
            "L'affitto è di seicentocinquanta euro al mese, più ottanta euro per la luce, il gas e il Wi-Fi.",
            "房租每月六百五十欧元，另加八十欧元电费、燃气和网络费。"
          ],
          [
            "Perfetto! Posso venire a vederla domani pomeriggio, dalle quattro alle cinque?",
            "太好了！我明天下午四点到五点之间能来看房吗？"
          ]
        ],
        "notes": [
          {
            "word": "stanza singola / doppia",
            "pos": "租房高频词",
            "zh": "单人间 / 双人间",
            "form": "阴性名词",
            "usage": "cerco una stanza singola in affitto 我在找合租单间"
          },
          {
            "word": "al terzo piano",
            "pos": "序数词+楼层",
            "zh": "在三层（中国四楼）",
            "form": "primo, secondo, terzo, quarto, quinto…",
            "usage": "abito al secondo piano con ascensore 我住二层（带电梯）"
          },
          {
            "word": "luminosa",
            "pos": "形容词",
            "zh": "采光好的；明亮的",
            "form": "阳单 luminoso，阴单 luminosa",
            "usage": "una stanza molto luminosa 采光很好的房间"
          },
          {
            "word": "armadio / scrivania / specchio",
            "pos": "家具名词",
            "zh": "衣柜 / 书桌 / 镜子",
            "form": "l'armadio(阳), la scrivania(阴), lo specchio(阳)",
            "usage": "Nella mia camera c'è una scrivania sotto la finestra."
          },
          {
            "word": "l'affitto al mese",
            "pos": "租房词组",
            "zh": "月租",
            "form": "al mese = 每月；all'anno = 每年",
            "usage": "pagare l'affitto il primo del mese 每月一号交房租"
          },
          {
            "word": "dalle quattro alle cinque",
            "pos": "时间段",
            "zh": "从四点到五点",
            "form": "dalle + 复数钟点 + alle + 复数钟点（一点用 dall'una）",
            "usage": "Il negozio è aperto dalle nove alle venti."
          }
        ],
        "patterns": [
          {
            "pattern": "dalle + 钟点 + alle + 钟点（从几点到几点）",
            "inText": "Posso venire a vederla domani pomeriggio, dalle quattro alle cinque?",
            "explain": "表达时间区间时，钟点是阴性复数（le ore），所以 da+le=dalle，a+le=alle；唯有 1 点用 dall'una / all'una。",
            "examples": [
              "Ho lezione dalle otto e mezzo alle dieci. 我八点半到十点有课。",
              "La biblioteca è aperta dalle nove alle ventidue. 图书馆九点开到二十二点。"
            ]
          },
          {
            "pattern": "序数词：il primo, il secondo, il terzo…",
            "inText": "La stanza è libera dal primo settembre. / L'appartamento è al terzo piano.",
            "explain": "每月 1 号必须用序数词 il primo（其余日期用基数词 il due, il tre…）；楼层全部用序数词。",
            "examples": [
              "Il primo ottobre comincia il semestre. 十月一号新学期开始。",
              "Abito al quarto piano senza ascensore. 我住五楼（意语四层），没电梯。"
            ]
          },
          {
            "pattern": "L'affitto è di + 数字 + euro al mese",
            "inText": "L'affitto è di seicentocinquanta euro al mese.",
            "explain": "说大数字价格和租房费用是口语常考话题，记住 euro 复数不变（永远是 euro，不加 i）。",
            "examples": [
              "Questo tavolo costa centoventi euro. 这张桌子一百二十欧。",
              "Spendo circa trecento euro al mese per la spesa. 我每月买菜大约花三百欧。"
            ]
          }
        ],
        "q": [
          [
            "Perché la stanza è molto luminosa?",
            "为什么房间采光很好？",
            [
              "Perché ha due lampade grandi.",
              "Perché ha una grande finestra sul giardino interno.",
              "Perché è all'ultimo piano."
            ],
            1,
            "文中说：È molto luminosa perché ha una grande finestra sul giardino interno。"
          ],
          [
            "Quanto si paga in totale al mese (affitto + spese)?",
            "房租加杂费每月一共付多少钱？",
            [
              "650 euro.",
              "730 euro.",
              "570 euro."
            ],
            1,
            "房租 650 欧 + 杂费 80 欧 = 730 欧。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 11,
    "theme": "酒店预订、房型设施与报告故障",
    "textbookRef": "《AZIONE!》Unità 2 · Una camera in albergo",
    "key": [
      [
        "Buonasera, c'è una camera libera per stanotte?",
        "晚上好，今晚有空房吗？"
      ],
      [
        "Vorrei prenotare una camera matrimoniale con vista sul mare.",
        "我想预订一间海景大床房。"
      ],
      [
        "Quanto costa a notte? La colazione è inclusa?",
        "一晚多少钱？包含早餐吗？"
      ],
      [
        "Posso avere i vostri documenti, per favore?",
        "请出示一下你们的证件，谢谢？"
      ],
      [
        "La camera è al terzo piano, l'ascensore è in fondo a sinistra.",
        "房间在三楼，电梯在尽头左边。"
      ],
      [
        "Scusi, l'aria condizionata non funziona!",
        "不好意思，空调坏了/不工作了！"
      ],
      [
        "Mancano gli asciugamani e la carta igienica in bagno.",
        "卫生间里少了毛巾和卫生纸。"
      ],
      [
        "Vorrei annullare la prenotazione, è possibile?",
        "我想取消预订，可以吗？"
      ]
    ],
    "texts": [
      {
        "id": "u11-hotel",
        "title": "Una camera in albergo a Como",
        "zh": "在科莫住酒店",
        "kind": "课本场景",
        "level": "A1",
        "audio": "audio/r/u11-hotel.m4a",
        "s": [
          [
            "«Buonasera! C'è una camera libera per questa notte?» chiede Sara alla reception.",
            "“晚上好！今晚还有空房间吗？”萨拉在前台问。"
          ],
          [
            "«Buonasera! Non avete una prenotazione? Siete in tre?»",
            "“晚上好！你们没有提前预订吗？一共三个人吗？”"
          ],
          [
            "«No, purtroppo non abbiamo prenotato. Sì, siamo in tre!» risponde Riitta.",
            "“是的，可惜我们没预订。对，我们三个人！”丽塔回答。"
          ],
          [
            "«Un attimo che controllo… È quasi tutto pieno! Ho solo una camera singola.»",
            "“稍等我查一下……几乎全满了！我只剩一间单人间。”"
          ],
          [
            "«Che peccato! È già tardi e abbiamo delle valigie pesanti…»",
            "“真遗憾！天已经这么晚了，我们还带着大行李箱……”"
          ],
          [
            "«Aspetti! Ah sì, ho ancora una camera doppia grande dove possiamo aggiungere un letto!»",
            "“等等！啊有了，我还有一间大双人间，可以加一张床！”"
          ],
          [
            "«Che sollievo! Quanto costa per una notte? La colazione è compresa?»",
            "“太好了松了口气！住一晚多少钱？含早餐吗？”"
          ],
          [
            "«Viene centocinquanta euro e la colazione è inclusa, dalle otto alle dieci.»",
            "“一共一百五十欧元，含早餐，早餐时间是八点到十点。”"
          ],
          [
            "«Perfetto! Ecco i nostri documenti.» — «La camera è la tredici, al terzo piano. L'ascensore è in fondo a sinistra!»",
            "“太好了！这是我们的证件。”——“房间号是 13 号，在三楼。电梯在走廊尽头左边！”"
          ]
        ],
        "notes": [
          {
            "word": "camera singola / doppia / matrimoniale",
            "pos": "房型词汇",
            "zh": "单人间 / 双床房 / 大床房",
            "form": "camera singola（1张床）, camera doppia（2张单人床）, camera matrimoniale（1张双人大床）",
            "usage": "Vorrei prenotare una camera matrimoniale per due notti."
          },
          {
            "word": "prenotazione / prenotare / riservare",
            "pos": "预订动词与名词",
            "zh": "预订 / 预约 / 保留",
            "form": "反义动作：annullare la prenotazione（取消预订）；pernottare（过夜住宿）",
            "usage": "Ho una prenotazione a nome Liu.（我用 Liu 的名字订了房。）"
          },
          {
            "word": "incluso / compreso",
            "pos": "过去分词作形容词",
            "zh": "包含在内的",
            "form": "随名词变性数：la colazione è inclusa / compresa；il parcheggio è incluso",
            "usage": "Il Wi-Fi e la colazione sono compresi nel prezzo."
          },
          {
            "word": "quanto viene?",
            "pos": "地道问价",
            "zh": "一共多少钱？（= quanto costa?）",
            "form": "venire 在口语里极常用来报总价：Viene 150 euro.",
            "usage": "Scusi, quanto viene tutto insieme?（请问一共多少钱？）"
          },
          {
            "word": "siete in tre",
            "pos": "人数表达",
            "zh": "你们一共三个人",
            "form": "essere in + 数字：Siamo in due / in tre / in quattro",
            "usage": "Un tavolo per favore, siamo in tre!（麻烦给张桌子，我们三个人！）"
          },
          {
            "word": "in fondo a sinistra",
            "pos": "室内指路短语",
            "zh": "在尽头左边",
            "form": "酒店、医院、商场最常见指路说法",
            "usage": "Il bagno è in fondo a destra.（洗手间在尽头右边。）"
          }
        ],
        "patterns": [
          {
            "pattern": "Quanto costa / Quanto viene? — La colazione è inclusa?",
            "inText": "Quanto costa per una notte? La colazione è compresa? — Viene centocinquanta euro e la colazione è inclusa.",
            "explain": "订房必问两连击：问价格（quanto costa / quanto viene）+ 问是否含早/含停车（è incluso/compreso?）。",
            "examples": [
              "Il parcheggio è compreso nel prezzo? — 停车费包含在房费里吗？"
            ]
          }
        ],
        "q": [
          [
            "Che tipo di camera trovano alla fine le tre amiche?",
            "三位朋友最后住到了什么房间？",
            [
              "Una camera singola",
              "Una camera doppia con un letto aggiunto",
              "Una camera con vista sul mare"
            ],
            1,
            "前台说 ho ancora una camera doppia grande dove possiamo aggiungere un letto."
          ],
          [
            "A che ora è la colazione?",
            "早餐时间是几点到几点？",
            [
              "Dalle 7 alle 9",
              "Dalle 8 alle 10",
              "Dalle 9 alle 11"
            ],
            1,
            "文中说 la colazione è inclusa, dalle otto alle dieci."
          ]
        ],
        "g": [
          [
            "camera singola / doppia / matrimoniale",
            "单人间 / 双床房 / 大床房（房型词汇）"
          ],
          [
            "prenotazione / prenotare / riservare",
            "预订 / 预约 / 保留（预订动词与名词）"
          ],
          [
            "incluso / compreso",
            "包含在内的（过去分词作形容词）"
          ],
          [
            "quanto viene?",
            "一共多少钱？（= quanto costa?）（地道问价）"
          ],
          [
            "siete in tre",
            "你们一共三个人（人数表达）"
          ],
          [
            "in fondo a sinistra",
            "在尽头左边（室内指路短语）"
          ]
        ]
      },
      {
        "id": "u11-problemi",
        "title": "Scusi, c'è un piccolo problema in camera!",
        "zh": "不好意思，房间里有点小问题！",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u11-problemi.m4a",
        "s": [
          [
            "Dopo il check-in apro la valigia, ma noto subito alcuni piccoli problemi in camera.",
            "办完入住我打开行李箱，但马上发现房间里有几个小问题。"
          ],
          [
            "Prima di tutto, la camera è bella e con vista sul mare, ma fa troppo caldo.",
            "首先，房间很漂亮还能看海景，就是太热了。"
          ],
          [
            "Provo ad accendere l'aria condizionata, però purtroppo non funziona!",
            "我试着打开空调，可惜它完全不工作！"
          ],
          [
            "Poi entro in bagno: c'è la vasca, ma la lampada sopra lo specchio è rotta.",
            "接着我走进卫生间：里面有浴缸，但镜子上方的灯坏了。"
          ],
          [
            "Inoltre mancano l'asciugacapelli, la saponetta e la carta igienica.",
            "此外还少了吹风机、小香皂和卫生纸。"
          ],
          [
            "Chiamo subito la reception: «Pronto, buonasera! Sono nella camera dodici.»",
            "我立刻打电话给前台：“喂，晚上好！我是 12 号房的客人。”"
          ],
          [
            "«Mi dispiace disturbarla, ma l'aria condizionata non funziona e la lampada è rotta.»",
            "“很抱歉打扰您，但空调不运转了，而且卫生间的灯也坏了。”"
          ],
          [
            "«Ci scusi tanto! Mandiamo subito un tecnico, e le portiamo anche asciugamani, cuscini e una coperta pulita.»",
            "“实在太抱歉了！我们马上派维修师傅过去，也给您送毛巾、枕头和干净的毯子。”"
          ],
          [
            "Dopo dieci minuti tutto è risolto: il servizio dell'hotel è davvero gentile e rapido!",
            "十分钟后一切都解决了：酒店的服务真是又客气又迅速！"
          ]
        ],
        "notes": [
          {
            "word": "non funziona",
            "pos": "报修核心句",
            "zh": "不工作了、失灵了（原形 funzionare）",
            "form": "电器/设备坏了最自然说：X non funziona（单数）/ non funzionano（复数）",
            "usage": "Il termosifone non funziona.（暖气片不热了。）/ Il Wi-Fi non funziona."
          },
          {
            "word": "rotto",
            "pos": "形容词/过去分词",
            "zh": "坏的、破损的（rompere 的过去分词）",
            "form": "按名词性数配合：il rubinetto è rotto / la lampada è rotta",
            "usage": "Attenzione, la lampada è rotta!（小心，灯坏了！）"
          },
          {
            "word": "asciugamano / asciugacapelli",
            "pos": "复合洗漱词",
            "zh": "毛巾（擦手）/ 吹风机（吹干头发）",
            "form": "asciugare（弄干）+ mano（手）/ capelli（头发），一看构词就能记住！",
            "usage": "Manca l'asciugacapelli in bagno.（卫生间少了个吹风机。）"
          },
          {
            "word": "termosifone / aria condizionata",
            "pos": "冷暖设备",
            "zh": "暖气片（也叫 calorifero）/ 空调",
            "form": "冬天报修 termosifone，夏天报修 aria condizionata",
            "usage": "Il termosifone è spento.（暖气片没开。）"
          },
          {
            "word": "coperta / cuscino / saponetta",
            "pos": "客房用品",
            "zh": "毯子被子 / 枕头 / 小香皂",
            "form": "其他常见：carta igienica（卫生纸）, frigobar（迷你冰箱）, sveglia（闹钟）",
            "usage": "Posso avere un altro cuscino?（能再给我一个枕头吗？）"
          }
        ],
        "patterns": [
          {
            "pattern": "Mi dispiace disturbarla, ma … non funziona / è rotto / manca…",
            "inText": "Mi dispiace disturbarla, ma l'aria condizionata non funziona e la lampada è rotta.",
            "explain": "在意大利酒店或租房报修的黄金礼貌模板：先致歉客套，再点出具体故障（non funziona / è rotto / manca）。",
            "examples": [
              "Mi dispiace disturbarla, ma manca l'acqua calda. — 不好意思打扰您，但没有热水了。"
            ]
          }
        ],
        "q": [
          [
            "Quali due cose sono guaste o non funzionano in camera?",
            "房间里哪两样东西坏了或不运转了？",
            [
              "Il letto e l'armadio",
              "L'aria condizionata e la lampada del bagno",
              "La vasca e il frigobar"
            ],
            1,
            "文中说 l'aria condizionata non funziona e la lampada è rotta."
          ],
          [
            "Che cosa significa «asciugacapelli»?",
            "asciugacapelli 是什么意思？",
            [
              "毛巾",
              "吹风机",
              "洗发水"
            ],
            1,
            "asciuga（弄干）+ capelli（头发）= 吹风机。"
          ]
        ],
        "g": [
          [
            "non funziona",
            "不工作了、失灵了（原形 funzionare）（报修核心句）"
          ],
          [
            "rotto",
            "坏的、破损的（rompere 的过去分词）（形容词/过去分词）"
          ],
          [
            "asciugamano / asciugacapelli",
            "毛巾（擦手）/ 吹风机（吹干头发）（复合洗漱词）"
          ],
          [
            "termosifone / aria condizionata",
            "暖气片（也叫 calorifero）/ 空调（冷暖设备）"
          ],
          [
            "coperta / cuscino / saponetta",
            "毯子被子 / 枕头 / 小香皂（客房用品）"
          ]
        ]
      },
      {
        "id": "u11-checkin",
        "title": "Check-in e richieste alla reception dell'albergo",
        "zh": "酒店前台办理入住与礼貌沟通",
        "kind": "实战对话",
        "level": "A2",
        "audio": "audio/r/u11-checkin.m4a",
        "s": [
          [
            "Buonasera! Ho una prenotazione a nome Liu per tre notti.",
            "晚上好！我有一个以刘姓预订的三晚房间。"
          ],
          [
            "Buonasera, benvenuto! Mi può dare il passaporto, per favore?",
            "晚上好，欢迎光临！请问能给我一下您的护照吗？"
          ],
          [
            "Ecco a Lei. La colazione a buffet è inclusa nel prezzo?",
            "给您。自助早餐包含在房费里吗？"
          ],
          [
            "Sì, è inclusa e viene servita al piano terra dalle sette alle dieci.",
            "是的，包含在内，早上七点到十点在一楼供应。"
          ],
          [
            "Perfetto! La camera ha il riscaldamento autonomo e una connessione Wi-Fi veloce?",
            "太好了！房间里有独立暖气和高速无线网吗？"
          ],
          [
            "Certo, il termosifone è già acceso e la password del Wi-Fi è scritta sulla chiave.",
            "当然，暖气片已经开着了，Wi-Fi 密码写在房卡上。"
          ],
          [
            "Un'ultima domanda: posso avere un cuscino in più e degli asciugamani puliti?",
            "最后一个问题：我能再要一个枕头和几条干净毛巾吗？"
          ],
          [
            "Senz'altro, li mando subito nella Sua camera, la numero duecentoquattro.",
            "没问题，我马上让人送到您房间，204 号房。"
          ],
          [
            "E a che ora bisogna fare il check-out l'ultimo giorno? Posso lasciare la valigia qui?",
            "那最后一天几点退房？我可以把行李箱寄存在这里吗？"
          ],
          [
            "Il check-out è entro le undici, ma il deposito bagagli è gratuito fino a sera.",
            "退房是在十一点之前，不过行李寄存到晚上都是免费的。"
          ]
        ],
        "notes": [
          {
            "word": "a nome + 姓氏",
            "pos": "预订表达",
            "zh": "以……的名义预订",
            "form": "a nome Rossi / Liu",
            "usage": "Ho prenotato un tavolo a nome Lin. 我用林的名字订了桌。"
          },
          {
            "word": "inclusa nel prezzo",
            "pos": "形容词短语",
            "zh": "包含在价格里",
            "form": "incluso/a/i/e 随名词性数变",
            "usage": "Le tasse sono incluse? 税费包含在内吗？"
          },
          {
            "word": "termosifone / riscaldamento",
            "pos": "酒店设施词",
            "zh": "暖气片 / 供暖系统",
            "form": "阳性名词；同义词 calorifero",
            "usage": "Il termosifone non funziona. 暖气片坏了。"
          },
          {
            "word": "un cuscino in più",
            "pos": "数量短语",
            "zh": "多一个枕头",
            "form": "名词 + in più（额外多一个）",
            "usage": "posso avere una coperta in più? 能多要一条毯子吗？"
          },
          {
            "word": "senz'altro",
            "pos": "礼貌回应",
            "zh": "当然；没问题",
            "form": "比 certo 更正式礼貌的酒店/职场用语",
            "usage": "Può chiamarmi un taxi? Senz'altro!"
          },
          {
            "word": "deposito bagagli",
            "pos": "酒店词汇",
            "zh": "行李寄存处",
            "form": "阳性单数",
            "usage": "lasciare le valigie al deposito bagagli 把行李存寄存处"
          }
        ],
        "patterns": [
          {
            "pattern": "Ho una prenotazione a nome… per + 天数",
            "inText": "Ho una prenotazione a nome Liu per tre notti.",
            "explain": "办理入住或餐厅就座的黄金开场白。",
            "examples": [
              "Ho una prenotazione a nome Marco per due persone. 我以马可的名义订了两人位。",
              "Vorrei prenotare una camera doppia per due notti. 我想订一间双人间住两晚。"
            ]
          },
          {
            "pattern": "Posso avere + 名词 + in più?",
            "inText": "Posso avere un cuscino in più e degli asciugamani puliti?",
            "explain": "向酒店或房东礼貌提出额外需求，既客气又准确。",
            "examples": [
              "Posso avere una chiave in più? 我能多要一把钥匙吗？",
              "Possiamo avere una sedia in più? 我们能多要一把椅子吗？"
            ]
          },
          {
            "pattern": "bisogna + 动词原形（需要/必须……）",
            "inText": "A che ora bisogna fare il check-out l'ultimo giorno?",
            "explain": "非人称动词 bisogna 后直接接原形，表示客观规定「需要做某事」，比 devo 更客观。",
            "examples": [
              "Bisogna prenotare in anticipo. 需要提前预订。",
              "Qui bisogna parlare a bassa voce. 这里需要小声说话。"
            ]
          }
        ],
        "q": [
          [
            "Dove si trova la password del Wi-Fi?",
            "Wi-Fi 密码写在哪里？",
            [
              "Sul menu della colazione.",
              "Sulla chiave della camera.",
              "Vicino all'ascensore."
            ],
            1,
            "前台说：la password del Wi-Fi è scritta sulla chiave。"
          ],
          [
            "Che cosa può fare l'ospite dopo le undici l'ultimo giorno?",
            "最后一天十一点退房后，客人可以做什么？",
            [
              "Deve pagare una notte in più.",
              "Può lasciare la valigia al deposito bagagli gratis fino a sera.",
              "Non può entrare in albergo."
            ],
            1,
            "前台说：il deposito bagagli è gratuito fino a sera。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 12,
    "theme": "爱好运动、频率副词与反身动词",
    "textbookRef": "《AZIONE!》Unità 3 & 11 · Abitudini, sport e tempo libero",
    "key": [
      [
        "Di solito mi sveglio alle sette e mi alzo subito.",
        "我通常七点醒来，然后马上起床。"
      ],
      [
        "Prima mi lavo, faccio la doccia e poi mi vesto.",
        "我先洗漱、冲个澡，然后再穿衣服。"
      ],
      [
        "La sera mi rilasso sul divano e mi addormento verso le undici.",
        "晚上我在沙发上放松，十一点左右入睡。"
      ],
      [
        "Vado sempre in palestra e ogni tanto vado a nuotare.",
        "我总是去健身房，偶尔去游泳。"
      ],
      [
        "Raramente guardo la TV, quasi mai vado a letto tardi.",
        "我很少看电视，几乎从不晚睡。"
      ],
      [
        "Nel tempo libero suono la chitarra e gioco a pallavolo.",
        "空闲时间我弹吉他，也打排球。"
      ],
      [
        "D'inverno mi piace tantissimo sciare in montagna.",
        "冬天我超级喜欢去山里滑雪。"
      ],
      [
        "Con gli amici ci divertiamo sempre un sacco!",
        "和朋友们在一起我们总是玩得特别开心！"
      ]
    ],
    "texts": [
      {
        "id": "u12-giornata",
        "title": "La mia giornata tipo: tra studio e relax",
        "zh": "我的典型一天：反身动词与频率",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u12-giornata.m4a",
        "s": [
          [
            "Durante la settimana la mia routine è quasi sempre molto regolare.",
            "工作日里我的作息几乎总是非常规律。"
          ],
          [
            "Di solito mi sveglio alle sette, ma a volte resto nel letto altri cinque minuti!",
            "我通常七点醒来，但有时候还会在床上赖五分钟！"
          ],
          [
            "Poi mi alzo subito, mi lavo la faccia, faccio la doccia e mi pettino.",
            "接着我马上起床，洗脸、冲澡，然后梳头。"
          ],
          [
            "Mi vesto rapidamente, mi metto una maglia comoda e faccio colazione.",
            "我很快穿好衣服，套上一件舒服的毛衣，然后吃早饭。"
          ],
          [
            "Non mi trucco quasi mai la mattina, solo per le feste speciali.",
            "我早上几乎从不化妆，只有特别聚会的时候才化。"
          ],
          [
            "Generalmente studio tutto il giorno e faccio i compiti in biblioteca.",
            "一般来说我一整天都在学习，在图书馆写作业。"
          ],
          [
            "Ogni tanto il pomeriggio mi alleno in palestra per scaricare lo stress.",
            "下午我偶尔去健身房锻炼一下，释放压力。"
          ],
          [
            "La sera torno a casa, mi spoglio dei vestiti pesanti e mi rilasso leggendo un libro.",
            "晚上回家后，我脱掉厚重的衣服，看看书放松一下。"
          ],
          [
            "Raramente vado a dormire dopo mezzanotte: di solito mi addormento già alle undici!",
            "我很少超过午夜才睡：通常十一点我就已经睡着了！"
          ]
        ],
        "notes": [
          {
            "word": "svegliarsi / alzarsi / addormentarsi",
            "pos": "反身动词",
            "zh": "醒来 / 起床 / 入睡",
            "form": "反身代词放在变位动词前：mi, ti, si, ci, vi, si（如 mi sveglio, ti svegli, si sveglia, ci svegliamo, vi svegliate, si svegliano）",
            "usage": "A che ora ti svegli? — Mi sveglio alle sette.（你几点醒？——我七点醒。）"
          },
          {
            "word": "lavarsi / vestirsi / pettinarsi / truccarsi / spogliarsi",
            "pos": "洗漱穿衣反身动词群",
            "zh": "洗漱 / 穿衣 / 梳头 / 化妆 / 脱衣",
            "form": "vestirsi 第三人称单数是 si veste（不是 *si vestisce！注意规则变位）",
            "usage": "Mi lavo le mani e mi vesto.（我洗手然后穿衣服。）"
          },
          {
            "word": "mettersi",
            "pos": "反身动词",
            "zh": "穿上、戴上（某件衣物）",
            "form": "后接具体衣物：mi metto una maglia / mi metto le scarpe",
            "usage": "Fa freddo, mi metto il cappotto!（天冷了，我穿上大衣！）"
          },
          {
            "word": "sempre → quasi sempre → spesso → di solito → a volte / ogni tanto → raramente → quasi mai → mai",
            "pos": "频率副词阶梯",
            "zh": "从 100% 到 0% 的频率词",
            "form": "注意 mai / quasi mai 放动词后时，动词前必须配 non：Non mi trucco quasi mai.",
            "usage": "Vado spesso al cinema, ma non vado mai in discoteca."
          },
          {
            "word": "allenarsi / rilassarsi",
            "pos": "反身动词",
            "zh": "锻炼身体 / 放松自己",
            "form": "mi alleno in palestra；mi rilasso sul divano",
            "usage": "Dopo lo studio mi rilasso ascoltando musica."
          }
        ],
        "patterns": [
          {
            "pattern": "Non + 动词 + mai / quasi mai（双重否定规则）",
            "inText": "Non mi trucco quasi mai la mattina.",
            "explain": "意大利语中，mai（从不）和 quasi mai（几乎从不）放在动词后面时，动词前面必须加上 non！",
            "examples": [
              "Non bevo mai caffè la sera. — 我晚上从不喝咖啡。",
              "Non arrivo quasi mai in ritardo. — 我几乎从不迟到。"
            ]
          }
        ],
        "q": [
          [
            "Qual è la forma corretta alla terza persona singolare di «vestirsi»?",
            "vestirsi 的第三人称单数（lui/lei）正确变位是？",
            [
              "si vestisce",
              "si veste",
              "si vesta"
            ],
            1,
            "vestirsi 是规则 -ire 动词（不加 -isc-），第三人称单数是 si veste。"
          ],
          [
            "Quale frase con «mai» è corretta?",
            "下面哪一句对 mai 的用法正确？",
            [
              "Bevo mai il vino",
              "Non bevo mai il vino",
              "Mai non bevo il vino"
            ],
            1,
            "mai 放动词后时，动词前必须配 non：Non bevo mai il vino."
          ]
        ],
        "g": [
          [
            "svegliarsi / alzarsi / addormentarsi",
            "醒来 / 起床 / 入睡（反身动词）"
          ],
          [
            "lavarsi / vestirsi / pettinarsi / truccarsi / spogliarsi",
            "洗漱 / 穿衣 / 梳头 / 化妆 / 脱衣（洗漱穿衣反身动词群）"
          ],
          [
            "mettersi",
            "穿上、戴上（某件衣物）（反身动词）"
          ],
          [
            "sempre → quasi sempre → spesso → di solito → a volte / ogni tanto → raramente → quasi mai → mai",
            "从 100% 到 0% 的频率词（频率副词阶梯）"
          ],
          [
            "allenarsi / rilassarsi",
            "锻炼身体 / 放松自己（反身动词）"
          ]
        ]
      },
      {
        "id": "u12-sport",
        "title": "Sport, musica e passioni del tempo libero",
        "zh": "运动、音乐与空闲爱好",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u12-sport.m4a",
        "s": [
          [
            "Quando non studiamo, io e i miei amici abbiamo tantissimi hobby diversi.",
            "不学习的时候，我和朋友们有各种各样的爱好。"
          ],
          [
            "A me piace molto ballare: quest'anno mi sono iscritta a un corso di danza moderna!",
            "我非常喜欢跳舞：今年我报名了一个现代舞课程！"
          ],
          [
            "Ogni settimana faccio ginnastica, passeggio al parco e ogni tanto vado a nuotare.",
            "每周我都做体操、去公园散步，偶尔还去游泳。"
          ],
          [
            "Il mio amico Luca invece adora lo sport di squadra: gioca a calcio e a pallacanestro.",
            "而我的朋友卢卡热爱团队运动：他踢足球，也打篮球。"
          ],
          [
            "La domenica mattina giochiamo spesso a pallavolo tutti insieme e ci divertiamo un sacco!",
            "周日早上我们经常大家一起打排球，玩得超级开心！"
          ],
          [
            "D'inverno, quando c'è la neve in montagna, ci piace tantissimo andare a sciare.",
            "冬天山里下雪的时候，我们特别喜欢去滑雪。"
          ],
          [
            "Sara non ama molto lo sport, però suona benissimo la chitarra e canta con noi.",
            "萨拉不太爱运动，但她吉他弹得特别棒，还会和我们一起唱歌。"
          ],
          [
            "Il venerdì sera andiamo spesso al cinema oppure ascoltiamo musica a casa.",
            "周五晚上我们经常去看电影，或者在家听音乐。"
          ],
          [
            "Avere un hobby rende la vita all'università molto più allegra e ricca!",
            "拥有一个兴趣爱好会让大学生活变得快乐充实得多！"
          ]
        ],
        "notes": [
          {
            "word": "giocare a + 球类/游戏",
            "pos": "运动动词搭配",
            "zh": "打……球、玩……游戏",
            "form": "球类前固定用介词 a（不加冠词）：giocare a calcio / a pallavolo / a pallacanestro",
            "usage": "Giochi a pallavolo?（你打排球吗？）"
          },
          {
            "word": "suonare + 定冠词 + 乐器",
            "pos": "乐器动词搭配",
            "zh": "演奏（某种乐器）",
            "form": "乐器前必须加定冠词：suonare la chitarra, suonare il pianoforte（绝不用 giocare！）",
            "usage": "Sara suona la chitarra molto bene."
          },
          {
            "word": "iscriversi a",
            "pos": "反身动词",
            "zh": "报名参加、注册加入",
            "form": "mi iscrivo / ti iscrivi / si iscrive；过去时用 essere：mi sono iscritto/a",
            "usage": "Mi iscrivo a un corso di danza.（我报名一个舞蹈班。）"
          },
          {
            "word": "divertirsi",
            "pos": "反身动词",
            "zh": "玩得开心、过得愉快",
            "form": "mi diverto / ti diverti / si diverte / ci divertiamo",
            "usage": "Con gli amici ci divertiamo sempre!（和朋友一起我们总是很开心！）"
          },
          {
            "word": "sciare / nuotare / ballare / passeggiare",
            "pos": "休闲动词群",
            "zh": "滑雪 / 游泳 / 跳舞 / 散步",
            "form": "常与 andare a 连用：andare a sciare, andare a nuotare, andare a ballare",
            "usage": "D'inverno andiamo a sciare!（冬天我们去滑雪！）"
          }
        ],
        "patterns": [
          {
            "pattern": "giocare a + 球类 vs suonare il/la + 乐器 vs fare + 运动项目",
            "inText": "gioca a calcio e a pallacanestro ... suona benissimo la chitarra ... faccio ginnastica",
            "explain": "英语都用 play，但意大利语严格区分：球类用 giocare a，乐器用 suonare + 冠词，体操/瑜伽/散步类用 fare（fare ginnastica, fare sport）。",
            "examples": [
              "Gioco a calcio la domenica. — 我周日踢足球。",
              "Suono il pianoforte da cinque anni. — 我弹钢琴五年了。"
            ]
          }
        ],
        "q": [
          [
            "Quale verbo si usa per gli strumenti musicali come la chitarra?",
            "“弹吉他”这类演奏乐器的动作要用哪个动词？",
            [
              "giocare",
              "suonare",
              "fare"
            ],
            1,
            "演奏乐器必须用 suonare + 定冠词 + 乐器（suonare la chitarra）。"
          ],
          [
            "Che cosa fa Luca nel tempo libero?",
            "卢卡空闲时间做什么运动？",
            [
              "Nuota e scia",
              "Gioca a calcio e a pallacanestro",
              "Suona la chitarra"
            ],
            1,
            "文中说 gioca a calcio e a pallacanestro."
          ]
        ],
        "g": [
          [
            "giocare a + 球类/游戏",
            "打……球、玩……游戏（运动动词搭配）"
          ],
          [
            "suonare + 定冠词 + 乐器",
            "演奏（某种乐器）（乐器动词搭配）"
          ],
          [
            "iscriversi a",
            "报名参加、注册加入（反身动词）"
          ],
          [
            "divertirsi",
            "玩得开心、过得愉快（反身动词）"
          ],
          [
            "sciare / nuotare / ballare / passeggiare",
            "滑雪 / 游泳 / 跳舞 / 散步（休闲动词群）"
          ]
        ]
      },
      {
        "id": "u12-palestra",
        "title": "Tempo libero, danza e buone abitudini",
        "zh": "课余爱好、现代舞与健康作息",
        "kind": "拓展精读",
        "level": "A2",
        "audio": "audio/r/u12-palestra.m4a",
        "s": [
          [
            "Durante la settimana mi sveglio quasi sempre alle sette e mi alzo subito.",
            "工作日我几乎总是七点醒来，然后马上起床。"
          ],
          [
            "Mi lavo la faccia, mi vesto velocemente e preparo una colazione leggera.",
            "我洗脸、迅速穿好衣服，准备一份清淡的早餐。"
          ],
          [
            "Non salto mai la colazione perché mi serve energia per le lezioni del mattino.",
            "我从不跳过早餐，因为上午上课需要能量。"
          ],
          [
            "Due volte alla settimana, il martedì e il giovedì sera, mi alleno al club di danza moderna dell'università.",
            "每周两次，周二和周四晚上，我在学校的现代舞社团训练。"
          ],
          [
            "Prima di ballare ci riscaldiamo per quindici minuti e ascoltiamo musica ritmata.",
            "跳舞前我们热身十五分钟，听着有节奏感的音乐。"
          ],
          [
            "Mi diverto moltissimo con i miei amici e dimentico subito lo stress degli esami.",
            "我和朋友们玩得非常开心，立刻忘掉考试压力。"
          ],
          [
            "Nel tempo libero mi piace anche passeggiare al parco, ascoltare musica o suonare un po' la chitarra.",
            "空闲时间我也喜欢去公园散步、听音乐或者弹一会儿吉他。"
          ],
          [
            "In inverno invece vado spesso a sciare in montagna con i miei compagni di casa.",
            "而到了冬天，我经常和室友们一起去山上滑雪。"
          ],
          [
            "La sera mi rilasso con una tisana calda e di solito mi addormento prima di mezzanotte.",
            "晚上我喝杯热草本茶放松一下，通常午夜前就能入睡。"
          ]
        ],
        "notes": [
          {
            "word": "mi sveglio / mi alzo",
            "pos": "反身动词",
            "zh": "我醒来 / 我起床",
            "form": "svegliarsi / alzarsi，代词 mi/ti/si/ci/vi/si 放动词前",
            "usage": "Mi sveglio alle sette ma mi alzo alle sette e un quarto."
          },
          {
            "word": "mi lavo la faccia",
            "pos": "反身+身体部位",
            "zh": "我洗脸",
            "form": "反身动词后身体部位用定冠词（不用 mio/mia）",
            "usage": "mi lavo i denti 我刷牙；mi pettino i capelli 我梳头"
          },
          {
            "word": "mi alleno",
            "pos": "反身动词",
            "zh": "我训练/锻炼",
            "form": "allenarsi（io mi alleno, noi ci alleniamo）",
            "usage": "mi alleno tre volte alla settimana 我每周锻炼三次"
          },
          {
            "word": "suonare la chitarra",
            "pos": "动词搭配",
            "zh": "弹吉他",
            "form": "乐器用 suonare + 定冠词；球类用 giocare a + 运动",
            "usage": "suonare il pianoforte 弹钢琴；giocare a tennis 打网球"
          },
          {
            "word": "andare a sciare",
            "pos": "动词+a+原形",
            "zh": "去滑雪",
            "form": "andare a + 运动原形",
            "usage": "andare a correre 去跑步；andare a nuotare 去游泳"
          },
          {
            "word": "mi addormento",
            "pos": "反身动词",
            "zh": "我入睡",
            "form": "addormentarsi（注意和 dormire 睡觉区分：前者是「睡着」的瞬间）",
            "usage": "Mi addormento sempre subito. 我总是倒头就睡。"
          }
        ],
        "patterns": [
          {
            "pattern": "反身动词完整链条：svegliarsi → alzarsi → lavarsi → vestirsi → allenarsi → rilassarsi → addormentarsi",
            "inText": "Mi sveglio alle sette, mi alzo subito, mi lavo la faccia e mi vesto velocemente.",
            "explain": "口语考试必考题「描述你的一天（Descrivi la tua giornata tipo）」，用好这一串反身动词立刻拿高分！",
            "examples": [
              "A che ora ti svegli la domenica? 你周日几点醒？",
              "La sera ci rilassiamo sul divano. 晚上我们在沙发上放松。"
            ]
          },
          {
            "pattern": "频率副词与表达：sempre / di solito / spesso / qualche volta / raramente / non… mai",
            "inText": "Non salto mai la colazione. / Due volte alla settimana mi alleno.",
            "explain": "注意否定词 mai 放在动词后时，动词前必须加 non（双重否定：Non vado mai…）。",
            "examples": [
              "Di solito studio in biblioteca. 我通常在图书馆学习。",
              "Non bevo mai caffè dopo cena. 我晚饭后从不喝咖啡。"
            ]
          },
          {
            "pattern": "suonare + 乐器 vs giocare a + 球类运动",
            "inText": "Mi piace suonare un po' la chitarra.",
            "explain": "中文都说「玩/弹/打」，但意大利语严格区分：演奏乐器用 suonare，打球/玩游戏用 giocare a。",
            "examples": [
              "Gioco a calcio con gli amici. 我和朋友踢足球。",
              "Suono il violino da cinque anni. 我拉小提琴五年了。"
            ]
          }
        ],
        "q": [
          [
            "Quante volte alla settimana si allena al club di danza moderna?",
            "他每周在现代舞社团训练几次？",
            [
              "Ogni giorno.",
              "Due volte alla settimana, il martedì e il giovedì sera.",
              "Solo la domenica."
            ],
            1,
            "文中说：Due volte alla settimana, il martedì e il giovedì sera, mi alleno al club di danza moderna。"
          ],
          [
            "Che cosa fa in inverno nel tempo libero?",
            "冬天空闲时间他做什么？",
            [
              "Va al mare.",
              "Va spesso a sciare in montagna con i compagni di casa.",
              "Resta sempre in camera."
            ],
            1,
            "文中说：In inverno invece vado spesso a sciare in montagna con i miei compagni di casa。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 13,
    "theme": "近过去时（passato prossimo）、助动词 avere/essere 与分词配合",
    "textbookRef": "《AZIONE!》Unità 8 · Dove hai studiato? / Cosa avete fatto oggi?",
    "key": [
      [
        "Che cosa hai fatto ieri? — Sono andata in centro con le amiche.",
        "你昨天做了什么？——我和朋友们去了市中心。"
      ],
      [
        "Mi sono laureato oggi a Bologna con centodieci e lode!",
        "我今天在博洛尼亚以 110 分满分的优异成绩毕业了！"
      ],
      [
        "Abbiamo visitato due chiese e abbiamo mangiato una pizza buonissima.",
        "我们参观了两座教堂，还吃了一顿超好吃的披萨。"
      ],
      [
        "Siete già stati a Roma? — Sì, ci siamo andati due anni fa!",
        "你们去过罗马了吗？——去过，我们两年前去过！"
      ],
      [
        "Ho letto un libro interessante e ho scritto una lunga lettera.",
        "我读了一本有趣的书，还写了一封长信。"
      ],
      [
        "Stamattina mi sono svegliata presto e ho bevuto un caffè.",
        "今天早上我很早就醒了，还喝了一杯咖啡。"
      ],
      [
        "Dove sei nata? — Sono nata a Shanghai.",
        "你在哪里出生的？——我出生在上海。"
      ],
      [
        "Ieri sera siamo rimasti a casa perché ha piovuto tanto.",
        "昨晚我们待在家里，因为下了很大的雨。"
      ]
    ],
    "texts": [
      {
        "id": "u13-bologna",
        "title": "Che cosa hai fatto oggi? Festa di laurea a Bologna!",
        "zh": "你今天做了什么？博洛尼亚的毕业派对！",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u13-bologna.m4a",
        "s": [
          [
            "«Ciao Lorenzo! Ti sei laureato oggi? Com'è andata?» chiede l'intervistatore in Piazza Verdi.",
            "“嗨洛伦佐！你今天毕业了吗？顺利吗？”记者在威尔第广场问。"
          ],
          [
            "«Sì, mi sono laureato stamattina con centodieci e lode! È andata benissimo!»",
            "“对，我今天上午以 110 分满分毕业了！超级顺利！”"
          ],
          [
            "«Complimenti! Hai studiato sempre qui a Bologna?»",
            "“恭喜你！你一直都是在博洛尼亚读书的吗？”"
          ],
          [
            "«Sì, sono nato a Piacenza, ma tre anni fa sono venuto a Bologna per l'università.»",
            "“是的，我出生在皮亚琴察，但三年前我来博洛尼亚上大学。”"
          ],
          [
            "«E adesso come avete festeggiato?»",
            "“那你们现在怎么庆祝的？”"
          ],
          [
            "«Dopo la discussione siamo usciti dall'università e siamo venuti subito qui in piazza.»",
            "“答辩结束后我们走出大学，马上就来到这广场了。”"
          ],
          [
            "«Le mie coinquiline hanno preparato degli scherzi divertenti e i miei amici sono arrivati da lontano.»",
            "“我的女室友们准备了好玩的恶作剧，我的朋友们也大老远赶过来了。”"
          ],
          [
            "«Abbiamo riso tantissimo, abbiamo bevuto un aperitivo e abbiamo fatto tante foto insieme.»",
            "“我们笑得特别开心，喝了开胃酒，还一起拍了好多照片。”"
          ],
          [
            "«È stata una giornata davvero indimenticabile: non la dimenticherò mai!»",
            "“真是令人难忘的一天：我永远都不会忘记！”"
          ]
        ],
        "notes": [
          {
            "word": "mi sono laureato / siamo usciti / sono venuto",
            "pos": "essere 助动词类",
            "zh": "反身动词与移动/状态变化动词用 essere",
            "form": "用 essere 作助动词时，过去分词必须跟主语做性数配合！男单 -o，女单 -a，男复/混合 -i，全女复 -e",
            "usage": "Sono andato (男) / Sono andata (女) / Siamo andati (混合) / Siamo andate (全女)"
          },
          {
            "word": "hai studiato / hanno preparato / abbiamo fatto",
            "pos": "avere 助动词类",
            "zh": "大多数及物动词用 avere",
            "form": "用 avere 作助动词时，普通句子里过去分词永远保持 -o 不变！",
            "usage": "Ho mangiato la pasta / Abbiamo bevuto un caffè / Hanno visto un film."
          },
          {
            "word": "è stata",
            "pos": "essere 的过去时",
            "zh": "曾经是（stare 与 essere 共用过去分词 stato）",
            "form": "sono stato/a, sei stato/a, è stato/a, siamo stati/e, siete stati/e, sono stati/e",
            "usage": "È stata una bella giornata!（真是美好的一天！）"
          },
          {
            "word": "fatto / riso / bevuto",
            "pos": "不规则过去分词",
            "zh": "fare→fatto / ridere→riso / bere→bevuto",
            "form": "高频不规则分词必背：fare→fatto, dire→detto, vedere→visto, prendere→preso, aprire→aperto, chiudere→chiuso, leggere→letto, scrivere→scritto",
            "usage": "Che cosa hai fatto? — Ho letto e ho scritto."
          },
          {
            "word": "nato",
            "pos": "不规则过去分词",
            "zh": "出生（nascere→nato，用 essere）",
            "form": "同组状态变化词（全用 essere）：nascere(nato), morire(morto), diventare(diventato), crescere(cresciuto), rimanere(rimasto)",
            "usage": "Dove sei nata? — Sono nata a Shanghai.（你出生在哪？——上海。）"
          },
          {
            "word": "tre anni fa",
            "pos": "过去时间状语",
            "zh": "三年前（时间 + fa）",
            "form": "fa 永远放在时间后面：due giorni fa（两天前）, un mese fa（一个月前）",
            "usage": "Sono venuta in Italia due anni fa.（我两年前来意大利的。）"
          }
        ],
        "patterns": [
          {
            "pattern": "Passato prossimo 助动词二选一：avere（不配合）vs essere（必须配合）",
            "inText": "mi sono laureato / siamo usciti / sono arrivati vs hanno preparato / abbiamo bevuto / abbiamo fatto",
            "explain": "快速判断口诀：① 反身动词一律用 essere；② 移动起点/终点（andare, venire, uscire, entrare, partire, arrivare, tornare, salire, scendere）与状态变化（nascere, diventare, rimanere, restare, essere, stare）用 essere 且分词配合主语性数；③ 其余大部分动作（吃、喝、看、做、买、学）用 avere。",
            "examples": [
              "Ieri sono andata a casa e ho cucinato la cena. — 昨天我回家做了晚饭。"
            ]
          }
        ],
        "q": [
          [
            "Quale frase è corretta per una ragazza che parla di sé?",
            "如果是一位女生说“我昨天去了米兰”，哪一句正确？",
            [
              "Ieri ho andato a Milano",
              "Ieri sono andato a Milano",
              "Ieri sono andata a Milano"
            ],
            2,
            "andare 用 essere 作助动词，女性单数主语分词必须配合为 andata。"
          ],
          [
            "Qual è il participio passato di «bere»?",
            "动词 bere（喝）的过去分词是？",
            [
              "beruto",
              "bevuto",
              "bevetto"
            ],
            1,
            "bere 的不规则过去分词是 bevuto（abbiamo bevuto）。"
          ]
        ],
        "g": [
          [
            "mi sono laureato / siamo usciti / sono venuto",
            "反身动词与移动/状态变化动词用 essere（essere 助动词类）"
          ],
          [
            "hai studiato / hanno preparato / abbiamo fatto",
            "大多数及物动词用 avere（avere 助动词类）"
          ],
          [
            "è stata",
            "曾经是（stare 与 essere 共用过去分词 stato）（essere 的过去时）"
          ],
          [
            "fatto / riso / bevuto",
            "fare→fatto / ridere→riso / bere→bevuto（不规则过去分词）"
          ],
          [
            "nato",
            "出生（nascere→nato，用 essere）（不规则过去分词）"
          ],
          [
            "tre anni fa",
            "三年前（时间 + fa）（过去时间状语）"
          ]
        ]
      },
      {
        "id": "u13-weekend",
        "title": "Un weekend tra pioggia, libri e vecchi amici",
        "zh": "一个有雨、有书、有老友的周末",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u13-weekend.m4a",
        "s": [
          [
            "Ieri mattina mi sono svegliata tardi perché durante la notte ho dormito benissimo.",
            "昨天早上我醒得很晚，因为夜里我睡得特别香。"
          ],
          [
            "Quando ho aperto la finestra, ho visto il cielo grigio e ho capito che pioveva.",
            "当我推开窗户，看到灰蒙蒙的天空，我就知道在下雨了。"
          ],
          [
            "Per questo sono rimasta in casa fino a mezzogiorno: ho letto metà romanzo e ho scritto una lettera.",
            "因此我一直待在家里到中午：读了半本小说，还写了一封信。"
          ],
          [
            "Nel pomeriggio il tempo è migliorato, così ho preso l'ombrello e sono uscita.",
            "下午天气好转了，于是我拿上雨伞出了门。"
          ],
          [
            "Sono salita sull'autobus e sono scesa in centro per incontrare due vecchi amici.",
            "我上了公交车，在市中心下车去见两位老朋友。"
          ],
          [
            "Non li vedevo da due anni! Siamo entrati nel nostro bar preferito e abbiamo chiacchierato per ore.",
            "我已经两年没见他们了！我们走进最喜欢的咖啡馆，聊了好几个小时。"
          ],
          [
            "Mi hanno detto che in questi anni sono cresciuti molto e uno è diventato architetto.",
            "他们告诉我这几年大家都成长了很多，其中一位成了建筑师。"
          ],
          [
            "Alle otto sono rientrata a casa, ho chiuso la porta e ho pensato: che bel weekend ho avuto!",
            "八点我回到家，关上门心想：我度过了多么美好的一个周末啊！"
          ]
        ],
        "notes": [
          {
            "word": "ho aperto / ho chiuso",
            "pos": "不规则过去分词",
            "zh": "打开（aprire→aperto）/ 关闭（chiudere→chiuso）",
            "form": "配 avere：ho aperto la finestra / ho chiuso la porta",
            "usage": "Hai chiuso la porta?（你关门了吗？）"
          },
          {
            "word": "sono rimasta",
            "pos": "不规则过去分词 + essere",
            "zh": "停留、待在（rimanere→rimasto，用 essere）",
            "form": "阴单 rimasta，阳单 rimasto，复数 rimasti/rimaste",
            "usage": "Siamo rimasti a casa tutto il giorno.（我们一整天都待在家里。）"
          },
          {
            "word": "sono salita / sono scesa / sono entrata / sono rientrata",
            "pos": "移动动词过去时",
            "zh": "上了车 / 下了车 / 进去了 / 回到家了",
            "form": "这四个常用移动动词全部用 essere + 性数配合！scendere 的分词是不规则的 sceso",
            "usage": "È sceso alla stazione centrale.（他在中央车站下车了。）"
          },
          {
            "word": "ho avuto",
            "pos": "avere 的过去时",
            "zh": "曾经有过（avere→avuto，助动词也是 avere！）",
            "form": "注意区分：avere 用 avere 作助动词（ho avuto），essere 用 essere 作助动词（sono stato/a）",
            "usage": "Ho avuto un'ottima idea!（我刚才有个绝妙的主意！）"
          },
          {
            "word": "detto / preso / visto / letto / scritto",
            "pos": "五大高频不规则分词",
            "zh": "说 / 拿 / 看 / 读 / 写",
            "form": "dire→detto, prendere→preso, vedere→visto, leggere→letto, scrivere→scritto",
            "usage": "Che cosa ti hanno detto?（他们跟你说什么了？）"
          }
        ],
        "patterns": [
          {
            "pattern": "Per questo + 结果句 / così + 结果句",
            "inText": "Per questo sono rimasta in casa ... così ho preso l'ombrello e sono uscita.",
            "explain": "串联过去发生的一连串事件时，用 Per questo（因此）和 così（于是/所以）让叙述非常流畅自然。",
            "examples": [
              "Ero stanca, per questo sono andata a letto presto. — 我很累，因此很早就睡了。"
            ]
          }
        ],
        "q": [
          [
            "Qual è il passato prossimo di «rimanere» per un soggetto femminile singolare?",
            "女生说“我留在了家里”应该怎么说？",
            [
              "Ho rimasta a casa",
              "Sono rimasta a casa",
              "Sono rimasto a casa"
            ],
            1,
            "rimanere 用 essere 作助动词，女性单数分词配合为 rimasta。"
          ],
          [
            "Quale coppia verbo → participio passato è corretta?",
            "下面哪一组“动词→过去分词”完全正确？",
            [
              "aprire→aprito, chiudere→chiuduto",
              "aprire→aperto, chiudere→chiuso",
              "aprire→apreso, chiudere→chiusito"
            ],
            1,
            "aprire→aperto，chiudere→chiuso。"
          ]
        ],
        "g": [
          [
            "ho aperto / ho chiuso",
            "打开（aprire→aperto）/ 关闭（chiudere→chiuso）（不规则过去分词）"
          ],
          [
            "sono rimasta",
            "停留、待在（rimanere→rimasto，用 essere）（不规则过去分词 + essere）"
          ],
          [
            "sono salita / sono scesa / sono entrata / sono rientrata",
            "上了车 / 下了车 / 进去了 / 回到家了（移动动词过去时）"
          ],
          [
            "ho avuto",
            "曾经有过（avere→avuto，助动词也是 avere！）（avere 的过去时）"
          ],
          [
            "detto / preso / visto / letto / scritto",
            "说 / 拿 / 看 / 读 / 写（五大高频不规则分词）"
          ]
        ]
      },
      {
        "id": "u13-gita",
        "title": "Una gita indimenticabile sul lago di Garda",
        "zh": "加尔达湖难忘的一日游（近过去时实战）",
        "kind": "拓展精读",
        "level": "A2",
        "audio": "audio/r/u13-gita.m4a",
        "s": [
          [
            "Domenica scorsa sono andato sul lago di Garda con i miei due coinquilini.",
            "上周日我和我的两个室友去了加尔达湖。"
          ],
          [
            "Ci siamo alzati prestissimo, alle sei e mezzo, e abbiamo preso il treno da Milano Centrale.",
            "我们起得超级早，六点半就起床了，从米兰中央车站坐火车出发。"
          ],
          [
            "Siamo arrivati a Desenzano verso le otto e abbiamo fatto colazione vista lago.",
            "我们八点左右到了代森扎诺，边看湖景边吃了早餐。"
          ],
          [
            "Poi siamo saliti su un battello e siamo andati fino a Sirmione.",
            "接着我们登上一艘游船，一直坐到了西尔米奥奈。"
          ],
          [
            "Lì abbiamo visitato il castello antico, abbiamo scattato tantissime foto e abbiamo camminato nel centro storico.",
            "在那里我们参观了古老的城堡，拍了好多照片，还在历史老城里散步。"
          ],
          [
            "A pranzo ho mangiato del pesce di lago e ho bevuto un bicchiere di vino bianco locale.",
            "午饭我吃了湖鱼，喝了一杯当地白葡萄酒。"
          ],
          [
            "Nel pomeriggio il cielo si è chiuso un po', ma per fortuna non ha piovuto.",
            "下午天有点阴了，不过幸好没有下雨。"
          ],
          [
            "Prima di tornare abbiamo comprato un gelato artigianale e ci siamo seduti sulla riva.",
            "回去前我们买了手工冰淇淋，坐在湖岸边。"
          ],
          [
            "Siamo tornati a Milano stanchi ma felicissimi: ci siamo divertiti davvero tanto!",
            "我们回到米兰时又累又开心：我们真的玩得太尽兴了！"
          ]
        ],
        "notes": [
          {
            "word": "ci siamo alzati / ci siamo divertiti",
            "pos": "反身近过去时",
            "zh": "我们起床了 / 我们玩得很开心",
            "form": "所有反身动词近过去时一律用 essere，且过去分词必须与主语性数配合",
            "usage": "Maria si è alzata presto. / Noi ci siamo divertiti."
          },
          {
            "word": "siamo saliti",
            "pos": "essere 助动词",
            "zh": "我们登上了/上车了",
            "form": "salire / scendere / andare / venire / arrivare / tornare 均用 essere",
            "usage": "Sono salito sul treno. 我上了火车。"
          },
          {
            "word": "abbiamo fatto / ho bevuto",
            "pos": "不规则过去分词",
            "zh": "我们做了 / 我喝了",
            "form": "fare → fatto；bere → bevuto（高频不规则，必背！）",
            "usage": "Ho fatto colazione. / Ho bevuto un caffè."
          },
          {
            "word": "scattato",
            "pos": "规则过去分词",
            "zh": "拍（照）",
            "form": "scattare foto = 拍照（比 fare foto 更地道）",
            "usage": "Abbiamo scattato tante foto. 我们拍了很多照片。"
          },
          {
            "word": "si è chiuso",
            "pos": "反身近过去时",
            "zh": "（天）阴下来了",
            "form": "chiudere → chiuso（不规则过去分词）",
            "usage": "Ho chiuso la porta. / Il cielo si è chiuso."
          },
          {
            "word": "per fortuna",
            "pos": "口语副词短语",
            "zh": "幸好；幸运的是",
            "form": "叙述过去经历时极好用的连接词",
            "usage": "Per fortuna non ha piovuto! 幸好没下雨！"
          }
        ],
        "patterns": [
          {
            "pattern": "avere（不配合）vs essere（必须性数配合）",
            "inText": "Siamo arrivati a Desenzano e abbiamo fatto colazione. / Siamo tornati stanchi ma felicissimi.",
            "explain": "近过去时最大考点：用 avere 时分词默认 -o（abbiamo visitato）；用 essere（位移/状态变化/反身动词）时分词必须随主语变 -o/-a/-i/-e！",
            "examples": [
              "Giulia è andata a Roma. 朱莉娅去了罗马。",
              "I ragazzi sono usciti presto. 男孩子们早早出门了。"
            ]
          },
          {
            "pattern": "反身动词近过去时 = 反身代词 + essere + 配合分词",
            "inText": "Ci siamo alzati prestissimo e ci siamo seduti sulla riva.",
            "explain": "口语考试里 90% 的学生会漏掉反身动词的 essere 或忘了分词配合，记住「反身必用 essere」！",
            "examples": [
              "Mi sono svegliato alle otto. 我八点醒的。",
              "Ti sei divertita alla festa? 你在派对上玩得开心吗？"
            ]
          },
          {
            "pattern": "高频不规则过去分词记忆组",
            "inText": "abbiamo preso (prendere) / abbiamo fatto (fare) / ho bevuto (bere) / si è chiuso (chiudere)",
            "explain": "口语高频不规则分词必须脱口而出：fare→fatto, dire→detto, leggere→letto, scrivere→scritto, vedere→visto, aprire→aperto, prendere→preso, mettere→messo, venire→venuto, essere→stato。",
            "examples": [
              "Ho letto un bel libro. 我读了一本好书。",
              "Ho visto i miei amici. 我见了我的朋友们。"
            ]
          }
        ],
        "q": [
          [
            "Come sono arrivati a Sirmione da Desenzano?",
            "他们是怎么从代森扎诺去西尔米奥奈的？",
            [
              "In autobus.",
              "Con un battello sul lago.",
              "A piedi."
            ],
            1,
            "文中说：siamo saliti su un battello e siamo andati fino a Sirmione。"
          ],
          [
            "Ha piovuto nel pomeriggio durante la gita?",
            "郊游那天下午下雨了吗？",
            [
              "Sì, ha piovuto forte.",
              "No, il cielo si è chiuso un po' ma per fortuna non ha piovuto.",
              "Ha nevicato."
            ],
            1,
            "文中说：il cielo si è chiuso un po', ma per fortuna non ha piovuto。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 14,
    "theme": "简单将来时（futuro semplice：andrò / sarò / avrò 与将来计划）",
    "textbookRef": "《AZIONE!》Unità 11 & 15 · Progetti per il futuro",
    "key": [
      [
        "Domani andrò in biblioteca a studiare.",
        "明天我将去图书馆学习。"
      ],
      [
        "L'anno prossimo sarò ancora a Milano.",
        "明年我还会待在米兰。"
      ],
      [
        "Tra un mese avrò finalmente più tempo libero.",
        "一个月后我终于会有更多空闲时间。"
      ],
      [
        "Dopodomani andremo insieme al lago di Como.",
        "后天我们将一起去科莫湖。"
      ],
      [
        "Quando finirai l'università, che lavoro farai?",
        "你大学毕业后打算做什么工作？"
      ],
      [
        "Sarà sicuramente un viaggio bellissimo!",
        "那一定会是一次超棒的旅行！"
      ],
      [
        "Avrete tempo per bere un caffè domani?",
        "你们明天有时间喝杯咖啡吗？"
      ],
      [
        "I miei genitori verranno a trovarmi in primavera.",
        "我父母春天会来看我。"
      ]
    ],
    "texts": [
      {
        "id": "u14-progetti",
        "title": "I miei progetti per l'anno prossimo",
        "zh": "我明年的计划与展望",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u14-progetti.m4a",
        "s": [
          [
            "Tra pochi mesi comincerà un nuovo anno e ho già tanti progetti chiari.",
            "再过几个月新的一年就要开始了，我已经有了很多清晰的计划。"
          ],
          [
            "Prima di tutto, a gennaio avrò due esami importanti all'università.",
            "首先，一月份我在大学将有两门重要考试。"
          ],
          [
            "Non sarà facilissimo, ma studierò ogni giorno e sono sicura che andrà bene!",
            "这不会特别轻松，但我会每天学习，我相信一切都会顺利的！"
          ],
          [
            "In primavera andrò a visitare Firenze e Venezia con le mie due amiche.",
            "春天我将和我的两位好朋友去游览佛罗伦萨和威尼斯。"
          ],
          [
            "Insieme andremo nei musei, cammineremo lungo i canali e faremo tante foto.",
            "我们一起逛博物馆、沿着运河散步，还会拍很多照片。"
          ],
          [
            "L'estate prossima invece avrò un periodo libero: tornerò in Cina per abbracciare la mia famiglia.",
            "而明年夏天我将有一段空闲期：我会回中国拥抱我的家人。"
          ],
          [
            "I miei genitori saranno felicissimi di sentirmi parlare italiano con sicurezza.",
            "我父母听到我自信地说意大利语，一定会非常开心。"
          ],
          [
            "Poi a settembre sarò di nuovo a Milano e comincerò un nuovo capitolo della mia vita!",
            "然后九月我又会回到米兰，开启人生的新篇章！"
          ]
        ],
        "notes": [
          {
            "word": "andrò / andrà / andremo",
            "pos": "andare 将来时",
            "zh": "我将去 / 将会…… / 我们将去",
            "form": "全人称：andrò, andrai, andrà, andremo, andrete, andranno（注意中间省去 a！）",
            "usage": "Andrà tutto bene!（一切都会好起来的！）"
          },
          {
            "word": "sarò / sarà / saranno",
            "pos": "essere 将来时",
            "zh": "我将是 / 将在",
            "form": "全人称：sarò, sarai, sarà, saremo, sarete, saranno（完全不规则词干 sar-）",
            "usage": "Sarà una festa bellissima!（那一定会是场超棒的派对！）"
          },
          {
            "word": "avrò",
            "pos": "avere 将来时",
            "zh": "我将有",
            "form": "全人称：avrò, avrai, avrà, avremo, avrete, avranno（注意省去 e！）",
            "usage": "A gennaio avrò due esami.（一月我将有两场考试。）"
          },
          {
            "word": "studierò / tornerò / comincerò",
            "pos": "规则 -are 将来时",
            "zh": "我将学习 / 我将回去 / 我将开始",
            "form": "-are 动词变将来时先把 a 变成 e，再加词尾 -rò, -rai, -rà, -remo, -rete, -ranno（-ciare/-giare 去掉不发音的 i：comincerò）",
            "usage": "Parlerò italiano ogni giorno.（我将每天说意大利语。）"
          },
          {
            "word": "l'anno prossimo / l'estate prossima",
            "pos": "将来时间状语",
            "zh": "明年 / 明年夏天",
            "form": "prossimo/a 按名词变性数，放名词前后均可：la settimana prossima（下周）",
            "usage": "Il mese prossimo andrò a Roma.（下个月我将去罗马。）"
          }
        ],
        "patterns": [
          {
            "pattern": "三大核心将来时：andrò / sarò / avrò 全人称规律",
            "inText": "avrò due esami / Non sarà facilissimo / andrò a visitare / andremo nei musei / saranno felicissimi / sarò di nuovo a Milano",
            "explain": "只要记住词干（andr-, sar-, avr-），所有动词的将来时词尾都完全一模一样：-ò, -ai, -à, -emo, -ete, -anno！（注意 io 和 lui/lei 词尾有重音符号！）",
            "examples": [
              "Domani sarai a casa? — 你明天会在家吗？",
              "Avrete tempo sabato? — 你们周六会有时间吗？"
            ]
          }
        ],
        "q": [
          [
            "Qual è la forma del futuro semplice di «essere» per «loro»?",
            "essere（是/在）的 loro 将来时形式是？",
            [
              "saranno",
              "saremmo",
              "siano"
            ],
            0,
            "essere 将来时：sarò, sarai, sarà, saremo, sarete, saranno。"
          ],
          [
            "Qual è il futuro semplice di «andare» per «noi»?",
            "andare 的 noi 将来时形式是？",
            [
              "andaremo",
              "andremo",
              "anderemo"
            ],
            1,
            "andare 将来时省略词干里的 a：andrò, andrai, andrà, andremo, andrete, andranno。"
          ]
        ],
        "g": [
          [
            "andrò / andrà / andremo",
            "我将去 / 将会…… / 我们将去（andare 将来时）"
          ],
          [
            "sarò / sarà / saranno",
            "我将是 / 将在（essere 将来时）"
          ],
          [
            "avrò",
            "我将有（avere 将来时）"
          ],
          [
            "studierò / tornerò / comincerò",
            "我将学习 / 我将回去 / 我将开始（规则 -are 将来时）"
          ],
          [
            "l'anno prossimo / l'estate prossima",
            "明年 / 明年夏天（将来时间状语）"
          ]
        ]
      },
      {
        "id": "u14-domani",
        "title": "Domani e dopodomani: un piano perfetto",
        "zh": "明天与后天：一份完美计划",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u14-domani.m4a",
        "s": [
          [
            "«Marco, che cosa farai domani e dopodomani?» chiede Sara al telefono.",
            "“马可，你明天和后天打算做什么？”萨拉在电话里问。"
          ],
          [
            "«Domani mattina andrò in stazione per prendere mio fratello: arriverà da Torino alle dieci.»",
            "“明天早上我将去车站接我哥哥：他十点从都灵到。”"
          ],
          [
            "«Che bello! E dove andrete a pranzo?»",
            "“太好了！那你们去哪儿吃午饭？”"
          ],
          [
            "«Andremo in una piccola trattoria vicino al parco: lì avremo un tavolo all'aperto.»",
            "“我们会去公园附近一家小餐馆：我们在那儿有一张露天桌。”"
          ],
          [
            "«Tuo fratello sarà stanco dopo il viaggio, no?»",
            "“你哥哥坐完车肯定会累吧？”"
          ],
          [
            "«Un po', ma nel pomeriggio si riposerà e la sera saremo pronti per uscire con voi!»",
            "“有一点，不过下午他会休息一下，晚上我们就准备好和你们一起出门啦！”"
          ],
          [
            "«Perfetto! Dopodomani invece io e te avremo lezione fino alle tredici, poi faremo una passeggiata.»",
            "“太好了！至于后天，你和我要上课到一点，然后我们去散个步。”"
          ],
          [
            "«Ottima idea! E tu, avrai bisogno di un passaggio in macchina?» — «No grazie, andrò a piedi!»",
            "“好主意！那你需要我开车顺路接你吗？”——“不用啦谢谢，我走着去！”"
          ]
        ],
        "notes": [
          {
            "word": "dopodomani",
            "pos": "时间副词",
            "zh": "后天",
            "form": "时间轴五连词：l'altro ieri（前天）→ ieri（昨天）→ oggi（今天）→ domani（明天）→ dopodomani（后天）",
            "usage": "Dopodomani partiamo per il mare!（后天我们出发去海边！）"
          },
          {
            "word": "farai / faremo",
            "pos": "fare 将来时",
            "zh": "你将做 / 我们将做",
            "form": "fare 将来时保留 a（不变成 e！）：farò, farai, farà, faremo, farete, faranno",
            "usage": "Che cosa farai questo weekend?（这周末你打算干嘛？）"
          },
          {
            "word": "sarà stanco（推测用法）",
            "pos": "将来时的推测语气",
            "zh": "大概会累吧 / 肯定累了吧",
            "form": "意大利语经常用将来时表示“对现在情况的猜测”（相当于中文“大概/肯定……”）",
            "usage": "Che ore saranno? — Saranno le tre.（现在大概几点了？——大概三点了吧。）"
          },
          {
            "word": "avrai bisogno di",
            "pos": "将来时搭配",
            "zh": "你将需要……",
            "form": "avere bisogno di 的将来时形式",
            "usage": "Se avrai bisogno di aiuto, chiamami!（如果你需要帮忙，给我打电话！）"
          }
        ],
        "patterns": [
          {
            "pattern": "六人称对比：io/tu/lui/noi/voi/loro 的将来时实战",
            "inText": "farai / andrò / arriverà / andrete / andremo / avremo / sarà / saremo / avrai",
            "explain": "通过对话把六个人称的将来时一次性串起来练，特别注意 io (-ò) 和 lui/lei (-à) 末尾重音要读响亮！",
            "examples": [
              "Io andrò, tu andrai, lui andrà, noi andremo, voi andrete, loro andranno."
            ]
          }
        ],
        "q": [
          [
            "Quando arriva il fratello di Marco da Torino?",
            "马可的哥哥什么时候从都灵到？",
            [
              "Oggi alle dieci",
              "Domani alle dieci",
              "Dopodomani alle tredici"
            ],
            1,
            "马可说 Domani mattina andrò in stazione... arriverà da Torino alle dieci."
          ],
          [
            "Qual è il futuro semplice di «fare» per «noi»?",
            "fare 的 noi 将来时形式是？",
            [
              "feremo",
              "faremo",
              "farremo"
            ],
            1,
            "fare、dare、stare 这三个短动词变将来时保留 a：farò / faremo, darò / daremo, starò / staremo。"
          ]
        ],
        "g": [
          [
            "dopodomani",
            "后天（时间副词）"
          ],
          [
            "farai / faremo",
            "你将做 / 我们将做（fare 将来时）"
          ],
          [
            "sarà stanco（推测用法）",
            "大概会累吧 / 肯定累了吧（将来时的推测语气）"
          ],
          [
            "avrai bisogno di",
            "你将需要……（将来时搭配）"
          ]
        ]
      },
      {
        "id": "u14-esame",
        "title": "Piani dopo gli esami e sogni per il futuro",
        "zh": "考完试的计划与未来职业梦想",
        "kind": "口语情景",
        "level": "A2",
        "audio": "audio/r/u14-esame.m4a",
        "s": [
          [
            "Tra un mese finirà questo semestre: che cosa farai dopo gli esami?",
            "一个月后这学期就要结束了：考完试你打算做什么？"
          ],
          [
            "Appena finirò l'ultimo esame orale, partirò subito per un viaggio nel sud Italia.",
            "一考完最后一场口试，我就马上出发去意大利南部旅行。"
          ],
          [
            "Che bello! Dove andrai e con chi viaggerai?",
            "真棒！你打算去哪儿，跟谁一起旅游？"
          ],
          [
            "Andrò in Sicilia con i miei due coinquilini: visiteremo Palermo, Catania e Siracusa.",
            "我会和我的两个室友去西西里：我们会游览巴勒莫、卡塔尼亚和锡拉库萨。"
          ],
          [
            "Sicuramente mangerete benissimo e vedrete un mare splendido!",
            "你们肯定会吃得超好，还会看到绝美的大海！"
          ],
          [
            "Sì, non vedo l'ora! E dopo l'estate tornerai a Shanghai?",
            "是的，我都迫不及待了！那夏天过后你会回上海吗？"
          ],
          [
            "Sì, a settembre finirò lo scambio alla Bocconi e tornerò in Cina.",
            "是的，九月我就结束在博科尼的交换，回中国。"
          ],
          [
            "E per il lavoro, che cosa vorrai fare in futuro?",
            "那工作方面，你未来想做什么？"
          ],
          [
            "Cercherò un lavoro come product manager nel settore dell'intelligenza artificiale.",
            "我会找一份人工智能领域的产品经理工作。"
          ],
          [
            "Sarà una sfida impegnativa, ma sono sicuro che avrai grande successo!",
            "这会是一个充满挑战的目标，但我相信你一定会大获成功的！"
          ]
        ],
        "notes": [
          {
            "word": "appena + 将来时",
            "pos": "时间连词",
            "zh": "一……就……",
            "form": "意大利语中「一……就……」主从句都用将来时（不像英语从句用现在时）",
            "usage": "Appena arriverò, ti chiamerò. 我一到就给你打电话。"
          },
          {
            "word": "farai / andrai / vedrete / sarà / avrai",
            "pos": "不规则将来时",
            "zh": "你将做/将去/将看到/将是/将有",
            "form": "词干缩短：fare→far-, andare→andr-, vedere→vedr-, essere→sar-, avere→avr-",
            "usage": "Sarà bellissimo! 会超级棒的！/ Avrò più tempo. 我会有更多时间。"
          },
          {
            "word": "cercherò",
            "pos": "拼写变化将来时",
            "zh": "我将寻找",
            "form": "-care/-gare 动词在将来时加 h 保硬音（cercare → cercherò, pagare → pagherò）",
            "usage": "Cercherò un lavoro a Shanghai. 我会在上海找工作。"
          },
          {
            "word": "non vedo l'ora",
            "pos": "惯用语",
            "zh": "迫不及待；等不及了",
            "form": "直译「我看不到那个时刻」，后接 di + 原形",
            "usage": "Non vedo l'ora di partire! 我迫不及待想出发了！"
          },
          {
            "word": "lo scambio",
            "pos": "阳性名词",
            "zh": "交换项目",
            "form": "s+辅音开头，定冠词用 lo",
            "usage": "uno studente in scambio 交换生"
          },
          {
            "word": "sfida impegnativa",
            "pos": "名词+形容词",
            "zh": "充满挑战的任务",
            "form": "la sfida（阴性）+ impegnativa",
            "usage": "È una bella sfida. 这是一个很棒的挑战。"
          }
        ],
        "patterns": [
          {
            "pattern": "简单将来时核心不规则词干（背熟这 8 个覆盖 90% 口语）",
            "inText": "che cosa farai / andrò in Sicilia / vedrete / sarà una sfida / avrai successo",
            "explain": "essere→sarò, avere→avrò, andare→andrò, fare→farò, potere→potrò, dovere→dovrò, volere→vorrò, vedere→vedrò。词尾统一是 -ò, -ai, -à, -emo, -ete, -anno！",
            "examples": [
              "Domani dovrò studiare tutto il giorno. 明天我得学一整天。",
              "L'anno prossimo potrò parlare molto meglio. 明年我就能说得更好了。"
            ]
          },
          {
            "pattern": "Appena + 将来时，+ 将来时（一……就……）",
            "inText": "Appena finirò l'ultimo esame orale, partirò subito.",
            "explain": "口语谈计划时的超自然高级衔接：不要总用 e poi，换用 appena 立刻显出 A2/B1 水平。",
            "examples": [
              "Appena avrò tempo, ti scriverò. 我一有时间就给你写信。",
              "Appena tornerò a casa, cucinerò. 我一回家就做饭。"
            ]
          },
          {
            "pattern": "Sono sicuro/a che + 将来时（我相信……将会……）",
            "inText": "Sono sicuro che avrai grande successo!",
            "explain": "表达对未来的积极预测或鼓励，口语收尾极佳。",
            "examples": [
              "Sono sicuro che l'esame andrà bene. 我相信考试会顺利的。",
              "Penso che domani farà bel tempo. 我觉得明天天气会不错。"
            ]
          }
        ],
        "q": [
          [
            "Dove andrà lo studente appena finirà gli esami?",
            "考完试后这位学生打算去哪里？",
            [
              "A Parigi da solo.",
              "In Sicilia con i suoi due coinquilini.",
              "Subito a Shanghai."
            ],
            1,
            "文中说：Andrò in Sicilia con i miei due coinquilini。"
          ],
          [
            "Che lavoro cercherà in futuro?",
            "他未来想找什么工作？",
            [
              "Il professore di italiano.",
              "Il product manager nel settore dell'intelligenza artificiale.",
              "Il cuoco in un ristorante."
            ],
            1,
            "文中说：Cercherò un lavoro come product manager nel settore dell'intelligenza artificiale。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 15,
    "theme": "天气表达、月份季节、日期与意大利传统节日",
    "textbookRef": "《AZIONE!》Unità 10 & 11 · Stagioni, meteo e feste italiane",
    "key": [
      [
        "Che tempo fa oggi? — Oggi fa bel tempo ed è soleggiato.",
        "今天天气怎么样？——今天天气很好，阳光明媚。"
      ],
      [
        "D'inverno fa molto freddo e spesso c'è la nebbia a Milano.",
        "冬天非常冷，米兰还经常起雾。"
      ],
      [
        "Domani sarà nuvoloso e piovoso, porta l'ombrello!",
        "明天多云有雨，记得带伞！"
      ],
      [
        "Qual è la tua stagione preferita? — Amo la primavera!",
        "你最喜欢哪个季节？——我爱春天！"
      ],
      [
        "Il mio compleanno è il ventuno ottobre.",
        "我的生日是十月二十一日。"
      ],
      [
        "A Natale e a Capodanno le strade sono piene di luci.",
        "圣诞节和元旦时街道上挂满了彩灯。"
      ],
      [
        "L'altro ieri ha piovuto, ma dopodomani tornerà il sole.",
        "前天下雨了，不过后天太阳会回来的。"
      ],
      [
        "Buon Natale e felice anno nuovo!",
        "圣诞快乐，新年快乐！"
      ]
    ],
    "texts": [
      {
        "id": "u15-feste",
        "title": "Le quattro stagioni e le feste in Italia",
        "zh": "意大利的四季与传统节日",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u15-feste.m4a",
        "s": [
          [
            "In Italia ogni stagione porta un clima diverso e tante feste tradizionali.",
            "在意大利，每个季节都有不同的气候和许多传统节日。"
          ],
          [
            "L'inverno inizia a dicembre: il venticinque dicembre si festeggia il Natale in famiglia.",
            "冬天从十二月开始：十二月二十五日大家和家人一起过圣诞节。"
          ],
          [
            "Poi arrivano Capodanno il primo gennaio e l'Epifania il sei gennaio, con la Befana!",
            "接着是一月一日的元旦和一月六日的主显节，还有老巫婆贝法娜送糖果！"
          ],
          [
            "A febbraio ci sono San Valentino e il Carnevale, famoso soprattutto a Venezia.",
            "二月份有情人节和狂欢节，威尼斯的狂欢节尤其出名。"
          ],
          [
            "In primavera, tra marzo, aprile e maggio, i giorni diventano più caldi e fioriscono i parchi.",
            "春天在三、四、五月之间，天气变暖，公园里鲜花盛开。"
          ],
          [
            "L'otto marzo è la Festa della Donna, ad aprile spesso cade la Pasqua e il primo maggio è la Festa del Lavoro.",
            "三月八日是妇女节，四月常常赶上复活节，五月一日是劳动节。"
          ],
          [
            "D'estate, da giugno ad agosto, fa molto caldo e quasi tutti gli italiani vanno al mare.",
            "夏天从六月到八月非常炎热，几乎所有意大利人都去海边度假。"
          ],
          [
            "Infine in autunno, tra settembre e novembre, le foglie cambiano colore e ricomincia l'università.",
            "最后到了秋天，九月到十一月之间树叶变色，大学也重新开学了。"
          ]
        ],
        "notes": [
          {
            "word": "primavera / estate / autunno / inverno",
            "pos": "四季名词",
            "zh": "春 / 夏 / 秋 / 冬",
            "form": "介词搭配：in primavera, in autunno, in/d'estate, in/d'inverno",
            "usage": "D'estate fa caldo; d'inverno fa freddo."
          },
          {
            "word": "il primo gennaio / il venticinque dicembre",
            "pos": "日期表达规则",
            "zh": "一月一日 / 十二月二十五日",
            "form": "只有 1 号用序数词 il primo，2–31 号全部用基数词（il due, l'otto, il venticinque）！月份全部小写！",
            "usage": "Oggi è il diciannove dicembre.（今天是十二月十九日。）"
          },
          {
            "word": "Epifania / Carnevale / Pasqua / Capodanno / Natale",
            "pos": "意大利核心节日",
            "zh": "主显节(1/6) / 狂欢节(2月) / 复活节(春) / 元旦(1/1) / 圣诞节(12/25)",
            "form": "节日祝贺：Buon Natale! / Buon Capodanno! / Buona Pasqua!",
            "usage": "A Natale mangiamo il panettone a Milano!（圣诞节我们在米兰吃潘妮托尼蛋糕！）"
          },
          {
            "word": "a dicembre / ad aprile / in primavera",
            "pos": "月份与季节介词",
            "zh": "在某月用 a 或 in",
            "form": "月份前常用 a 或 in（a gennaio / in gennaio）；元音开头月份常写 ad aprile, ad agosto",
            "usage": "Il mio compleanno è a ottobre.（我的生日在十月。）"
          },
          {
            "word": "si festeggia",
            "pos": "无人称 si",
            "zh": "人们庆祝……",
            "form": "si + 第三人称单/复数，表示“大家/人们通常做某事”",
            "usage": "In Italia si mangia bene!（在意大利大家吃得很好！）"
          }
        ],
        "patterns": [
          {
            "pattern": "il + 数字 + 月份（1 号用 primo，其余用基数词）",
            "inText": "il venticinque dicembre / il primo gennaio / il sei gennaio / L'otto marzo / il primo maggio",
            "explain": "报日期黄金规则：il + 日期 + 月份（小写，不加 di！），只有每月 1 号必须说 il primo。",
            "examples": [
              "Il mio compleanno è il ventuno ottobre. — 我的生日是十月二十一日。"
            ]
          }
        ],
        "q": [
          [
            "Come si dice «一月一日» in italiano?",
            "“一月一日”用意大利语怎么说？",
            [
              "Il uno gennaio",
              "Il primo gennaio",
              "Il primo di gennaio"
            ],
            1,
            "每月 1 号必须用序数词 il primo，月份前不加 di：il primo gennaio。"
          ],
          [
            "Quale festa si celebra il sei gennaio in Italia?",
            "意大利 1 月 6 日庆祝什么节日？",
            [
              "Il Carnevale",
              "L'Epifania",
              "La Pasqua"
            ],
            1,
            "1 月 6 日是主显节 l'Epifania（La Befana 节）。"
          ]
        ],
        "g": [
          [
            "primavera / estate / autunno / inverno",
            "春 / 夏 / 秋 / 冬（四季名词）"
          ],
          [
            "il primo gennaio / il venticinque dicembre",
            "一月一日 / 十二月二十五日（日期表达规则）"
          ],
          [
            "Epifania / Carnevale / Pasqua / Capodanno / Natale",
            "主显节(1/6) / 狂欢节(2月) / 复活节(春) / 元旦(1/1) / 圣诞节(12/25)（意大利核心节日）"
          ],
          [
            "a dicembre / ad aprile / in primavera",
            "在某月用 a 或 in（月份与季节介词）"
          ],
          [
            "si festeggia",
            "人们庆祝……（无人称 si）"
          ]
        ]
      },
      {
        "id": "u15-meteo",
        "title": "Che tempo fa questa settimana a Milano?",
        "zh": "米兰这周的天气预报",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u15-meteo.m4a",
        "s": [
          [
            "Questa settimana il meteo a Milano cambia quasi ogni giorno!",
            "这周米兰的天气几乎每天都在变！"
          ],
          [
            "L'altro ieri il cielo era sereno e soleggiato, e faceva davvero un bel tempo.",
            "前天天空晴朗、阳光充足，天气真是好极了。"
          ],
          [
            "Ieri invece è arrivato il vento forte: una giornata ventosa e piena di nuvole grigie.",
            "可昨天刮起了大风：刮风又布满乌云的一天。"
          ],
          [
            "Stamattina quando sono uscita c'era la nebbia fitta, tipica di Milano in autunno e inverno.",
            "今天早上我出门时起了浓雾，真是米兰秋冬的经典天气。"
          ],
          [
            "Adesso il cielo è nuvoloso e fa freddo, però fortunatamente non piove ancora.",
            "现在天空多云而且很冷，但幸好还没下雨。"
          ],
          [
            "Secondo le previsioni, domani sarà una giornata molto piovosa: potrebbe perfino tuonare!",
            "根据天气预报，明天将是非常多雨的一天：甚至可能打雷！"
          ],
          [
            "In montagna invece comincerà a nevicare e le piste da sci saranno coperte di neve.",
            "而在山里会开始下雪，滑雪道将被白雪覆盖。"
          ],
          [
            "Per fortuna dopodomani, proprio per il fine settimana, tornerà il sole e la notte il cielo sarà stellato!",
            "幸好后天正好赶上周末，太阳会回来，晚上还会是繁星满天！"
          ]
        ],
        "notes": [
          {
            "word": "fa caldo / fa freddo / fa bel tempo",
            "pos": "天气核心句型",
            "zh": "天热 / 天冷 / 天气好",
            "form": "天气冷暖好坏用 fare 的第三人称单数 fa（不用 è！）",
            "usage": "Che tempo fa oggi? — Fa freddo ma c'è il sole."
          },
          {
            "word": "soleggiato / nuvoloso / piovoso / ventoso / nebbioso / stellato",
            "pos": "天气形容词家族",
            "zh": "晴朗的 / 多云的 / 多雨的 / 多风的 / 有雾的 / 繁星满天的",
            "form": "由名词变来：sole→soleggiato, nuvola→nuvoloso, pioggia→piovoso, vento→ventoso, nebbia→nebbioso, stella→stellato",
            "usage": "Una giornata piovosa e ventosa.（又下雨又刮风的一天。）"
          },
          {
            "word": "piovere / nevicare / tuonare / grandinare",
            "pos": "天气无人称动词",
            "zh": "下雨 / 下雪 / 打雷 / 下冰雹",
            "form": "只有第三人称单数：piove, nevica, tuona, grandina",
            "usage": "Guarda fuori, nevica!（看外面，下雪了！）"
          },
          {
            "word": "l'altro ieri / fine settimana / giorno lavorativo",
            "pos": "日历高频词",
            "zh": "前天 / 周末 / 工作日",
            "form": "il fine settimana = il weekend；i giorni lavorativi（周一到周五）",
            "usage": "Nel fine settimana non lavoro.（周末我不工作。）"
          }
        ],
        "patterns": [
          {
            "pattern": "Che tempo fa? — Fa… / C'è… / Piove / È + 天气形容词",
            "inText": "fa freddo ... c'era la nebbia ... non piove ... il cielo è nuvoloso ... tornerà il sole",
            "explain": "描述天气四大句型：① Fa + caldo/freddo/bel tempo；② C'è + il sole/il vento/la nebbia；③ 动词 Piove/Nevica；④ Il cielo è + 形容词。",
            "examples": [
              "Oggi c'è il sole ma fa un po' freddo. — 今天有太阳，但有点冷。"
            ]
          }
        ],
        "q": [
          [
            "Quale verbo si usa per dire «今天很冷»?",
            "表达“今天很冷”应该用哪个动词？",
            [
              "È freddo",
              "Fa freddo",
              "Ha freddo"
            ],
            1,
            "天气冷热用 Fa freddo / Fa caldo（人觉得冷才用 avere：Ho freddo）。"
          ],
          [
            "Che tempo ci sarà in montagna domani secondo il testo?",
            "根据短文，明天山里会是什么天气？",
            [
              "Ci sarà la nebbia",
              "Comincerà a nevicare",
              "Farà molto caldo"
            ],
            1,
            "文中说 In montagna invece comincerà a nevicare."
          ]
        ],
        "g": [
          [
            "fa caldo / fa freddo / fa bel tempo",
            "天热 / 天冷 / 天气好（天气核心句型）"
          ],
          [
            "soleggiato / nuvoloso / piovoso / ventoso / nebbioso / stellato",
            "晴朗的 / 多云的 / 多雨的 / 多风的 / 有雾的 / 繁星满天的（天气形容词家族）"
          ],
          [
            "piovere / nevicare / tuonare / grandinare",
            "下雨 / 下雪 / 打雷 / 下冰雹（天气无人称动词）"
          ],
          [
            "l'altro ieri / fine settimana / giorno lavorativo",
            "前天 / 周末 / 工作日（日历高频词）"
          ]
        ]
      },
      {
        "id": "u15-natale",
        "title": "Il clima di Milano e le feste d'inverno",
        "zh": "米兰的气候变化与意大利冬季节日",
        "kind": "拓展精读",
        "level": "A2",
        "audio": "audio/r/u15-natale.m4a",
        "s": [
          [
            "A Milano il tempo cambia spesso da una stagione all'altra.",
            "在米兰，不同季节之间的天气变化很大。"
          ],
          [
            "In primavera fa mite e i parchi si riempiono di fiori, anche se ogni tanto piove.",
            "春天温和宜人，公园开满鲜花，尽管时不时会下雨。"
          ],
          [
            "In estate invece fa molto caldo e umido, quindi in agosto la città si svuota quasi del tutto.",
            "而夏天又热又闷，所以八月整座城市几乎都空了。"
          ],
          [
            "Il quindici agosto gli italiani festeggiano Ferragosto e molti vanno al mare o in montagna.",
            "八月十五日意大利人庆祝圣母升天节（八月节），很多人去海边或山上。"
          ],
          [
            "In autunno il cielo diventa spesso nuvoloso, tira vento e la mattina c'è la nebbia.",
            "秋天经常阴天、刮风，早上还会有雾。"
          ],
          [
            "In inverno fa freddo: di solito la temperatura scende vicino allo zero e sulle Alpi nevica.",
            "冬天很冷：气温通常降到零度附近，阿尔卑斯山上会下雪。"
          ],
          [
            "Nonostante il freddo, dicembre è il mio mese preferito grazie all'atmosfera delle feste.",
            "尽管天冷，十二月是我最喜欢的月份，因为节日气氛太棒了。"
          ],
          [
            "Il sette dicembre a Milano è la festa di Sant'Ambrogio, il patrono della città.",
            "十二月七日是米兰的城市守护神圣安布罗焦节。"
          ],
          [
            "Poi il venticinque dicembre si festeggia il Natale in famiglia, mangiando il panettone, il dolce tipico milanese.",
            "接着十二月二十五日大家和家人一起过圣诞节，吃米兰特色甜点圣诞面包（panettone）。"
          ]
        ],
        "notes": [
          {
            "word": "fa mite / fa caldo / fa freddo",
            "pos": "天气动词 fare",
            "zh": "温和 / 热 / 冷",
            "form": "描述气温和整体天气用非人称 fa + 形容词",
            "usage": "Oggi fa bel tempo. 今天天气好。/ Fa molto freddo. 很冷。"
          },
          {
            "word": "tira vento / c'è la nebbia",
            "pos": "天气固定搭配",
            "zh": "刮风 / 有雾",
            "form": "刮风常用 tira vento 或 c'è vento；有雾用 c'è la nebbia",
            "usage": "Oggi c'è il sole ma tira vento forte."
          },
          {
            "word": "piove / nevica",
            "pos": "天气动词",
            "zh": "下雨 / 下雪",
            "form": "piovere / nevicare 只有第三人称单数",
            "usage": "Fuori piove forte. 外面下大雨。"
          },
          {
            "word": "il quindici agosto / il venticinque dicembre",
            "pos": "日期表达",
            "zh": "8 月 15 日 / 12 月 25 日",
            "form": "il + 基数词 + 月份（月份小写！1 号用 il primo）",
            "usage": "Oggi è il due gennaio. 今天是一月二号。"
          },
          {
            "word": "nonostante",
            "pos": "让步介词",
            "zh": "尽管；虽然",
            "form": "nonostante + 名词（无需变位，口语极好用）",
            "usage": "Nonostante la pioggia, siamo usciti. 尽管下雨我们还是出门了。"
          },
          {
            "word": "si festeggia",
            "pos": "无人称 si",
            "zh": "人们庆祝……",
            "form": "si + 第三人称动词，表「大家/人们通常……」",
            "usage": "In Italia si mangia il panettone a Natale."
          }
        ],
        "patterns": [
          {
            "pattern": "季节与天气表达：in primavera / in estate / in autunno / in inverno",
            "inText": "In estate fa molto caldo e umido; in autunno c'è la nebbia; in inverno fa freddo e nevica.",
            "explain": "谈天气三种句型：fa + 形容词（fa caldo/freddo/bel tempo），c'è + 天气名词（c'è il sole/vento/la nebbia），天气动词（piove/nevica）。",
            "examples": [
              "Che tempo fa oggi? Oggi c'è il sole ma fa fresco. 今天天气如何？出太阳但挺凉快。",
              "In primavera piove spesso. 春天常下雨。"
            ]
          },
          {
            "pattern": "日期公式：il + 日期数字 + 月份（小写）",
            "inText": "Il sette dicembre è Sant'Ambrogio; il venticinque dicembre si festeggia il Natale.",
            "explain": "意大利语月份和星期全部小写，日期前加定冠词 il（8号/11号用 l'otto / l'undici，1号用 il primo）。",
            "examples": [
              "Il mio compleanno è il ventuno ottobre. 我生日是十月二十一日。",
              "Il primo maggio è la Festa dei Lavoratori. 五月一日是劳动节。"
            ]
          },
          {
            "pattern": "anche se… / nonostante + 名词（高级转折句）",
            "inText": "Anche se ogni tanto piove. / Nonostante il freddo, dicembre è il mio mese preferito.",
            "explain": "口语里用 anche se（尽管+句子）和 nonostante（尽管+名词），让表达瞬间更有逻辑层次。",
            "examples": [
              "Esco anche se fa freddo. 尽管冷我还是出门。",
              "Nonostante il traffico, sono arrivato in orario. 尽管堵车我还是准时到了。"
            ]
          }
        ],
        "q": [
          [
            "Che cosa festeggiano i milanesi il 7 dicembre?",
            "米兰人在 12 月 7 日庆祝什么节日？",
            [
              "Ferragosto.",
              "La festa di Sant'Ambrogio, il patrono della città.",
              "Capodanno."
            ],
            1,
            "文中说：Il sette dicembre a Milano è la festa di Sant'Ambrogio, il patrono della città。"
          ],
          [
            "Qual è il dolce tipico milanese del Natale?",
            "米兰圣诞节的特色甜点是什么？",
            [
              "Il tiramisù.",
              "Il panettone.",
              "Il gelato."
            ],
            1,
            "文中说：mangiando il panettone, il dolce tipico milanese。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 16,
    "theme": "家庭称谓、直接宾语代词（lo/la/li/le）与意大利语书信",
    "textbookRef": "《AZIONE!》Unità 5 · Matrimonio a Siracusa",
    "key": [
      [
        "Conosci mia sorella? — Sì, la conosco molto bene!",
        "你认识我姐姐吗？——认识，我跟她很熟！"
      ],
      [
        "I miei nonni abitano lontano, ma li chiamo tutti i giorni.",
        "我爷爷奶奶住得很远，但我每天都给他们打电话。"
      ],
      [
        "Sono figlia unica, ma ho tanti cugini simpatici.",
        "我是独生女，不过我有很多可爱的堂表兄妹。"
      ],
      [
        "Cara Sara, sono felice di ricevere la tua lettera!",
        "亲爱的萨拉，收到你的信我好开心！"
      ],
      [
        "Ti scrivo per raccontarti le ultime novità da Milano.",
        "我给你写信，是想告诉你米兰的最新消息。"
      ],
      [
        "Per quanto riguarda l'università, tutto va a gonfie vele.",
        "至于大学方面，一切都非常顺利。"
      ],
      [
        "Ti dico che qui mi trovo davvero bene.",
        "我跟你说，我在这里过得真的很好。"
      ],
      [
        "Un abbraccio forte e a presto!",
        "给你一个大大的拥抱，回头见！"
      ]
    ],
    "texts": [
      {
        "id": "u16-famiglia",
        "title": "Un grande matrimonio in famiglia a Siracusa",
        "zh": "锡拉库萨的大家庭婚礼",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u16-famiglia.m4a",
        "s": [
          [
            "La settimana scorsa tutta la mia famiglia si è riunita a Siracusa per il matrimonio di mio cugino Marco.",
            "上周我们全家齐聚锡拉库萨，参加我表哥马可的婚礼。"
          ],
          [
            "Marco ha sposato Giulia: io la conosco da cinque anni e le voglio davvero bene!",
            "马可娶了茱莉亚：我认识她五年了，真的很喜欢她！"
          ],
          [
            "C'erano proprio tutti i parenti: i miei genitori, mia nonna, mio zio, mia zia e anche il mio cognato.",
            "所有亲戚都到齐了：我的父母、奶奶、叔叔、婶婶，还有我的姐夫/妹夫。"
          ],
          [
            "Io non sono figlia unica: ho un fratello maggiore e una sorella che vive a Roma.",
            "我不是独生女：我有一个哥哥，还有一个住在罗马的姐姐。"
          ],
          [
            "Mia sorella ha portato il suo figlio neonato: tutti lo guardavano con tenerezza e lo fotografavano!",
            "我姐姐带了她刚出生的儿子：大家满眼温柔地看着他，不停地给他拍照！"
          ],
          [
            "Mio nonno ha ottant'anni, ma ha ballato tutto il pomeriggio con i suoi nipoti.",
            "我爷爷八十岁了，但整个下午都在和孙辈们一起跳舞。"
          ],
          [
            "Le mie cugine hanno preparato dei dolci siciliani buonissimi e noi li abbiamo mangiati quasi tutti!",
            "我的表姐妹们做了超级好吃的西西里甜点，我们几乎全吃光了！"
          ],
          [
            "Le feste di famiglia sono un po' rumorose, ma io le adoro: ti scaldano sempre il cuore!",
            "家庭聚会虽然有点吵闹，但我超爱它们：总能温暖人心！"
          ]
        ],
        "notes": [
          {
            "word": "mio cugino / mia nonna / i miei genitori / le mie cugine",
            "pos": "亲属名词冠词特例",
            "zh": "单数亲属前不加定冠词，复数亲属前必须加！",
            "form": "单数亲属（除 loro 外）省冠词：mio padre, mia madre, mio zio, mia sorella；复数必须加冠词：i miei genitori, i miei nonni, le mie cugine；loro 永远加冠词：il loro fratello",
            "usage": "Mia nonna（无冠词）vs I miei nonni（必须加冠词）！"
          },
          {
            "word": "la conosco / lo guardavano / li abbiamo mangiati / le adoro",
            "pos": "直接宾语代词",
            "zh": "她(la) / 他(lo) / 他们(li) / 她们(le)",
            "form": "直接宾语代词放变位动词前：mi(我), ti(你), lo(他/它阳), la(她/它阴), ci(我们), vi(你们), li(他们阳复), le(她们阴复)",
            "usage": "重要难点：lo/la/li/le 放在 passato prossimo 前时，过去分词必须跟代词性数配合！如 li abbiamo mangiati！"
          },
          {
            "word": "nipote",
            "pos": "多义亲属词",
            "zh": "孙子/孙女；外孙/外孙女；侄子/侄女；外甥/外甥女",
            "form": "单数靠冠词分男女：il nipote（男）, la nipote（女），复数 i/le nipoti",
            "usage": "Mio nonno gioca con i suoi nipoti.（我爷爷和他的孙辈们玩。）"
          },
          {
            "word": "cognato / neonato / figlia unica",
            "pos": "家庭高频词",
            "zh": "姐夫/妹夫/大伯/小叔 / 新生儿 / 独生女",
            "form": "独生子 figlio unico，独生女 figlia unica；夫妻 marito（丈夫）/ moglie（妻子）",
            "usage": "Sono figlia unica.（我是独生女。）"
          },
          {
            "word": "sposare",
            "pos": "动词",
            "zh": "娶、嫁（直接接人，不加介词！）",
            "form": "Marco ha sposato Giulia（及物）vs Marco e Giulia si sono sposati（反身“结婚”）",
            "usage": "Quando vi sposate?（你们什么时候结婚？）"
          }
        ],
        "patterns": [
          {
            "pattern": "直接宾语代词（lo / la / li / le）+ 过去时分词配合",
            "inText": "io la conosco ... tutti lo guardavano ... noi li abbiamo mangiati ... io le adoro",
            "explain": "避免重复同一个名词，用 lo(阳单)/la(阴单)/li(阳复)/le(阴复) 放动词前代替它；在近过去时里，记住“前置宾语要配合”：li abbiamo mangiati（i 对应 li）！",
            "examples": [
              "Hai comprato le mele? — Sì, le ho comprate! — 你买苹果了吗？——买了，我买啦！"
            ]
          }
        ],
        "q": [
          [
            "Quale espressione con un nome di parentela è corretta?",
            "下面哪一个亲属称谓的冠词用法正确？",
            [
              "La mia sorella",
              "Mia sorella",
              "Miei genitori"
            ],
            1,
            "单数亲属前不加冠词（mia sorella），复数亲属前必须加冠词（i miei genitori）。"
          ],
          [
            "Completa: «Hai visto i dolci? — Sì, ___ ho mangiati tutti!»",
            "填空：代指阳复名词 i dolci 应该用哪个代词？",
            [
              "lo",
              "li",
              "le"
            ],
            1,
            "i dolci 是阳性复数，直接宾语代词用 li，且分词配合为 mangiati。"
          ]
        ],
        "g": [
          [
            "mio cugino / mia nonna / i miei genitori / le mie cugine",
            "单数亲属前不加定冠词，复数亲属前必须加！（亲属名词冠词特例）"
          ],
          [
            "la conosco / lo guardavano / li abbiamo mangiati / le adoro",
            "她(la) / 他(lo) / 他们(li) / 她们(le)（直接宾语代词）"
          ],
          [
            "nipote",
            "孙子/孙女；外孙/外孙女；侄子/侄女；外甥/外甥女（多义亲属词）"
          ],
          [
            "cognato / neonato / figlia unica",
            "姐夫/妹夫/大伯/小叔 / 新生儿 / 独生女（家庭高频词）"
          ],
          [
            "sposare",
            "娶、嫁（直接接人，不加介词！）（动词）"
          ]
        ]
      },
      {
        "id": "u16-lettera",
        "title": "Cara amica, ti scrivo da Milano!",
        "zh": "亲爱的朋友，我从米兰给你写信！",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u16-lettera.m4a",
        "s": [
          [
            "Cara Anna, ciao! Come stai? E tu, come hai passato queste ultime settimane?",
            "亲爱的安娜，你好！近来好吗？你这几周过得怎么样？"
          ],
          [
            "Sono felice di ricevere il tuo messaggio: mi ha fatto davvero tanto piacere!",
            "收到你的消息我好开心：真的让我特别高兴！"
          ],
          [
            "Oggi ti scrivo per raccontarti qualcosa sulla mia vita qui a Milano.",
            "今天我给你写信，是想跟你讲讲我在米兰这边的一些生活。"
          ],
          [
            "Come sai, sono di origine cinese, di Shanghai, ma a partire da settembre studio qui come studentessa di scambio.",
            "你知道的，我原籍中国上海，但从九月起我在这里当交换生。"
          ],
          [
            "Per quanto riguarda lo studio, le lezioni sono interessanti e parlo italiano quasi tutti i giorni.",
            "至于学习方面，课程很有趣，我几乎每天都在说意大利语。"
          ],
          [
            "Ti dico che all'inizio ero un po' timida, ma adesso ho amici da tutto il mondo!",
            "我跟你说，一开始我还有点害羞，但现在我交到了来自世界各地的朋友！"
          ],
          [
            "Qualche volta cuciniamo insieme piatti cinesi e qualche volta proviamo nuove ricette italiane.",
            "有时候我们一起做中国菜，有时候一起尝试新的意大利食谱。"
          ],
          [
            "Due anni fa non immaginavo di vivere in Italia, e invece eccomi qui!",
            "两年前我根本没想到自己会住在意大利，结果现在我就在这儿啦！"
          ],
          [
            "Scrivimi presto e raccontami anche di te! Ti mando un grande abbraccio, Lin.",
            "快给我回信，也讲讲你的近况！送你一个大拥抱，林。"
          ]
        ],
        "notes": [
          {
            "word": "Sono felice di + 动词原形",
            "pos": "书信开头句",
            "zh": "我很高兴做某事……",
            "form": "开头万能句：Sono felice di scriverti / di ricevere la tua lettera",
            "usage": "Sono felice di rivederti presto!（很快能再见到你我好开心！）"
          },
          {
            "word": "Ti scrivo per + 动词原形",
            "pos": "书信目的句",
            "zh": "我给你写信是为了……",
            "form": "ti 放动词前表示“给你”；per raccontarti = 为了告诉你（代词贴在原形后）",
            "usage": "Ti scrivo per invitarti alla mia festa.（我写信想邀请你来我的派对。）"
          },
          {
            "word": "per quanto riguarda",
            "pos": "话题过渡短语",
            "zh": "至于……、关于……方面",
            "form": "写作与口语高分连接词，用来自然切换段落主题",
            "usage": "Per quanto riguarda il lavoro, tutto bene.（至于工作方面，一切都好。）"
          },
          {
            "word": "a partire da",
            "pos": "时间起点短语",
            "zh": "从……开始起",
            "form": "正式、书信、通知都极常用",
            "usage": "A partire da lunedì cambia l'orario.（从周一开始时刻表变更。）"
          },
          {
            "word": "tutti i giorni / qualche volta / tutto il mondo",
            "pos": "高频数量时间短语",
            "zh": "每天 / 有时候 / 全世界",
            "form": "tutto 后必须接定冠词再接名词：tutti i giorni, tutto il mondo, tutta la famiglia",
            "usage": "Studio italiano tutti i giorni.（我每天学意大利语。）"
          }
        ],
        "patterns": [
          {
            "pattern": "意大利语书信/邮件五段黄金模板",
            "inText": "Cara Anna, ciao! Come stai? → Sono felice di… → Ti scrivo per… → Per quanto riguarda… / Ti dico che… → Scrivimi presto! Un grande abbraccio",
            "explain": "考试写信（A2 作文必考题型！）直接套用这五句骨架，中间换入你自己的主题内容就能拿高分。",
            "examples": [
              "Caro Marco, ti scrivo per dirti che domani arrivo a Roma! — 亲爱的马可，写信告诉你我明天到罗马！"
            ]
          }
        ],
        "q": [
          [
            "Quale espressione si usa per cambiare argomento in una lettera?",
            "在信里自然切换话题“至于……方面”用哪个短语？",
            [
              "a partire da",
              "per quanto riguarda",
              "qualche volta"
            ],
            1,
            "per quanto riguarda = 至于……、关于……方面。"
          ],
          [
            "Qual è la forma corretta per «每天»?",
            "“每天”用意大利语怎么说？",
            [
              "tutti giorni",
              "tutti i giorni",
              "tutto giorno"
            ],
            1,
            "tutto 后面必须加定冠词：tutti i giorni。"
          ]
        ],
        "g": [
          [
            "Sono felice di + 动词原形",
            "我很高兴做某事……（书信开头句）"
          ],
          [
            "Ti scrivo per + 动词原形",
            "我给你写信是为了……（书信目的句）"
          ],
          [
            "per quanto riguarda",
            "至于……、关于……方面（话题过渡短语）"
          ],
          [
            "a partire da",
            "从……开始起（时间起点短语）"
          ],
          [
            "tutti i giorni / qualche volta / tutto il mondo",
            "每天 / 有时候 / 全世界（高频数量时间短语）"
          ]
        ]
      },
      {
        "id": "u16-videochiamata",
        "title": "Una videochiamata con la famiglia a Shanghai",
        "zh": "和上海家人视频通话（家庭与直接宾语代词）",
        "kind": "实战对话",
        "level": "A2",
        "audio": "audio/r/u16-videochiamata.m4a",
        "s": [
          [
            "Ciao mamma! Ciao papà! Come state? Vi vedo benissimo oggi!",
            "嗨妈妈！嗨爸爸！你们好吗？我今天看你们画面超清楚！"
          ],
          [
            "Ciao tesoro! Noi stiamo bene. E tu, lo mangi bene lì a Milano?",
            "嗨宝贝！我们挺好的。你呢，在米兰吃得好吗？"
          ],
          [
            "Sì, mamma, non preoccuparti! I miei coinquilini cucinano benissimo e li aiuto ogni sera.",
            "吃得好，妈妈别担心！我室友做饭超好吃，我每天晚上都帮他们。"
          ],
          [
            "Che bravi! E la pasta italiana la cucini spesso anche tu?",
            "真棒！那意大利面你自己也经常做吗？"
          ],
          [
            "Certo, la preparo almeno tre volte alla settimana e mi viene proprio buona!",
            "当然，我每周至少做三次，而且做得还真不错！"
          ],
          [
            "A proposito, hai sentito tua nonna ultimamente? Ti pensa sempre!",
            "对了，你最近联系外婆了吗？她一直惦记着你呢！"
          ],
          [
            "Sì, l'ho chiamata proprio ieri sera: le ho mandato le foto del lago di Garda.",
            "联系了，我昨晚刚给她打过电话：我把加尔达湖的照片发给她了。"
          ],
          [
            "Che bella notizia! Anche tuo zio e i tuoi cugini ti salutano tanto.",
            "真是个好消息！你舅舅和你的表兄弟姐妹们也向你问好。"
          ],
          [
            "Salutali tutti da parte mia! Quando torno a settembre, vi porto dei regali dall'Italia.",
            "替我向他们大家问好！等我九月回去，给你们带意大利的礼物。"
          ],
          [
            "Ti aspettiamo con gioia! Studia bene ma riposati anche, mi raccomando!",
            "我们开心地等你！好好学习但也要注意休息，千万记住啊！"
          ]
        ],
        "notes": [
          {
            "word": "vi vedo / li aiuto / la preparo",
            "pos": "直接宾语代词",
            "zh": "我看见你们 / 我帮他们 / 我准备它",
            "form": "mi(我), ti(你), lo(他/它阳), la(她/它阴), ci(我们), vi(你们), li(他们阳), le(她们阴)",
            "usage": "Compri il pane? Sì, lo compro. / Vedi Maria? Sì, la vedo."
          },
          {
            "word": "l'ho chiamata",
            "pos": "代词+近过去时",
            "zh": "我给她打过电话了",
            "form": "lo/la 遇 avere 缩成 l'，且过去分词必须与代词性数配合（la→chiamata, li→chiamati）",
            "usage": "Hai visto i ragazzi? Sì, li ho visti!"
          },
          {
            "word": "tua nonna / tuo zio vs i tuoi cugini",
            "pos": "亲属物主形容词",
            "zh": "你外婆 / 你舅舅 vs 你的表亲们",
            "form": "单数近亲不加冠词（mia madre, tuo zio），但复数亲属必须加冠词（i miei genitori, i tuoi cugini）",
            "usage": "mio fratello（单数无冠词）vs i miei fratelli（复数有冠词）"
          },
          {
            "word": "salutali",
            "pos": "祈使式+代词",
            "zh": "代我向他们问好",
            "form": "祈使式 tu/noi/voi 时，代词贴在动词后面连写（saluta + li = salutali）",
            "usage": "Chiamami! 给我打电话！/ Leggilo! 读读它！"
          },
          {
            "word": "mi viene proprio buona",
            "pos": "惯用表达 venire",
            "zh": "我做得真好吃（成品很棒）",
            "form": "venire + 形容词表示菜/照片/作品「做出来的效果」",
            "usage": "La foto è venuta benissimo! 照片拍得太棒了！"
          },
          {
            "word": "mi raccomando",
            "pos": "口语叮嘱",
            "zh": "我嘱咐你；千万记住啊",
            "form": "意大利父母/老师最爱用的叮嘱语气词",
            "usage": "Copriti bene, mi raccomando! 穿暖和点，千万记住！"
          }
        ],
        "patterns": [
          {
            "pattern": "直接宾语代词 lo / la / li / le（放动词前，代替已知宾语）",
            "inText": "La pasta italiana la cucini spesso? Certo, la preparo tre volte alla settimana.",
            "explain": "避免重复同一个名词：阳单 lo，阴单 la，阳复 li，阴复 le。遇近过去时，分词必须跟着代词变性数！",
            "examples": [
              "Leggi il giornale? Sì, lo leggo ogni mattina. 你看报吗？是的，我每天早上看。",
              "Hai comprato le mele? Sì, le ho comprate. 你买苹果了吗？是的，我买了。"
            ]
          },
          {
            "pattern": "亲属名词 + 物主形容词规则（必考陷阱！）",
            "inText": "Hai sentito tua nonna? / Anche tuo zio e i tuoi cugini ti salutano.",
            "explain": "单数亲属（mia madre, tuo padre, mio fratello, mia nonna, tuo zio）去掉定冠词！但有 4 个例外必须保留冠词：①复数（i miei genitori）②loro（la loro madre）③带形容词（la mia cara nonna）④爱称/昵称（la mia mamma, il mio fratellino）。",
            "examples": [
              "Mio padre lavora a Shanghai. 我爸爸在上海工作。",
              "I miei genitori vengono a trovarmi. 我父母来看我。"
            ]
          },
          {
            "pattern": "Salutali da parte mia!（转达问候）",
            "inText": "Salutali tutti da parte mia!",
            "explain": "写信、发消息、打电话结尾万能句：Saluta + 人 + da parte mia。",
            "examples": [
              "Saluta tua sorella da parte mia! 替我向你姐姐问好！",
              "Un caro saluto a tutti! 向大家致以亲切的问候！"
            ]
          }
        ],
        "q": [
          [
            "Che cosa ha fatto lo studente ieri sera per la nonna?",
            "这位学生昨晚为外婆做了什么？",
            [
              "Le ha scritto una lettera cartacea.",
              "L'ha chiamata e le ha mandato le foto del lago di Garda.",
              "Le ha comprato un biglietto aereo."
            ],
            1,
            "文中说：l'ho chiamata proprio ieri sera: le ho mandato le foto del lago di Garda。"
          ],
          [
            "Quando tornerà a casa a Shanghai?",
            "他什么时候回上海的家？",
            [
              "A luglio.",
              "A settembre.",
              "A dicembre."
            ],
            1,
            "文中说：Quando torno a settembre, vi porto dei regali dall'Italia。"
          ]
        ]
      }
    ]
  },
  {
    "unit": 17,
    "theme": "阅读进阶、转折连接词与课堂高频扩展词",
    "textbookRef": "《AZIONE!》Unità 8 & 9 · Studiare all'estero e vita quotidiana",
    "key": [
      [
        "All'inizio ero principiante, ma adesso capisco quasi tutto.",
        "一开始我是初学者，但现在几乎全能听懂了。"
      ],
      [
        "Il corso è intensivo; tuttavia è molto utile e stimolante.",
        "课程很紧凑；不过非常有用且有启发性。"
      ],
      [
        "Volevo studiare giurisprudenza, invece ho scelto economia.",
        "我本来想学法律，结果反而选了经济。"
      ],
      [
        "Aveva fretta, eppure si è fermato ad aiutarmi.",
        "他很赶时间，然而还是停下来帮了我。"
      ],
      [
        "Insomma, vivere all'estero ti aiuta a crescere e a scoprire il mondo.",
        "总之，在国外生活能帮你成长，也能帮你发现世界。"
      ],
      [
        "Non conosco ancora bene la città, però so già orientarmi.",
        "我还不算很熟这座城市，但已经知道怎么认路了。"
      ],
      [
        "Scusi, questa sala studio è disponibile e gratis?",
        "请问，这间自习室现在可用而且免费吗？"
      ],
      [
        "Sono davvero soddisfatto del percorso che ho fatto finora!",
        "我对自己迄今为止走过的学习之路真的非常满意！"
      ]
    ],
    "texts": [
      {
        "id": "u17-estero",
        "title": "Studiare all'estero: sfide, progressi e nuove scoperte",
        "zh": "海外求学：挑战、进步与新发现",
        "kind": "课本场景",
        "level": "A2",
        "audio": "audio/r/u17-estero.m4a",
        "s": [
          [
            "Vivere e frequentare una facoltà all'estero è un percorso affascinante, ma non sempre facile.",
            "在国外生活并就读大学学院是一段迷人的历程，但也并非总是轻松。"
          ],
          [
            "Quando sono arrivata a Milano ero una vera principiante, eppure ho deciso subito di seguire un corso intensivo.",
            "刚到米兰时我是个纯初学者，然而我立刻决定去上一门强化课。"
          ],
          [
            "All'inizio avevo spesso bisogno di aiuto, però il mio coinquilino e i compagni mi hanno accolto benissimo.",
            "一开始我经常需要帮忙，不过我的室友和同学们非常热情地接纳了我。"
          ],
          [
            "Il mio coinquilino studia al conservatorio e si esibisce spesso in piccoli concerti gratis.",
            "我的室友在音乐学院读书，经常参加免费的专场小音乐会演出。"
          ],
          [
            "Io invece studio economia, non giurisprudenza, e ogni settimana scopro qualcosa di diverso.",
            "而我学的是经济，不是法律，每周都会发现一些不一样的新事物。"
          ],
          [
            "Conoscere una nuova cultura richiede impegno e pazienza; tuttavia migliora davvero il nostro carattere.",
            "了解一种新文化需要投入精力与耐心；不过它真的能磨炼我们的性格。"
          ],
          [
            "Infatti, anche quando c'è un problema improvviso, ormai so affrontarlo con calma e trovare la soluzione migliore.",
            "事实上，就算遇到突发问题，我现在也懂得冷静面对并找到最好的解决办法。"
          ],
          [
            "Insomma, non conosco ancora l'intero mondo, ma sono molto soddisfatta di tutto quello che ho imparato finora!",
            "总之，我虽然还没走遍整个世界，但对迄今为止学到的一切都非常满意！"
          ]
        ],
        "notes": [
          {
            "word": "ma / però / tuttavia / eppure / invece / insomma",
            "pos": "六大阅读核心连接词",
            "zh": "但是 / 不过 / 然而(书面) / 尽管如此却 / 相反地 / 总之",
            "form": "阅读理解抓逻辑必看！eppure 强调“出乎意料的转折”，invece 强调“前后对比”，tuttavia 偏正式书面",
            "usage": "Pioveva, eppure siamo usciti!（下雨了，然而我们还是出门了！）"
          },
          {
            "word": "conoscere vs sapere",
            "pos": "易混动词辨析",
            "zh": "认识/熟悉(人、地方、文化) vs 知道(事实)/会做(技能)",
            "form": "conoscere 后接名词（conosco Milano, conosco Sara）；sapere 后接从句或动词原形（so che…, so nuotare）",
            "usage": "Conosco questa città, ma non so dov'è quel museo."
          },
          {
            "word": "esibirsi",
            "pos": "反身动词",
            "zh": "登台表演、献艺（vs 及物 esibire 出示证件）",
            "form": "加 -isc-：mi esibisco, ti esibisci, si esibisce",
            "usage": "Il musicista si esibisce al conservatorio.（音乐家在音乐学院登台演出。）"
          },
          {
            "word": "frequentare / accogliere / richiedere / affrontare",
            "pos": "A2 高频进阶动词",
            "zh": "常去/就读 / 热情接待 / 需要、要求 / 面对、应对",
            "form": "frequentare l'università（上大学）；affrontare un problema（面对问题）",
            "usage": "Questo corso richiede molto impegno.（这门课需要很大投入。）"
          },
          {
            "word": "facoltà / conservatorio / giurisprudenza",
            "pos": "大学专业词汇",
            "zh": "学院 / 音乐学院 / 法学专业",
            "form": "高频校园词：liceo（高中）, principiante（初学者）, intensivo（强化的）",
            "usage": "Frequento la facoltà di economia.（我读经济学院。）"
          },
          {
            "word": "gratis / disponibile / soddisfatto",
            "pos": "实用形容词/副词",
            "zh": "免费的(不变形) / 有空的、可用的 / 满意的",
            "form": "gratis 永远不变词尾（concerti gratis）；soddisfatto di（对……满意）",
            "usage": "Il museo è gratis la prima domenica del mese.（每月第一个周日博物馆免费。）"
          }
        ],
        "patterns": [
          {
            "pattern": "六大转折/总结连接词一网打尽",
            "inText": "ma non sempre facile / eppure ho deciso / però mi hanno accolto / Io invece studio / tuttavia migliora / Infatti / Insomma",
            "explain": "读长句子或 A2 阅读文章时，先圈出连接词（ma, però, tuttavia, eppure, invece, infatti, insomma），整段的因果转折关系瞬间就清楚了！",
            "examples": [
              "Non è facile, tuttavia vale la pena provare. — 不容易，不过值得一试。"
            ]
          }
        ],
        "q": [
          [
            "Quale connettivo indica un contrasto inaspettato («尽管如此，然而»)?",
            "哪个连接词表示“尽管如此却、出乎意料的转折”？",
            [
              "infatti",
              "eppure",
              "insomma"
            ],
            1,
            "eppure 表示“尽管如此却/然而”；infatti 是“事实上/确实”，insomma 是“总之”。"
          ],
          [
            "Qual è la differenza tra «esibire» ed «esibirsi»?",
            "esibire 和 esibirsi 的区别是什么？",
            [
              "esibire 是登台表演，esibirsi 是出示证件",
              "esibire 是出示/展示某物，esibirsi 是自己登台表演",
              "两者意思完全相同"
            ],
            1,
            "esibire il passaporto（出示护照）vs esibirsi in concerto（登台演出）。"
          ]
        ],
        "g": [
          [
            "ma / però / tuttavia / eppure / invece / insomma",
            "但是 / 不过 / 然而(书面) / 尽管如此却 / 相反地 / 总之（六大阅读核心连接词）"
          ],
          [
            "conoscere vs sapere",
            "认识/熟悉(人、地方、文化) vs 知道(事实)/会做(技能)（易混动词辨析）"
          ],
          [
            "esibirsi",
            "登台表演、献艺（vs 及物 esibire 出示证件）（反身动词）"
          ],
          [
            "frequentare / accogliere / richiedere / affrontare",
            "常去/就读 / 热情接待 / 需要、要求 / 面对、应对（A2 高频进阶动词）"
          ],
          [
            "facoltà / conservatorio / giurisprudenza",
            "学院 / 音乐学院 / 法学专业（大学专业词汇）"
          ],
          [
            "gratis / disponibile / soddisfatto",
            "免费的(不变形) / 有空的、可用的 / 满意的（实用形容词/副词）"
          ]
        ]
      },
      {
        "id": "u17-fretta",
        "title": "Una mattina di fretta, ma finita bene",
        "zh": "一个匆忙却结局美好的早晨",
        "kind": "单元综合短文",
        "level": "A2",
        "audio": "audio/r/u17-fretta.m4a",
        "s": [
          [
            "Stamattina mi sono svegliato ancora assonnato e ho notato subito che era già tardi!",
            "今天早上我醒来还迷迷糊糊的，立刻发现已经很晚了！"
          ],
          [
            "Avevo una grande fretta, perché non volevo ritardare alla lezione delle nove.",
            "我赶得不得了，因为我不想九点的课迟到。"
          ],
          [
            "Prima di uscire ho cercato le chiavi dappertutto, ma per un attimo ho creduto di averle perse.",
            "出门前我到处找钥匙，有一瞬间我甚至以为把它们弄丢了。"
          ],
          [
            "Poi le ho trovate sotto un giornale che avevo sfogliato ieri sera, e ho tirato un sospiro di sollievo!",
            "后来我在昨晚随手翻过的报纸下面找到了它们，长舒了一口气！"
          ],
          [
            "Sulla strada camminavo velocissimo, mentre la gente intorno passeggiava adagio verso il bar.",
            "路上我走得飞快，而周围的人都慢悠悠地往咖啡馆溜达。"
          ],
          [
            "All'improvviso ho incontrato la mia amica Chiara vicino all'aula: anche lei aveva dimenticato gli appunti!",
            "突然我在教室附近遇到了朋友基娅拉：她也忘带笔记了！"
          ],
          [
            "«Non ti preoccupare, ho almeno due copie extra nel mio zaino!» le ho spiegato sorridendo.",
            "“别担心，我书包里至少多带了两份！”我笑着跟她解释。"
          ],
          [
            "Alla fine siamo arrivati pronti prima del professore e a mezzogiorno abbiamo pranzato insieme chiacchierando con calma!",
            "最后我们赶在教授前面准时到了，中午还一起吃了午饭，悠闲地聊了个痛快！"
          ]
        ],
        "notes": [
          {
            "word": "fretta / adagio",
            "pos": "快慢反义词",
            "zh": "匆忙、赶时间 / 慢慢地、悠闲地",
            "form": "avere fretta（赶时间）, andare di fretta（匆匆忙忙）；adagio = piano（慢慢地）",
            "usage": "Scusa, oggi ho molta fretta!（抱歉，我今天特别赶时间！）"
          },
          {
            "word": "cercare vs trovare",
            "pos": "配对动词",
            "zh": "寻找（过程）vs 找到（结果）",
            "form": "中文常混用“找”，意大利语分得清：cerco le chiavi（找钥匙）→ le ho trovate（找到了）",
            "usage": "Cerco un libro ma non lo trovo.（我在找一本书但找不到。）"
          },
          {
            "word": "sfogliare vs sbagliare",
            "pos": "易混形近词",
            "zh": "翻阅(书报) vs 犯错、弄错",
            "form": "别看混拼写！sfogliare（foglio=纸页 → 翻页）vs sbagliare（sbaglio=错误 → 弄错）",
            "usage": "Sfoglio un giornale al bar.（我在咖啡馆翻报纸。）"
          },
          {
            "word": "assonnato / improvviso / almeno",
            "pos": "高频描写词",
            "zh": "困倦的 / 突然的 / 至少",
            "form": "all'improvviso（突然之间）；almeno（至少，不变形）",
            "usage": "Dormo almeno sette ore ogni notte.（我每晚至少睡七小时。）"
          },
          {
            "word": "chiacchierare / pranzare / ritardare",
            "pos": "日常高频动词",
            "zh": "闲聊 / 吃午饭 / 迟到、延误",
            "form": "chiacchierare con gli amici（和朋友闲聊）；il treno ritarda（火车晚点）",
            "usage": "Abbiamo pranzato e chiacchierato per un'ora."
          }
        ],
        "patterns": [
          {
            "pattern": "cercare（找）→ trovare（找到） / dimenticare（忘记）→ ricordare（记得）",
            "inText": "ho cercato le chiavi ... le ho trovate ... aveva dimenticato gli appunti",
            "explain": "把动词成对放在故事里记，阅读时瞬间就能反应出动作逻辑。",
            "examples": [
              "Ho cercato il mio telefono ovunque e finalmente l'ho trovato! — 我到处找手机，终于找到了！"
            ]
          }
        ],
        "q": [
          [
            "Che cosa significa il verbo «sfogliare»?",
            "动词 sfogliare 是什么意思？",
            [
              "犯错",
              "翻阅（书、报纸）",
              "忘记"
            ],
            1,
            "sfogliare 来自 foglio（纸页），意思是“翻阅”；sbagliare 才是“犯错”。"
          ],
          [
            "Quale parola significa «慢慢地、悠闲地»?",
            "文中哪个词意思是“慢慢地”？",
            [
              "fretta",
              "adagio",
              "almeno"
            ],
            1,
            "adagio = 慢慢地（音乐里也是“柔板”）；fretta 是匆忙。"
          ]
        ],
        "g": [
          [
            "fretta / adagio",
            "匆忙、赶时间 / 慢慢地、悠闲地（快慢反义词）"
          ],
          [
            "cercare vs trovare",
            "寻找（过程）vs 找到（结果）（配对动词）"
          ],
          [
            "sfogliare vs sbagliare",
            "翻阅(书报) vs 犯错、弄错（易混形近词）"
          ],
          [
            "assonnato / improvviso / almeno",
            "困倦的 / 突然的 / 至少（高频描写词）"
          ],
          [
            "chiacchierare / pranzare / ritardare",
            "闲聊 / 吃午饭 / 迟到、延误（日常高频动词）"
          ]
        ]
      },
      {
        "id": "u17-orale",
        "title": "Prepararsi all'esame orale: strategie e sicurezza",
        "zh": "备战意大利语口语考试：策略、连接词与自信表达",
        "kind": "口语情景",
        "level": "A2",
        "audio": "audio/r/u17-orale.m4a",
        "s": [
          [
            "Tra pochi giorni ho l'esame orale di italiano e, sinceramente, sono un po' nervoso.",
            "过几天我就有意大利语口语考试了，说实话，我有点紧张。"
          ],
          [
            "È normalissimo! Prima di tutto, ricorda che i professori vogliono sentirti comunicare, non cercano la perfezione.",
            "这太正常了！首先记住，教授们想听你交流，并不是在追求完美。"
          ],
          [
            "Ma se dimentico una parola difficile nel mezzo di una frase, che cosa devo fare?",
            "但如果我在句子中间忘了某个难词，我该怎么办？"
          ],
          [
            "Non fermarti in silenzio! Puoi spiegare il concetto con parole più semplici oppure usare un sinonimo.",
            "千万别沉默卡壳！你可以用更简单的词解释概念，或者换个近义词。"
          ],
          [
            "Ottimo consiglio! E quali espressioni mi aiutano a collegare meglio le idee?",
            "超棒的建议！那哪些表达能帮我更好地把想法串联起来？"
          ],
          [
            "Usa connettivi come 'prima di tutto', 'inoltre', 'per esempio', 'secondo me' e 'infine'.",
            "用这些连接词：比如「首先」「此外」「例如」「在我看来」和「最后」。"
          ],
          [
            "E se il professore fa una domanda che non capisco subito al cento per cento?",
            "那如果教授问了一个我一时没百分之百听懂的问题呢？"
          ],
          [
            "Chiedi tranquillamente: 'Scusi, potrebbe ripetere la domanda, per favore?' oppure 'Intende dire…?'",
            "坦然地问：「不好意思，请问您能把问题重复一遍吗？」或者「您的意思是……？」"
          ],
          [
            "Così guadagno anche qualche secondo per organizzare la risposta con calma!",
            "这样我还能争取几秒钟，冷静地组织回答！"
          ],
          [
            "Esatto! Se parli con chiarezza, colleghi bene le frasi e sorridi, farai un'ottima figura.",
            "没错！只要你表达清晰、句子衔接自然并且面带微笑，你一定会表现非常出色。"
          ]
        ],
        "notes": [
          {
            "word": "prima di tutto / inoltre / infine",
            "pos": "逻辑连接词",
            "zh": "首先 / 此外 / 最后",
            "form": "口语长回答的骨架词，避免只会说 e… e…",
            "usage": "Prima di tutto studio, inoltre faccio sport, infine mi riposo."
          },
          {
            "word": "secondo me",
            "pos": "观点引导词",
            "zh": "在我看来；我认为",
            "form": "比 io penso che 更轻快自然，且后面直接用陈述式",
            "usage": "Secondo me Milano è una città molto stimolante."
          },
          {
            "word": "potrebbe ripetere…?",
            "pos": "条件式礼貌请求",
            "zh": "您能重复一下吗？",
            "form": "potere 的尊称条件式，考场救命金句！",
            "usage": "Scusi, potrebbe parlare un po' più lentamente?"
          },
          {
            "word": "Intende dire…?",
            "pos": "确认理解句",
            "zh": "您的意思是……吗？",
            "form": "intendere 的尊称现在时",
            "usage": "Scusi, intende dire la mia vita a Milano?"
          },
          {
            "word": "guadagnare tempo",
            "pos": "动词短语",
            "zh": "争取时间",
            "form": "guadagnare（赢得/赚取）+ tempo",
            "usage": "Così guadagno qualche secondo per pensare."
          },
          {
            "word": "fare un'ottima figura",
            "pos": "地道惯用语",
            "zh": "表现出色；留下极好印象",
            "form": "fare bella/ottima figura（反义：fare brutta figura 出丑）",
            "usage": "All'esame orale farai un'ottima figura!"
          }
        ],
        "patterns": [
          {
            "pattern": "口语长回答四步骨架：Prima di tutto… → Inoltre… → Per esempio… → Infine / Secondo me…",
            "inText": "Usa connettivi come 'prima di tutto', 'inoltre', 'per esempio', 'secondo me' e 'infine'.",
            "explain": "博科尼口语考试拿高分的秘密武器：即使词汇简单，只要结构清晰、连接词自然，分数就会显著拉高！",
            "examples": [
              "Prima di tutto mi piace Milano per l'università; inoltre ci sono tanti musei.",
              "Per esempio, la domenica vado spesso ai Navigli."
            ]
          },
          {
            "pattern": "考场救命三连（没听清 / 忘词 / 争取思考时间）",
            "inText": "Scusi, potrebbe ripetere la domanda, per favore? / Intende dire…?",
            "explain": "绝对不要干坐着沉默或说英文！用纯正意大利语请考官重复或解释，本身就是交际能力加分项。",
            "examples": [
              "Scusi, non ho capito bene l'ultima parola.",
              "È una domanda interessante, ci penso un attimo…"
            ]
          },
          {
            "pattern": "Se + 现在时，+ 祈使式/将来时（条件句）",
            "inText": "Se parli con chiarezza, farai un'ottima figura.",
            "explain": "表达「如果……就会……」的现实条件句，从句用现在时，主句用将来时或祈使式。",
            "examples": [
              "Se ripassi ogni giorno, supererai l'esame facilmente. 如果你每天复习，就会轻松过考。",
              "Se hai dubbi, chiedi subito al professore. 如果有疑问，马上问老师。"
            ]
          }
        ],
        "q": [
          [
            "Che cosa bisogna fare se si dimentica una parola durante l'esame orale?",
            "口语考试时如果忘了一个词该怎么办？",
            [
              "Restare in silenzio.",
              "Spiegare il concetto con parole più semplici o usare un sinonimo.",
              "Rispondere in inglese."
            ],
            1,
            "文中建议：Non fermarti in silenzio! Puoi spiegare il concetto con parole più semplici oppure usare un sinonimo。"
          ],
          [
            "Quale frase è utile se non si capisce subito la domanda del professore?",
            "如果一时没听懂教授的问题，哪句话很有用？",
            [
              "Non lo so, basta.",
              "Scusi, potrebbe ripetere la domanda, per favore?",
              "Andiamo avanti."
            ],
            1,
            "文中给出了考场救命句：Scusi, potrebbe ripetere la domanda, per favore?。"
          ]
        ]
      }
    ]
  }
];
