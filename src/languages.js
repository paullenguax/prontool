export const LANGUAGE_DATA = {
  "english": {
    "name": "English (British RP)",
    "flag": "🇬🇧",
    "defaultVoice": "male",
    "notes": [
      { "topic": "Accent", "text": "Standard Southern British English (\"RP\"), the accent described in British learner dictionaries." },
      { "topic": "Layout", "text": "The Underhill layout used in UK teaching: monophthongs in three rows by tongue height, long/short pairs side by side (iː ɪ | ʊ uː); diphthongs grouped by the sound they glide to (→ə, →ɪ, →ʊ)." },
      { "topic": "Symbols", "text": "Symbols follow British dictionaries (Cambridge, Oxford, Longman): e for DRESS, r for the r sound. Phonetically r is an approximant [ɹ], but the dictionaries write r and learners will cross-reference them." },
      { "topic": "Keywords", "text": "Vowel keywords are Wells's lexical sets (fleece, kit, foot …), the standard reference words used in accent descriptions." },
      { "topic": "Not shown", "text": "Weak forms, the glottal stop, dark l and other allophones: this chart shows phonemes, the sounds that distinguish words." }
    ],
    "sections": [
      {
        "title": "Monophthongs",
        "subtitle": "Arranged by tongue position: front → back, close → open",
        "category": "vowel",
        "subtype": "oral",
        "rows": [
          [
            { "ipa": "iː", "example": "fleece", "highlighted": "fl[ee]ce", "description": "close front unrounded vowel" },
            { "ipa": "ɪ", "example": "kit", "highlighted": "k[i]t", "description": "near-close front unrounded vowel" },
            { "ipa": "ʊ", "example": "foot", "highlighted": "f[oo]t", "description": "near-close back rounded vowel" },
            { "ipa": "uː", "example": "goose", "highlighted": "g[oo]se", "description": "close back rounded vowel" }
          ],
          [
            { "ipa": "e", "example": "dress", "highlighted": "dr[e]ss", "description": "mid front unrounded vowel" },
            { "ipa": "ə", "example": "comma", "highlighted": "comm[a]", "description": "mid central vowel (schwa)" },
            { "ipa": "ɜː", "example": "nurse", "highlighted": "n[ur]se", "description": "open-mid central unrounded vowel" },
            { "ipa": "ɔː", "example": "thought", "highlighted": "th[ough]t", "description": "open-mid back rounded vowel" }
          ],
          [
            { "ipa": "æ", "example": "trap", "highlighted": "tr[a]p", "description": "near-open front unrounded vowel" },
            { "ipa": "ʌ", "example": "strut", "highlighted": "str[u]t", "description": "open-mid back unrounded vowel" },
            { "ipa": "ɑː", "example": "palm", "highlighted": "p[a]lm", "description": "open back unrounded vowel" },
            { "ipa": "ɒ", "example": "lot", "highlighted": "l[o]t", "description": "open back rounded vowel" }
          ]
        ]
      },
      {
        "title": "Diphthongs",
        "subtitle": "Closing (→ɪ, →ʊ) and centring (→ə)",
        "category": "diphthong",
        "subtype": "diphthong",
        "rows": [
          [
            { "ipa": "ɪə", "example": "near", "highlighted": "n[ea]r", "description": "centring diphthong" },
            { "ipa": "eɪ", "example": "face", "highlighted": "f[a]ce", "description": "closing diphthong to [ɪ]" },
            null
          ],
          [
            { "ipa": "ʊə", "example": "cure", "highlighted": "c[ure]", "description": "centring diphthong" },
            { "ipa": "ɔɪ", "example": "choice", "highlighted": "ch[oi]ce", "description": "closing diphthong to [ɪ]" },
            { "ipa": "əʊ", "example": "goat", "highlighted": "g[oa]t", "description": "closing diphthong to [ʊ]" }
          ],
          [
            { "ipa": "eə", "example": "square", "highlighted": "squ[are]", "description": "centring diphthong" },
            { "ipa": "aɪ", "example": "price", "highlighted": "pr[i]ce", "description": "closing diphthong to [ɪ]" },
            { "ipa": "aʊ", "example": "mouth", "highlighted": "m[ou]th", "description": "closing diphthong to [ʊ]" }
          ]
        ]
      },
      {
        "title": "Consonants",
        "subtitle": "Voiceless · Voiced · Sonorants",
        "category": "consonant",
        "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
        "rows": [
          [
            { "ipa": "p",  "example": "pin",    "highlighted": "[p]in",     "needsSchwa": true, "description": "voiceless bilabial stop" },
            { "ipa": "f",  "example": "fin",    "highlighted": "[f]in",     "needsSchwa": true, "description": "voiceless labiodental fricative" },
            { "ipa": "θ",  "example": "thin",   "highlighted": "[th]in",    "needsSchwa": true, "description": "voiceless dental fricative" },
            { "ipa": "t",  "example": "tin",    "highlighted": "[t]in",     "needsSchwa": true, "description": "voiceless alveolar stop" },
            { "ipa": "s",  "example": "sin",    "highlighted": "[s]in",     "needsSchwa": true, "description": "voiceless alveolar fricative" },
            { "ipa": "ʃ",  "example": "shin",   "highlighted": "[sh]in",    "needsSchwa": true, "description": "voiceless postalveolar fricative" },
            { "ipa": "tʃ", "example": "chin",   "highlighted": "[ch]in",    "needsSchwa": true, "description": "voiceless postalveolar affricate" },
            { "ipa": "k",  "example": "kin",    "highlighted": "[k]in",     "needsSchwa": true, "description": "voiceless velar stop" },
            { "ipa": "h",  "example": "hint",   "highlighted": "[h]int",    "needsSchwa": true, "description": "voiceless glottal fricative" }
          ],
          [
            { "ipa": "b",  "example": "bin",    "highlighted": "[b]in",     "needsSchwa": true, "description": "voiced bilabial stop" },
            { "ipa": "v",  "example": "vim",    "highlighted": "[v]im",     "needsSchwa": true, "description": "voiced labiodental fricative" },
            { "ipa": "ð",  "example": "this",   "highlighted": "[th]is",    "needsSchwa": true, "description": "voiced dental fricative" },
            { "ipa": "d",  "example": "din",    "highlighted": "[d]in",     "needsSchwa": true, "description": "voiced alveolar stop" },
            { "ipa": "z",  "example": "zoo",    "highlighted": "[z]oo",     "needsSchwa": true, "description": "voiced alveolar fricative" },
            { "ipa": "ʒ",  "example": "vision", "highlighted": "vi[s]ion",  "needsSchwa": true, "description": "voiced postalveolar fricative" },
            { "ipa": "dʒ", "example": "gin",    "highlighted": "[g]in",     "needsSchwa": true, "description": "voiced postalveolar affricate" },
            { "ipa": "g",  "example": "give",   "highlighted": "[g]ive",    "needsSchwa": true, "description": "voiced velar stop" },
            null
          ],
          [
            { "ipa": "m",  "example": "map",    "highlighted": "[m]ap",     "needsSchwa": true, "description": "bilabial nasal" },
            { "ipa": "n",  "example": "nap",    "highlighted": "[n]ap",     "needsSchwa": true, "description": "alveolar nasal" },
            { "ipa": "ŋ",  "example": "sing",   "highlighted": "si[ng]",                        "description": "velar nasal" },
            { "ipa": "w",  "example": "win",    "highlighted": "[w]in",     "needsSchwa": true, "description": "labial-velar approximant" },
            { "ipa": "l",  "example": "lip",    "highlighted": "[l]ip",     "needsSchwa": true, "description": "alveolar lateral approximant" },
            { "ipa": "r",  "example": "rip",    "highlighted": "[r]ip",     "needsSchwa": true, "description": "alveolar approximant (written r, pronounced [ɹ])" },
            { "ipa": "j",  "example": "yes",    "highlighted": "[y]es",     "needsSchwa": true, "description": "palatal approximant" }
          ]
        ]
      }
    ]
  },

  "american_english": {
    "name": "English (General American)",
    "flag": "🇺🇸",
    "defaultVoice": "male",
    "notes": [
      { "topic": "Accent", "text": "General American, the accent described in American dictionaries." },
      { "topic": "Layout", "text": "Same grid as the British chart, so each keyword sits in the same cell across variants. R-colored vowels have their own block because they are a defining feature of American English." },
      { "topic": "Symbols", "text": "ɛ for DRESS (American dictionary convention); ɝ for stressed NURSE and ɚ for the unstressed vowel in letter. ɔ (thought) is kept although many Americans merge it with ɑ (the cot-caught merger)." },
      { "topic": "Diphthongs", "text": "English diphthongs use the established English-teaching symbols (eɪ, aɪ, oʊ) rather than the j/w glide notation used for the other languages, so learners can match them to dictionaries." },
      { "topic": "Not shown", "text": "The flap in butter ([ɾ]) and other allophones: this chart shows phonemes." }
    ],
    "sections": [
      {
        "title": "Monophthongs",
        "subtitle": "Rows: close / mid / open. Columns: front → back",
        "category": "vowel",
        "at": [1, 1],
        "subtype": "oral",
        "rows": [
          [
            { "ipa": "i", "example": "fleece", "highlighted": "fl[ee]ce", "description": "close front unrounded vowel" },
            { "ipa": "ɪ", "example": "kit", "highlighted": "k[i]t", "description": "near-close front unrounded vowel" },
            { "ipa": "ʊ", "example": "foot", "highlighted": "f[oo]t", "description": "near-close back rounded vowel" },
            { "ipa": "u", "example": "goose", "highlighted": "g[oo]se", "description": "close back rounded vowel" }
          ],
          [
            { "ipa": "ɛ", "example": "dress", "highlighted": "dr[e]ss", "description": "open-mid front unrounded vowel" },
            { "ipa": "ə", "example": "comma", "highlighted": "comm[a]", "description": "mid central vowel (schwa)" },
            { "ipa": "ɝ", "example": "nurse", "highlighted": "n[ur]se", "description": "stressed r-colored mid central vowel" },
            { "ipa": "ɔ", "example": "thought", "highlighted": "th[ough]t", "description": "open-mid back rounded vowel" }
          ],
          [
            { "ipa": "æ", "example": "trap", "highlighted": "tr[a]p", "description": "near-open front unrounded vowel" },
            { "ipa": "ʌ", "example": "strut", "highlighted": "str[u]t", "description": "open-mid back unrounded vowel" },
            { "ipa": "ɑ", "example": "lot", "highlighted": "l[o]t", "description": "open back unrounded vowel" },
            null
          ]
        ]
      },
      {
        "title": "Diphthongs",
        "category": "diphthong",
        "at": [1, 6],
        "subtype": "diphthong",
        "rows": [
          [
            { "ipa": "eɪ", "example": "face", "highlighted": "f[a]ce", "description": "closing diphthong to [ɪ]" },
            null
          ],
          [
            { "ipa": "ɔɪ", "example": "choice", "highlighted": "ch[oi]ce", "description": "closing diphthong to [ɪ]" },
            { "ipa": "oʊ", "example": "goat", "highlighted": "g[oa]t", "description": "closing diphthong to [ʊ]" }
          ],
          [
            { "ipa": "aɪ", "example": "price", "highlighted": "pr[i]ce", "description": "closing diphthong to [ɪ]" },
            { "ipa": "aʊ", "example": "mouth", "highlighted": "m[ou]th", "description": "closing diphthong to [ʊ]" }
          ]
        ]
      },
      {
        "title": "R-colored Vowels",
        "subtitle": "Rows by starting height; ɚ is the unstressed r-colored vowel",
        "category": "vowel",
        "at": [1, 9],
        "subtype": "oral",
        "rows": [
          [
            { "ipa": "ɪɚ", "example": "near", "highlighted": "n[ea]r", "description": "near r-colored" },
            null,
            { "ipa": "ʊɚ", "example": "cure", "highlighted": "c[ure]", "description": "cure r-colored" }
          ],
          [
            { "ipa": "ɛɚ", "example": "square", "highlighted": "squ[are]", "description": "square r-colored" },
            { "ipa": "ɚ", "example": "letter", "highlighted": "lett[er]", "description": "unstressed r-colored mid central vowel" },
            { "ipa": "ɔɚ", "example": "north", "highlighted": "n[or]th", "description": "north / force r-colored" }
          ],
          [
            null,
            null,
            { "ipa": "ɑɚ", "example": "start", "highlighted": "st[ar]t", "description": "start r-colored" }
          ]
        ]
      },
      {
        "title": "Consonants",
        "category": "consonant",
        "at": [4, 1],
        "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
        "rows": [
          [
            { "ipa": "p", "example": "pin", "highlighted": "[p]in", "needsSchwa": true, "description": "voiceless bilabial stop" },
            { "ipa": "f", "example": "fin", "highlighted": "[f]in", "needsSchwa": true, "description": "voiceless labiodental fricative" },
            { "ipa": "θ", "example": "thin", "highlighted": "[th]in", "needsSchwa": true, "description": "voiceless dental fricative" },
            { "ipa": "t", "example": "tin", "highlighted": "[t]in", "needsSchwa": true, "description": "voiceless alveolar stop" },
            { "ipa": "s", "example": "sin", "highlighted": "[s]in", "needsSchwa": true, "description": "voiceless alveolar fricative" },
            { "ipa": "ʃ", "example": "shin", "highlighted": "[sh]in", "needsSchwa": true, "description": "voiceless postalveolar fricative" },
            { "ipa": "tʃ", "example": "chin", "highlighted": "[ch]in", "needsSchwa": true, "description": "voiceless postalveolar affricate" },
            { "ipa": "k", "example": "kin", "highlighted": "[k]in", "needsSchwa": true, "description": "voiceless velar stop" },
            { "ipa": "h", "example": "hint", "highlighted": "[h]int", "needsSchwa": true, "description": "voiceless glottal fricative" }
          ],
          [
            { "ipa": "b", "example": "bin", "highlighted": "[b]in", "needsSchwa": true, "description": "voiced bilabial stop" },
            { "ipa": "v", "example": "vim", "highlighted": "[v]im", "needsSchwa": true, "description": "voiced labiodental fricative" },
            { "ipa": "ð", "example": "this", "highlighted": "[th]is", "needsSchwa": true, "description": "voiced dental fricative" },
            { "ipa": "d", "example": "din", "highlighted": "[d]in", "needsSchwa": true, "description": "voiced alveolar stop" },
            { "ipa": "z", "example": "zoo", "highlighted": "[z]oo", "needsSchwa": true, "description": "voiced alveolar fricative" },
            { "ipa": "ʒ", "example": "vision", "highlighted": "vi[s]ion", "needsSchwa": true, "description": "voiced postalveolar fricative" },
            { "ipa": "dʒ", "example": "gin", "highlighted": "[g]in", "needsSchwa": true, "description": "voiced postalveolar affricate" },
            { "ipa": "g", "example": "give", "highlighted": "[g]ive", "needsSchwa": true, "description": "voiced velar stop" },
            null
          ],
          [
            { "ipa": "m", "example": "map", "highlighted": "[m]ap", "needsSchwa": true, "description": "bilabial nasal" },
            { "ipa": "n", "example": "nap", "highlighted": "[n]ap", "needsSchwa": true, "description": "alveolar nasal" },
            { "ipa": "ŋ", "example": "sing", "highlighted": "si[ng]", "description": "velar nasal" },
            { "ipa": "w", "example": "win", "highlighted": "[w]in", "needsSchwa": true, "description": "labial-velar approximant" },
            { "ipa": "l", "example": "lip", "highlighted": "[l]ip", "needsSchwa": true, "description": "alveolar lateral approximant" },
            { "ipa": "ɹ", "example": "rip", "highlighted": "[r]ip", "needsSchwa": true, "description": "alveolar approximant" },
            { "ipa": "j", "example": "yes", "highlighted": "[y]es", "needsSchwa": true, "description": "palatal approximant" }
          ]
        ]
      }
    ]
  },

 "australian_english": {
  "name": "English (General Australian)",
  "flag": "🇦🇺",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Accent", "text": "General Australian English." },
    { "topic": "Symbols", "text": "Cox & Palethorpe (2007), the modern standard description of Australian English: ʉː, ɐː, ɑe, æɔ, əʉ. Older materials (the Mitchell system) use RP-like symbols such as uː, aɪ, aʊ." },
    { "topic": "Layout", "text": "Same grid as the British chart, so each keyword sits in the same cell. SQUARE (eː) is a long monophthong in Australian English, but it sits where RP eə sits so the charts line up." }
  ],
  "sections": [
    {
      "title": "Monophthongs",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "iː", "example": "fleece", "highlighted": "fl[ee]ce", "description": "close front unrounded vowel" },
          { "ipa": "ɪ", "example": "kit", "highlighted": "k[i]t", "description": "near-close front unrounded vowel" },
          { "ipa": "ʊ", "example": "foot", "highlighted": "f[oo]t", "description": "near-close back rounded vowel" },
          { "ipa": "ʉː", "example": "goose", "highlighted": "g[oo]se", "description": "close central rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "dress", "highlighted": "dr[e]ss", "description": "mid front unrounded vowel" },
          { "ipa": "ə", "example": "comma", "highlighted": "comm[a]", "description": "mid central vowel (schwa)" },
          { "ipa": "ɜː", "example": "nurse", "highlighted": "n[ur]se", "description": "open-mid central unrounded vowel" },
          { "ipa": "oː", "example": "thought", "highlighted": "th[ough]t", "description": "mid back rounded vowel" }
        ],
        [
          { "ipa": "æ", "example": "trap", "highlighted": "tr[a]p", "description": "near-open front unrounded vowel" },
          { "ipa": "ɐ", "example": "strut", "highlighted": "str[u]t", "description": "near-open central unrounded vowel" },
          { "ipa": "ɐː", "example": "palm", "highlighted": "p[a]lm", "description": "long near-open central unrounded vowel" },
          { "ipa": "ɔ", "example": "lot", "highlighted": "l[o]t", "description": "open-mid back rounded vowel" }
        ]
      ]
    },
    {
      "title": "Diphthongs",
      "category": "diphthong",
      "subtype": "diphthong",
      "rows": [
        [
          { "ipa": "ɪə", "example": "near", "highlighted": "n[ea]r", "description": "centring diphthong" },
          { "ipa": "æɪ", "example": "face", "highlighted": "f[a]ce", "description": "closing diphthong to [ɪ]" },
          null
        ],
        [
          { "ipa": "ʊə", "example": "cure", "highlighted": "c[ure]", "description": "centring diphthong" },
          { "ipa": "oɪ", "example": "choice", "highlighted": "ch[oi]ce", "description": "closing diphthong to [ɪ]" },
          { "ipa": "əʉ", "example": "goat", "highlighted": "g[oa]t", "description": "closing diphthong to [ʉ]" }
        ],
        [
          { "ipa": "eː", "example": "square", "highlighted": "squ[are]", "description": "long mid front (monophthongized)" },
          { "ipa": "ɑe", "example": "price", "highlighted": "pr[i]ce", "description": "closing diphthong to [e]" },
          { "ipa": "æɔ", "example": "mouth", "highlighted": "m[ou]th", "description": "closing diphthong to [ɔ]" }
        ]
      ]
    },
    {
      "title": "Consonants",
      "category": "consonant",
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "pin", "highlighted": "[p]in", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "f", "example": "fin", "highlighted": "[f]in", "needsSchwa": true, "description": "voiceless labiodental fricative" },
          { "ipa": "θ", "example": "thin", "highlighted": "[th]in", "needsSchwa": true, "description": "voiceless dental fricative" },
          { "ipa": "t", "example": "tin", "highlighted": "[t]in", "needsSchwa": true, "description": "voiceless alveolar stop" },
          { "ipa": "s", "example": "sin", "highlighted": "[s]in", "needsSchwa": true, "description": "voiceless alveolar fricative" },
          { "ipa": "ʃ", "example": "shin", "highlighted": "[sh]in", "needsSchwa": true, "description": "voiceless postalveolar fricative" },
          { "ipa": "tʃ", "example": "chin", "highlighted": "[ch]in", "needsSchwa": true, "description": "voiceless postalveolar affricate" },
          { "ipa": "k", "example": "kin", "highlighted": "[k]in", "needsSchwa": true, "description": "voiceless velar stop" },
          { "ipa": "h", "example": "hint", "highlighted": "[h]int", "needsSchwa": true, "description": "voiceless glottal fricative" }
        ],
        [
          { "ipa": "b", "example": "bin", "highlighted": "[b]in", "needsSchwa": true, "description": "voiced bilabial stop" },
          { "ipa": "v", "example": "vim", "highlighted": "[v]im", "needsSchwa": true, "description": "voiced labiodental fricative" },
          { "ipa": "ð", "example": "this", "highlighted": "[th]is", "needsSchwa": true, "description": "voiced dental fricative" },
          { "ipa": "d", "example": "din", "highlighted": "[d]in", "needsSchwa": true, "description": "voiced alveolar stop" },
          { "ipa": "z", "example": "zoo", "highlighted": "[z]oo", "needsSchwa": true, "description": "voiced alveolar fricative" },
          { "ipa": "ʒ", "example": "vision", "highlighted": "vi[s]ion", "needsSchwa": true, "description": "voiced postalveolar fricative" },
          { "ipa": "dʒ", "example": "gin", "highlighted": "[g]in", "needsSchwa": true, "description": "voiced postalveolar affricate" },
          { "ipa": "g", "example": "give", "highlighted": "[g]ive", "needsSchwa": true, "description": "voiced velar stop" },
          null
        ],
        [
          { "ipa": "m", "example": "map", "highlighted": "[m]ap", "needsSchwa": true, "description": "bilabial nasal" },
          { "ipa": "n", "example": "nap", "highlighted": "[n]ap", "needsSchwa": true, "description": "alveolar nasal" },
          { "ipa": "ŋ", "example": "sing", "highlighted": "si[ng]", "description": "velar nasal" },
          { "ipa": "w", "example": "win", "highlighted": "[w]in", "needsSchwa": true, "description": "labial-velar approximant" },
          { "ipa": "l", "example": "lip", "highlighted": "[l]ip", "needsSchwa": true, "description": "alveolar lateral approximant" },
          { "ipa": "ɹ", "example": "rip", "highlighted": "[r]ip", "needsSchwa": true, "description": "alveolar approximant" },
          { "ipa": "j", "example": "yes", "highlighted": "[y]es", "needsSchwa": true, "description": "palatal approximant" }
        ]
      ]
    }
  ]
},



"spanish": {
  "name": "Spanish (Castilian)",
  "flag": "🇪🇸",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Accent", "text": "Castilian (northern-central Spain)." },
    { "topic": "Symbols", "text": "θ (cero) is distinctively Castilian; most of Latin America uses s. ʎ (llave) is the traditional standard, but most speakers today pronounce it like ʝ (yo) (\"yeísmo\")." },
    { "topic": "b, d, g", "text": "Between vowels b, d, g soften to [β ð ɣ]. These are variants of the same sounds, so they are not shown separately." },
    { "topic": "Diphthongs", "text": "Written with j and w for the glide, the same notation as for every non-English language here: falling diphthongs glide to j/w (aj, aw), rising ones start from j/w (ja, wa)." }
  ],
  "sections": [
    {
      "title": "Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "sí", "highlighted": "s[í]", "description": "close front unrounded vowel" },
          null,
          { "ipa": "u", "example": "tú", "highlighted": "t[ú]", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "mes", "highlighted": "m[e]s", "description": "mid front unrounded vowel" },
          null,
          { "ipa": "o", "example": "sol", "highlighted": "s[o]l", "description": "mid back rounded vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "casa", "highlighted": "c[a]sa", "description": "open central unrounded vowel" },
          null
        ]
      ]
    },
    {
      "title": "Diphthongs",
      "subtitle": "Row 1: falling (gliding to j, w). Row 2: rising (from j, w)",
      "category": "diphthong",
      "at": [1, 5],
      "subtype": "diphthong",
      "rows": [
        [
          { "ipa": "ej", "example": "seis", "highlighted": "s[ei]s", "description": "falling diphthong to [j]" },
          { "ipa": "oj", "example": "hoy", "highlighted": "h[oy]", "description": "falling diphthong to [j]" },
          { "ipa": "aj", "example": "baile", "highlighted": "b[ai]le", "description": "falling diphthong to [j]" },
          { "ipa": "ew", "example": "Europa", "highlighted": "[Eu]ropa", "description": "falling diphthong to [w]" },
          { "ipa": "aw", "example": "auto", "highlighted": "[au]to", "description": "falling diphthong to [w]" }
        ],
        [
          { "ipa": "je", "example": "bien", "highlighted": "b[ie]n", "description": "rising diphthong from [j]" },
          { "ipa": "jo", "example": "radio", "highlighted": "rad[io]", "description": "rising diphthong from [j]" },
          { "ipa": "ja", "example": "piano", "highlighted": "p[ia]no", "description": "rising diphthong from [j]" },
          { "ipa": "we", "example": "bueno", "highlighted": "b[ue]no", "description": "rising diphthong from [w]" },
          { "ipa": "wa", "example": "agua", "highlighted": "ag[ua]", "description": "rising diphthong from [w]" }
        ]
      ]
    },
    {
      "title": "Consonants",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "padre", "highlighted": "[p]adre", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "f", "example": "foco", "highlighted": "[f]oco", "description": "voiceless labiodental fricative" },
          { "ipa": "θ", "example": "cero", "highlighted": "[c]ero", "description": "voiceless dental fricative (Castilian)" },
          { "ipa": "t", "example": "toro", "highlighted": "[t]oro", "needsSchwa": true, "description": "voiceless dental stop" },
          { "ipa": "s", "example": "sol", "highlighted": "[s]ol", "description": "voiceless alveolar fricative" },
          { "ipa": "tʃ", "example": "chico", "highlighted": "[ch]ico", "needsSchwa": true, "description": "voiceless postalveolar affricate" },
          { "ipa": "k", "example": "casa", "highlighted": "[c]asa", "needsSchwa": true, "description": "voiceless velar stop" },
          { "ipa": "x", "example": "jota", "highlighted": "[j]ota", "description": "voiceless velar fricative" }
        ],
        [
          { "ipa": "b", "example": "barco", "highlighted": "[b]arco", "description": "voiced bilabial stop/fricative" },
          null,
          null,
          { "ipa": "d", "example": "dedo", "highlighted": "[d]edo", "description": "voiced dental stop/fricative" },
          null,
          { "ipa": "ʝ", "example": "yo", "highlighted": "[y]o", "description": "voiced palatal fricative" },
          { "ipa": "g", "example": "gato", "highlighted": "[g]ato", "description": "voiced velar stop/fricative" },
          null
        ],
        [
          { "ipa": "m", "example": "mano", "highlighted": "[m]ano", "description": "bilabial nasal" },
          { "ipa": "n", "example": "nada", "highlighted": "[n]ada", "description": "alveolar nasal" },
          { "ipa": "ɲ", "example": "niño", "highlighted": "ni[ñ]o", "description": "palatal nasal" },
          { "ipa": "l", "example": "lado", "highlighted": "[l]ado", "description": "alveolar lateral approximant" },
          { "ipa": "ɾ", "example": "caro", "highlighted": "ca[r]o", "description": "alveolar flap (single tap)" },
          { "ipa": "r", "example": "perro", "highlighted": "pe[rr]o", "description": "alveolar trill" },
          { "ipa": "ʎ", "example": "llave", "highlighted": "[ll]ave", "description": "palatal lateral approximant" }
        ]
      ]
    }
  ]
}, 

"french": {
  "name": "French (Parisian)",
  "flag": "🇫🇷",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Accent", "text": "Standard Parisian French." },
    { "topic": "Symbols", "text": "œ̃ (un) is kept although many Parisian speakers now merge it with ɛ̃ (vin). ɑ (pâte) is not shown: it has merged with a for most speakers." },
    { "topic": "Layout", "text": "Mid vowels share one row (close-mid and open-mid) with the closer vowel on the outside (e ɛ … ɔ o), which is why the vowel block is wide." }
  ],
  "sections": [
    {
      "title": "Oral Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "si", "highlighted": "s[i]", "description": "close front unrounded vowel" },
          null,
          { "ipa": "y", "example": "tu", "highlighted": "t[u]", "description": "close front rounded vowel" },
          null,
          null,
          null,
          { "ipa": "u", "example": "vous", "highlighted": "v[ou]s", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "été", "highlighted": "[é]té", "description": "close-mid front unrounded vowel" },
          { "ipa": "ɛ", "example": "belle", "highlighted": "b[e]lle", "description": "open-mid front unrounded vowel" },
          { "ipa": "ø", "example": "deux", "highlighted": "d[eu]x", "description": "close-mid front rounded vowel" },
          { "ipa": "œ", "example": "peur", "highlighted": "p[eu]r", "description": "open-mid front rounded vowel" },
          { "ipa": "ə", "example": "le", "highlighted": "l[e]", "description": "mid central vowel (schwa)" },
          { "ipa": "ɔ", "example": "porte", "highlighted": "p[o]rte", "description": "open-mid back rounded vowel" },
          { "ipa": "o", "example": "beau", "highlighted": "b[eau]", "description": "close-mid back rounded vowel" }
        ],
        [
          { "ipa": "a", "example": "patte", "highlighted": "p[a]tte", "description": "open front unrounded vowel" },
          null,
          null,
          null,
          null,
          null,
          null
        ]
      ]
    },
    {
      "title": "Nasal Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 9],
      "subtype": "nasal",
      "rows": [
        [
          { "ipa": "ɛ̃", "example": "vin", "highlighted": "v[in]", "description": "open-mid front nasalized vowel" },
          { "ipa": "œ̃", "example": "un", "highlighted": "[un]", "description": "open-mid front rounded nasalized vowel" },
          { "ipa": "ɔ̃", "example": "bon", "highlighted": "b[on]", "description": "open-mid back nasalized vowel" }
        ],
        [
          null,
          null,
          { "ipa": "ɑ̃", "example": "blanc", "highlighted": "bl[an]c", "description": "open back nasalized vowel" }
        ]
      ]
    },
    {
      "title": "Consonants",
      "subtitle": "Voiceless · Voiced · Sonorants",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "pain", "highlighted": "[p]ain", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "f", "example": "feu", "highlighted": "[f]eu", "description": "voiceless labiodental fricative" },
          { "ipa": "t", "example": "tu", "highlighted": "[t]u", "needsSchwa": true, "description": "voiceless dental stop" },
          { "ipa": "s", "example": "sous", "highlighted": "[s]ous", "description": "voiceless alveolar fricative" },
          { "ipa": "ʃ", "example": "chat", "highlighted": "[ch]at", "description": "voiceless postalveolar fricative" },
          { "ipa": "k", "example": "cœur", "highlighted": "[c]œur", "needsSchwa": true, "description": "voiceless velar stop" }
        ],
        [
          { "ipa": "b", "example": "bain", "highlighted": "[b]ain", "description": "voiced bilabial stop" },
          { "ipa": "v", "example": "vous", "highlighted": "[v]ous", "description": "voiced labiodental fricative" },
          { "ipa": "d", "example": "doux", "highlighted": "[d]oux", "description": "voiced dental stop" },
          { "ipa": "z", "example": "rose", "highlighted": "ro[s]e", "description": "voiced alveolar fricative" },
          { "ipa": "ʒ", "example": "je", "highlighted": "[j]e", "description": "voiced postalveolar fricative" },
          { "ipa": "g", "example": "gare", "highlighted": "[g]are", "description": "voiced velar stop" }
        ],
        [
          { "ipa": "m", "example": "mais", "highlighted": "[m]ais", "description": "bilabial nasal" },
          { "ipa": "n", "example": "non", "highlighted": "[n]on", "description": "dental nasal" },
          { "ipa": "ɲ", "example": "agneau", "highlighted": "a[gn]eau", "description": "palatal nasal" },
          { "ipa": "l", "example": "lui", "highlighted": "[l]ui", "description": "alveolar lateral approximant" },
          { "ipa": "ʁ", "example": "rue", "highlighted": "[r]ue", "description": "uvular fricative" },
          { "ipa": "j", "example": "yeux", "highlighted": "[y]eux", "description": "palatal approximant" },
          { "ipa": "ɥ", "example": "huit", "highlighted": "[h]uit", "description": "labial-palatal approximant" },
          { "ipa": "w", "example": "oui", "highlighted": "[ou]i", "description": "labial-velar approximant" }
        ]
      ]
    }
  ]
},

"italian": {
  "name": "Italian (Standard)",
  "flag": "🇮🇹",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Accent", "text": "Standard Italian." },
    { "topic": "Geminates", "text": "Double consonants are a separate, meaning-changing feature in Italian (fato / fatto), so a selection is shown in their own block." },
    { "topic": "Symbols", "text": "ts and dz are both spelled z (zucchero, zero). Diphthongs use the j/w glide notation (aj, ja, wɔ)." }
  ],
  "sections": [
    {
      "title": "Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "vino", "highlighted": "v[i]no", "description": "close front unrounded vowel" },
          null,
          null,
          { "ipa": "u", "example": "luna", "highlighted": "l[u]na", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "mela", "highlighted": "m[e]la", "description": "close-mid front unrounded vowel" },
          { "ipa": "ɛ", "example": "bello", "highlighted": "b[e]llo", "description": "open-mid front unrounded vowel" },
          { "ipa": "ɔ", "example": "cosa", "highlighted": "c[o]sa", "description": "open-mid back rounded vowel" },
          { "ipa": "o", "example": "solo", "highlighted": "s[o]lo", "description": "close-mid back rounded vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "casa", "highlighted": "c[a]sa", "description": "open central unrounded vowel" },
          null,
          null
        ]
      ]
    },
    {
      "title": "Diphthongs",
      "subtitle": "Row 1: falling (gliding to j, w). Row 2: rising (from j, w)",
      "category": "diphthong",
      "at": [1, 6],
      "subtype": "diphthong",
      "rows": [
        [
          { "ipa": "ej", "example": "sei", "highlighted": "s[ei]", "description": "falling diphthong to [j]" },
          { "ipa": "aj", "example": "mai", "highlighted": "m[ai]", "description": "falling diphthong to [j]" },
          { "ipa": "ew", "example": "europeo", "highlighted": "[eu]ropeo", "description": "falling diphthong to [w]" },
          { "ipa": "aw", "example": "auto", "highlighted": "[au]to", "description": "falling diphthong to [w]" }
        ],
        [
          { "ipa": "je", "example": "ieri", "highlighted": "[ie]ri", "description": "rising diphthong j + e" },
          { "ipa": "ja", "example": "piano", "highlighted": "p[ia]no", "description": "rising diphthong j + a" },
          { "ipa": "wɔ", "example": "buono", "highlighted": "b[uo]no", "description": "rising diphthong w + ɔ" },
          { "ipa": "wa", "example": "quale", "highlighted": "q[ua]le", "description": "rising diphthong w + a" }
        ]
      ]
    },
    {
      "title": "Consonants",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "pane", "highlighted": "[p]ane", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "f", "example": "fare", "highlighted": "[f]are", "description": "voiceless labiodental fricative" },
          { "ipa": "t", "example": "tempo", "highlighted": "[t]empo", "needsSchwa": true, "description": "voiceless dental stop" },
          { "ipa": "ts", "example": "zucchero", "highlighted": "[z]ucchero", "needsSchwa": true, "description": "voiceless alveolar affricate" },
          { "ipa": "s", "example": "sole", "highlighted": "[s]ole", "description": "voiceless alveolar fricative" },
          { "ipa": "ʃ", "example": "scena", "highlighted": "[sc]ena", "description": "voiceless postalveolar fricative" },
          { "ipa": "tʃ", "example": "ciao", "highlighted": "[c]iao", "needsSchwa": true, "description": "voiceless postalveolar affricate" },
          { "ipa": "k", "example": "casa", "highlighted": "[c]asa", "needsSchwa": true, "description": "voiceless velar stop" }
        ],
        [
          { "ipa": "b", "example": "bello", "highlighted": "[b]ello", "description": "voiced bilabial stop" },
          { "ipa": "v", "example": "vino", "highlighted": "[v]ino", "description": "voiced labiodental fricative" },
          { "ipa": "d", "example": "dare", "highlighted": "[d]are", "description": "voiced dental stop" },
          { "ipa": "dz", "example": "zero", "highlighted": "[z]ero", "description": "voiced alveolar affricate" },
          { "ipa": "z", "example": "rosa", "highlighted": "ro[s]a", "description": "voiced alveolar fricative" },
          null,
          { "ipa": "dʒ", "example": "gelo", "highlighted": "[g]elo", "description": "voiced postalveolar affricate" },
          { "ipa": "g", "example": "gatto", "highlighted": "[g]atto", "description": "voiced velar stop" }
        ],
        [
          { "ipa": "m", "example": "mare", "highlighted": "[m]are", "description": "bilabial nasal" },
          { "ipa": "n", "example": "naso", "highlighted": "[n]aso", "description": "alveolar nasal" },
          { "ipa": "ɲ", "example": "gnomo", "highlighted": "[gn]omo", "description": "palatal nasal" },
          { "ipa": "l", "example": "latte", "highlighted": "[l]atte", "description": "alveolar lateral approximant" },
          { "ipa": "r", "example": "rosso", "highlighted": "[r]osso", "description": "alveolar trill" },
          { "ipa": "ʎ", "example": "figlio", "highlighted": "fi[gl]io", "description": "palatal lateral approximant" }
        ]
      ]
    },
    {
      "title": "Geminate Consonants",
      "category": "consonant",
      "at": [7, 1],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          { "ipa": "pː", "example": "cappa", "highlighted": "ca[pp]a", "description": "long voiceless bilabial stop" },
          { "ipa": "fː", "example": "affetto", "highlighted": "a[ff]etto", "description": "long voiceless labiodental fricative" },
          { "ipa": "tː", "example": "fatto", "highlighted": "fa[tt]o", "description": "long voiceless dental stop" },
          { "ipa": "sː", "example": "rosso", "highlighted": "ro[ss]o", "description": "long voiceless alveolar fricative" },
          { "ipa": "kː", "example": "bocca", "highlighted": "bo[cc]a", "description": "long voiceless velar stop" }
        ],
        [
          { "ipa": "nː", "example": "anno", "highlighted": "a[nn]o", "description": "long alveolar nasal" },
          { "ipa": "lː", "example": "bello", "highlighted": "be[ll]o", "description": "long alveolar lateral" },
          { "ipa": "rː", "example": "carro", "highlighted": "ca[rr]o", "description": "long alveolar trill" }
        ]
      ]
    }
  ]
},


"turkish": {
  "name": "Turkish",
  "flag": "🇹🇷",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Accent", "text": "Standard (Istanbul) Turkish." },
    { "topic": "Layout", "text": "Vowels are arranged by height and front → back; Turkish vowel harmony works on exactly these front/back and rounded/unrounded columns." },
    { "topic": "Not shown", "text": "ğ (yumuşak g) is not shown: in standard Turkish it lengthens the preceding vowel rather than being a sound of its own. k, g and l have palatal variants next to front vowels; the keywords use back vowels to show the basic sound." }
  ],
  "sections": [
    {
      "title": "Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "bir", "highlighted": "b[i]r", "description": "close front unrounded vowel" },
          { "ipa": "y", "example": "gül", "highlighted": "g[ü]l", "description": "close front rounded vowel" },
          { "ipa": "ɯ", "example": "kız", "highlighted": "k[ı]z", "description": "close back unrounded vowel" },
          { "ipa": "u", "example": "su", "highlighted": "s[u]", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "el", "highlighted": "[e]l", "description": "mid front unrounded vowel" },
          { "ipa": "ø", "example": "göz", "highlighted": "g[ö]z", "description": "mid front rounded vowel" },
          null,
          { "ipa": "o", "example": "okul", "highlighted": "[o]kul", "description": "mid back rounded vowel" }
        ],
        [
          null,
          null,
          { "ipa": "a", "example": "kapı", "highlighted": "k[a]pı", "description": "open back unrounded vowel" },
          null
        ]
      ]
    },
    {
      "title": "Consonants",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "para", "highlighted": "[p]ara", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "f", "example": "fener", "highlighted": "[f]ener", "description": "voiceless labiodental fricative" },
          { "ipa": "t", "example": "tak", "highlighted": "[t]ak", "needsSchwa": true, "description": "voiceless alveolar stop" },
          { "ipa": "s", "example": "sarı", "highlighted": "[s]arı", "description": "voiceless alveolar fricative" },
          { "ipa": "ʃ", "example": "şarap", "highlighted": "[ş]arap", "description": "voiceless postalveolar fricative" },
          { "ipa": "tʃ", "example": "çay", "highlighted": "[ç]ay", "needsSchwa": true, "description": "voiceless postalveolar affricate" },
          { "ipa": "k", "example": "kol", "highlighted": "[k]ol", "needsSchwa": true, "description": "voiceless velar stop" },
          { "ipa": "h", "example": "hava", "highlighted": "[h]ava", "description": "voiceless glottal fricative" }
        ],
        [
          { "ipa": "b", "example": "bal", "highlighted": "[b]al", "description": "voiced bilabial stop" },
          { "ipa": "v", "example": "ver", "highlighted": "[v]er", "description": "voiced labiodental fricative" },
          { "ipa": "d", "example": "dağ", "highlighted": "[d]ağ", "description": "voiced alveolar stop" },
          { "ipa": "z", "example": "zaman", "highlighted": "[z]aman", "description": "voiced alveolar fricative" },
          { "ipa": "ʒ", "example": "jilet", "highlighted": "[j]ilet", "description": "voiced postalveolar fricative" },
          { "ipa": "dʒ", "example": "cam", "highlighted": "[c]am", "description": "voiced postalveolar affricate" },
          { "ipa": "g", "example": "gaz", "highlighted": "[g]az", "description": "voiced velar stop" },
          null
        ],
        [
          { "ipa": "m", "example": "masa", "highlighted": "[m]asa", "description": "bilabial nasal" },
          { "ipa": "n", "example": "nohut", "highlighted": "[n]ohut", "description": "alveolar nasal" },
          { "ipa": "l", "example": "lale", "highlighted": "[l]ale", "description": "alveolar lateral approximant" },
          { "ipa": "ɾ", "example": "araba", "highlighted": "a[r]aba", "description": "alveolar tap" },
          { "ipa": "j", "example": "yeni", "highlighted": "[y]eni", "description": "palatal approximant" }
        ]
      ]
    }
  ]
},

"russian": {
  "name": "Russian",
  "flag": "🇷🇺",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Romanisation", "text": "BGN/PCGN, the standard English-language romanisation (х = kh, ш = sh, щ = shch, ь = ')." },
    { "topic": "Layout", "text": "Palatalised (\"soft\") consonants sit beside their plain partners (p pʲ), because the hard/soft contrast is central to Russian. Stops and fricatives are in separate blocks to keep the chart readable." },
    { "topic": "Reduced vowels", "text": "Unstressed vowels change quality (молоко = [məɫɐˈko]), so the main reduced vowels have their own block. The keyword highlights the letter that is reduced." },
    { "topic": "Symbols", "text": "ɨ (мы) is shown as a vowel although some analyses treat it as a variant of i after hard consonants." }
  ],
  "sections": [
    {
      "title": "Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "мир mir", "highlighted": "m[i]r", "description": "close front unrounded vowel" },
          { "ipa": "ɨ", "example": "мы my", "highlighted": "m[y]", "description": "close central unrounded vowel" },
          { "ipa": "u", "example": "ум um", "highlighted": "[u]m", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "это eto", "highlighted": "[e]to", "description": "mid front unrounded vowel" },
          null,
          { "ipa": "o", "example": "он on", "highlighted": "[o]n", "description": "mid back rounded vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "дай day", "highlighted": "d[a]y", "description": "open central unrounded vowel" },
          null
        ]
      ]
    },
    {
      "title": "Reduced Vowels",
      "subtitle": "Unstressed vowels. Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 5],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "ɪ", "example": "пятак pyatak", "highlighted": "p[ya]tak", "description": "reduced i (unstressed)" },
          null,
          { "ipa": "ʊ", "example": "бумага bumaga", "highlighted": "b[u]maga", "description": "reduced u (unstressed)" }
        ],
        [
          null,
          { "ipa": "ə", "example": "молоко moloko", "highlighted": "m[o]loko", "description": "schwa (unstressed)" },
          null
        ],
        [
          null,
          { "ipa": "ɐ", "example": "вода voda", "highlighted": "v[o]da", "description": "reduced a/o just before the stress" },
          null
        ]
      ]
    },
    {
      "title": "Stops",
      "subtitle": "Plain and palatalised (soft) partners side by side",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          { "ipa": "p", "example": "пар par", "highlighted": "[p]ar", "needsSchwa": true, "description": "voiceless bilabial stop (hard)" },
          { "ipa": "pʲ", "example": "пять pyat'", "highlighted": "[p]yat'", "needsSchwa": true, "description": "voiceless bilabial stop (soft)" },
          { "ipa": "t", "example": "там tam", "highlighted": "[t]am", "needsSchwa": true, "description": "voiceless alveolar stop (hard)" },
          { "ipa": "tʲ", "example": "тень ten'", "highlighted": "[t]en'", "needsSchwa": true, "description": "voiceless alveolar stop (soft)" },
          { "ipa": "k", "example": "кот kot", "highlighted": "[k]ot", "needsSchwa": true, "description": "voiceless velar stop (hard)" },
          { "ipa": "kʲ", "example": "кит kit", "highlighted": "[k]it", "needsSchwa": true, "description": "voiceless velar stop (soft)" }
        ],
        [
          { "ipa": "b", "example": "был byl", "highlighted": "[b]yl", "description": "voiced bilabial stop (hard)" },
          { "ipa": "bʲ", "example": "бить bit'", "highlighted": "[b]it'", "description": "voiced bilabial stop (soft)" },
          { "ipa": "d", "example": "дом dom", "highlighted": "[d]om", "description": "voiced alveolar stop (hard)" },
          { "ipa": "dʲ", "example": "день den'", "highlighted": "[d]en'", "description": "voiced alveolar stop (soft)" },
          { "ipa": "g", "example": "год god", "highlighted": "[g]od", "description": "voiced velar stop (hard)" },
          { "ipa": "gʲ", "example": "гид gid", "highlighted": "[g]id", "description": "voiced velar stop (soft)" }
        ]
      ]
    },
    {
      "title": "Fricatives",
      "category": "consonant",
      "at": [4, 8],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          { "ipa": "f", "example": "факт fakt", "highlighted": "[f]akt", "description": "voiceless labiodental fricative (hard)" },
          { "ipa": "fʲ", "example": "фильм fil'm", "highlighted": "[f]il'm", "description": "voiceless labiodental fricative (soft)" },
          { "ipa": "s", "example": "сон son", "highlighted": "[s]on", "description": "voiceless alveolar fricative (hard)" },
          { "ipa": "sʲ", "example": "сюда syuda", "highlighted": "[s]yuda", "description": "voiceless alveolar fricative (soft)" },
          { "ipa": "x", "example": "хор khor", "highlighted": "[kh]or", "description": "voiceless velar fricative (hard)" },
          { "ipa": "xʲ", "example": "химия khimiya", "highlighted": "[kh]imiya", "description": "voiceless velar fricative (soft)" }
        ],
        [
          { "ipa": "v", "example": "вода voda", "highlighted": "[v]oda", "description": "voiced labiodental fricative (hard)" },
          { "ipa": "vʲ", "example": "вить vit'", "highlighted": "[v]it'", "description": "voiced labiodental fricative (soft)" },
          { "ipa": "z", "example": "зона zona", "highlighted": "[z]ona", "description": "voiced alveolar fricative (hard)" },
          { "ipa": "zʲ", "example": "зима zima", "highlighted": "[z]ima", "description": "voiced alveolar fricative (soft)" },
          null,
          null
        ]
      ]
    },
    {
      "title": "Sibilants & Affricates",
      "category": "consonant",
      "at": [6, 1],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          { "ipa": "ts", "example": "цепь tsep'", "highlighted": "[ts]ep'", "needsSchwa": true, "description": "voiceless alveolar affricate (always hard)" },
          { "ipa": "ʂ", "example": "шум shum", "highlighted": "[sh]um", "description": "voiceless retroflex fricative (always hard)" },
          { "ipa": "ɕː", "example": "щи shchi", "highlighted": "[shch]i", "description": "long voiceless alveolopalatal fricative (always soft)" },
          { "ipa": "tɕ", "example": "час chas", "highlighted": "[ch]as", "needsSchwa": true, "description": "voiceless alveolopalatal affricate (always soft)" }
        ],
        [
          null,
          { "ipa": "ʐ", "example": "жар zhar", "highlighted": "[zh]ar", "description": "voiced retroflex fricative (always hard)" },
          null,
          null
        ]
      ]
    },
    {
      "title": "Sonorants",
      "subtitle": "Nasals, liquids, glide",
      "category": "consonant",
      "at": [8, 1],
      "subtype": "sonorant",
      "rows": [
        [
          { "ipa": "m", "example": "мама mama", "highlighted": "[m]ama", "description": "bilabial nasal (hard)" },
          { "ipa": "mʲ", "example": "мясо myaso", "highlighted": "[m]yaso", "description": "bilabial nasal (soft)" },
          { "ipa": "n", "example": "нос nos", "highlighted": "[n]os", "description": "alveolar nasal (hard)" },
          { "ipa": "nʲ", "example": "няня nyanya", "highlighted": "[n]yanya", "description": "alveolar nasal (soft)" },
          { "ipa": "ɫ", "example": "лук luk", "highlighted": "[l]uk", "description": "velarized lateral (hard)" },
          { "ipa": "lʲ", "example": "лить lit'", "highlighted": "[l]it'", "description": "alveolar lateral (soft)" },
          { "ipa": "r", "example": "рот rot", "highlighted": "[r]ot", "description": "alveolar trill (hard)" },
          { "ipa": "rʲ", "example": "ряд ryad", "highlighted": "[r]yad", "description": "alveolar trill (soft)" },
          { "ipa": "j", "example": "май may", "highlighted": "ma[y]", "description": "palatal approximant (always soft)" }
        ]
      ]
    }
  ]
},

"portuguese": {
  "name": "Portuguese (Brazilian)",
  "flag": "🇧🇷",
  "defaultVoice": "female",
  "notes": [
    { "topic": "Accent", "text": "Brazilian Portuguese (general standard)." },
    { "topic": "Symbols", "text": "tʃ and dʒ (tia, dia) are how t and d sound before i in most of Brazil; they are shown because learners need to produce them. ʁ (rato) varies a lot by region ([h], [x], [χ])." },
    { "topic": "Diphthongs", "text": "Written with j and w for the glide (aj, aw), the same notation as for every non-English language here." }
  ],
  "sections": [
    {
      "title": "Oral Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "mil", "highlighted": "m[i]l", "description": "close front unrounded vowel" },
          null,
          null,
          { "ipa": "u", "example": "luz", "highlighted": "l[u]z", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "vê", "highlighted": "v[ê]", "description": "close-mid front unrounded vowel" },
          { "ipa": "ɛ", "example": "pé", "highlighted": "p[é]", "description": "open-mid front unrounded vowel" },
          { "ipa": "ɔ", "example": "pó", "highlighted": "p[ó]", "description": "open-mid back rounded vowel" },
          { "ipa": "o", "example": "avô", "highlighted": "av[ô]", "description": "close-mid back rounded vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "lá", "highlighted": "l[á]", "description": "open central unrounded vowel" },
          null,
          null
        ]
      ]
    },
    {
      "title": "Nasal Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 6],
      "subtype": "nasal",
      "rows": [
        [
          { "ipa": "ĩ", "example": "fim", "highlighted": "f[i]m", "description": "nasalized close front vowel" },
          null,
          { "ipa": "ũ", "example": "um", "highlighted": "[u]m", "description": "nasalized close back vowel" }
        ],
        [
          { "ipa": "ẽ", "example": "tempo", "highlighted": "t[e]mpo", "description": "nasalized close-mid front vowel" },
          null,
          { "ipa": "õ", "example": "onda", "highlighted": "[o]nda", "description": "nasalized close-mid back vowel" }
        ],
        [
          null,
          { "ipa": "ã", "example": "lã", "highlighted": "l[ã]", "description": "nasalized open vowel" },
          null
        ]
      ]
    },
    {
      "title": "Diphthongs",
      "subtitle": "Row 1: gliding to j. Row 2: gliding to w",
      "category": "diphthong",
      "at": [4, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "uj", "example": "fui", "highlighted": "f[ui]", "description": "falling diphthong to [j]" },
          { "ipa": "ej", "example": "lei", "highlighted": "l[ei]", "description": "falling diphthong to [j]" },
          { "ipa": "ɛj", "example": "papéis", "highlighted": "pap[éis]", "description": "falling diphthong to [j]" },
          { "ipa": "ɔj", "example": "herói", "highlighted": "her[ói]", "description": "falling diphthong to [j]" },
          { "ipa": "oj", "example": "boi", "highlighted": "b[oi]", "description": "falling diphthong to [j]" },
          { "ipa": "aj", "example": "pai", "highlighted": "p[ai]", "description": "falling diphthong to [j]" }
        ],
        [
          { "ipa": "iw", "example": "viu", "highlighted": "v[iu]", "description": "falling diphthong to [w]" },
          { "ipa": "ew", "example": "meu", "highlighted": "m[eu]", "description": "falling diphthong to [w]" },
          { "ipa": "ɛw", "example": "céu", "highlighted": "c[éu]", "description": "falling diphthong to [w]" },
          { "ipa": "aw", "example": "mau", "highlighted": "m[au]", "description": "falling diphthong to [w]" }
        ]
      ]
    },
    {
      "title": "Nasal Diphthongs",
      "subtitle": "Row 1: gliding to j̃. Row 2: gliding to w̃",
      "category": "diphthong",
      "at": [4, 8],
      "subtype": "nasal",
      "rows": [
        [
          { "ipa": "ũj̃", "example": "muito", "highlighted": "m[ui]to", "description": "nasalized diphthong" },
          { "ipa": "õj̃", "example": "põe", "highlighted": "p[õe]", "description": "nasalized diphthong" },
          { "ipa": "ãj̃", "example": "mãe", "highlighted": "m[ãe]", "description": "nasalized diphthong" }
        ],
        [
          null,
          null,
          { "ipa": "ãw̃", "example": "mão", "highlighted": "m[ão]", "description": "nasalized diphthong" }
        ]
      ]
    },
    {
      "title": "Consonants",
      "category": "consonant",
      "at": [6, 1],
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "pão", "highlighted": "[p]ão", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "t", "example": "tudo", "highlighted": "[t]udo", "needsSchwa": true, "description": "voiceless alveolar stop" },
          { "ipa": "k", "example": "casa", "highlighted": "[c]asa", "needsSchwa": true, "description": "voiceless velar stop" },
          { "ipa": "tʃ", "example": "tia", "highlighted": "[t]ia", "needsSchwa": true, "description": "voiceless postalveolar affricate (before i)" },
          { "ipa": "f", "example": "fazer", "highlighted": "[f]azer", "description": "voiceless labiodental fricative" },
          { "ipa": "s", "example": "sol", "highlighted": "[s]ol", "description": "voiceless alveolar fricative" },
          { "ipa": "ʃ", "example": "chá", "highlighted": "[ch]á", "description": "voiceless postalveolar fricative" }
        ],
        [
          { "ipa": "b", "example": "bom", "highlighted": "[b]om", "description": "voiced bilabial stop" },
          { "ipa": "d", "example": "dado", "highlighted": "[d]ado", "description": "voiced alveolar stop" },
          { "ipa": "g", "example": "gato", "highlighted": "[g]ato", "description": "voiced velar stop" },
          { "ipa": "dʒ", "example": "dia", "highlighted": "[d]ia", "description": "voiced postalveolar affricate (before i)" },
          { "ipa": "v", "example": "voz", "highlighted": "[v]oz", "description": "voiced labiodental fricative" },
          { "ipa": "z", "example": "zero", "highlighted": "[z]ero", "description": "voiced alveolar fricative" },
          { "ipa": "ʒ", "example": "já", "highlighted": "[j]á", "description": "voiced postalveolar fricative" }
        ],
        [
          { "ipa": "m", "example": "mar", "highlighted": "[m]ar", "description": "bilabial nasal" },
          { "ipa": "n", "example": "não", "highlighted": "[n]ão", "description": "alveolar nasal" },
          { "ipa": "ɲ", "example": "ninho", "highlighted": "ni[nh]o", "description": "palatal nasal" },
          { "ipa": "l", "example": "lua", "highlighted": "[l]ua", "description": "alveolar lateral approximant" },
          { "ipa": "ʎ", "example": "olho", "highlighted": "o[lh]o", "description": "palatal lateral approximant" },
          { "ipa": "ɾ", "example": "caro", "highlighted": "ca[r]o", "description": "alveolar tap" },
          { "ipa": "ʁ", "example": "rato", "highlighted": "[r]ato", "description": "uvular fricative (varies regionally)" },
          { "ipa": "w", "example": "mau", "highlighted": "ma[u]", "description": "labial-velar approximant" },
          { "ipa": "j", "example": "iate", "highlighted": "[i]ate", "description": "palatal approximant" }
        ]
      ]
    }
  ]
},

"mandarin": {
  "name": "Mandarin Chinese",
  "flag": "🇨🇳",
  "defaultVoice": "female",
  "notes": [
    { "topic": "Romanisation", "text": "Hanyu Pinyin with tone marks." },
    { "topic": "Finals table", "text": "The finals are laid out as the traditional pinyin finals table (四呼): each row is a medial (none, i-, u-, ü-) and each column a rhyme. Er (ɚ) has no medial, so it sits in the first column of the top row." },
    { "topic": "Symbols", "text": "Glides are written j, w, ɥ (for ü-), the same notation as for every non-English language here, so 谢 xiè is jɛ and 远 yuǎn is ɥɛn." },
    { "topic": "Not shown", "text": "The \"buzzed\" vowels after z/c/s and zh/ch/sh/r (zi, zhi) and the interjection 嗯 ńg are not shown." },
    { "topic": "Colours", "text": "Mandarin has no voicing contrast in its stops, so colour shows aspiration instead." }
  ],
  "sections": [
    {
      "title": "Finals (韵母)",
      "subtitle": "Rows: no medial / j- / w- / ɥ- (the four 四呼). Columns: the rhyme, simple vowels → diphthongs → -n → -ŋ",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "ɚ", "example": "二 èr (two)", "highlighted": "[èr]", "description": "r-colored vowel" },
          { "ipa": "a", "example": "啊 a (ah)", "highlighted": "[a]", "description": "open central unrounded vowel" },
          { "ipa": "o", "example": "波 bō (wave)", "highlighted": "b[ō]", "description": "close-mid back rounded vowel" },
          { "ipa": "ɤ", "example": "饿 è (hungry)", "highlighted": "[è]", "description": "close-mid back unrounded vowel" },
          { "ipa": "aj", "example": "爱 ài (love)", "highlighted": "[ài]", "description": "diphthong a + j" },
          { "ipa": "ej", "example": "北 běi (north)", "highlighted": "b[ěi]", "description": "diphthong e + j" },
          { "ipa": "aw", "example": "高 gāo (high)", "highlighted": "g[āo]", "description": "diphthong a + w" },
          { "ipa": "ow", "example": "口 kǒu (mouth)", "highlighted": "k[ǒu]", "description": "diphthong o + w" },
          { "ipa": "an", "example": "安 ān (safe)", "highlighted": "[ān]", "description": "a + alveolar nasal" },
          { "ipa": "ən", "example": "恩 ēn (grace)", "highlighted": "[ēn]", "description": "schwa + alveolar nasal" },
          { "ipa": "aŋ", "example": "昂 áng (high)", "highlighted": "[áng]", "description": "a + velar nasal" },
          { "ipa": "əŋ", "example": "冷 lěng (cold)", "highlighted": "l[ěng]", "description": "schwa + velar nasal" },
          { "ipa": "ʊŋ", "example": "东 dōng (east)", "highlighted": "d[ōng]", "description": "u + velar nasal (ong)" }
        ],
        [
          { "ipa": "i", "example": "一 yī (one)", "highlighted": "[yī]", "description": "close front unrounded vowel" },
          { "ipa": "ja", "example": "鸭 yā (duck)", "highlighted": "[yā]", "description": "j + a" },
          null,
          { "ipa": "jɛ", "example": "谢 xiè (thank)", "highlighted": "x[iè]", "description": "j + ɛ" },
          null,
          null,
          { "ipa": "jaw", "example": "腰 yāo (waist)", "highlighted": "[yāo]", "description": "j + a + w" },
          { "ipa": "jow", "example": "优 yōu (excellent)", "highlighted": "[yōu]", "description": "j + o + w" },
          { "ipa": "jɛn", "example": "言 yán (speak)", "highlighted": "[yán]", "description": "j + ɛ + n" },
          { "ipa": "in", "example": "因 yīn (cause)", "highlighted": "[yīn]", "description": "i + alveolar nasal" },
          { "ipa": "jaŋ", "example": "羊 yáng (sheep)", "highlighted": "[yáng]", "description": "j + a + ŋ" },
          { "ipa": "iŋ", "example": "英 yīng (hero)", "highlighted": "[yīng]", "description": "i + velar nasal" },
          { "ipa": "jʊŋ", "example": "穷 qióng (poor)", "highlighted": "q[ióng]", "description": "j + ʊ + ŋ (iong)" }
        ],
        [
          { "ipa": "u", "example": "五 wǔ (five)", "highlighted": "[wǔ]", "description": "close back rounded vowel" },
          { "ipa": "wa", "example": "瓜 guā (melon)", "highlighted": "g[uā]", "description": "w + a" },
          { "ipa": "wo", "example": "我 wǒ (I)", "highlighted": "[wǒ]", "description": "w + o (uo)" },
          null,
          { "ipa": "waj", "example": "歪 wāi (crooked)", "highlighted": "[wāi]", "description": "w + a + j" },
          { "ipa": "wej", "example": "为 wèi (for)", "highlighted": "[wèi]", "description": "w + e + j" },
          null,
          null,
          { "ipa": "wan", "example": "弯 wān (bend)", "highlighted": "[wān]", "description": "w + a + n" },
          { "ipa": "wən", "example": "温 wēn (warm)", "highlighted": "[wēn]", "description": "w + ə + n (un)" },
          { "ipa": "waŋ", "example": "王 wáng (king)", "highlighted": "[wáng]", "description": "w + a + ŋ" },
          { "ipa": "wəŋ", "example": "翁 wēng (old man)", "highlighted": "[wēng]", "description": "w + ə + ŋ (ueng)" },
          null
        ],
        [
          { "ipa": "y", "example": "鱼 yú (fish)", "highlighted": "[yú]", "description": "close front rounded vowel" },
          null,
          null,
          { "ipa": "ɥɛ", "example": "月 yuè (month)", "highlighted": "[yuè]", "description": "ɥ + ɛ (üe)" },
          null,
          null,
          null,
          null,
          { "ipa": "ɥɛn", "example": "远 yuǎn (far)", "highlighted": "[yuǎn]", "description": "ɥ + ɛ + n (üan)" },
          { "ipa": "yn", "example": "云 yún (cloud)", "highlighted": "[yún]", "description": "ü + alveolar nasal" },
          null,
          null,
          null
        ]
      ]
    },
    {
      "title": "Initials (声母)",
      "subtitle": "Rows: unaspirated / aspirated / fricatives / sonorants. Columns: lips → back of mouth",
      "category": "consonant",
      "at": [5, 1],
      "rowSubtypes": ["unaspirated", "aspirated", "unaspirated", "unaspirated"],
      "rows": [
        [
          { "ipa": "p", "example": "八 bā (eight)", "highlighted": "[b]ā", "needsSchwa": true, "description": "unaspirated bilabial stop" },
          { "ipa": "t", "example": "大 dà (big)", "highlighted": "[d]à", "needsSchwa": true, "description": "unaspirated alveolar stop" },
          { "ipa": "ts", "example": "早 zǎo (early)", "highlighted": "[z]ǎo", "needsSchwa": true, "description": "unaspirated alveolar affricate" },
          { "ipa": "tʂ", "example": "中 zhōng (middle)", "highlighted": "[zh]ōng", "needsSchwa": true, "description": "unaspirated retroflex affricate" },
          { "ipa": "tɕ", "example": "家 jiā (home)", "highlighted": "[j]iā", "needsSchwa": true, "description": "unaspirated alveolo-palatal affricate" },
          { "ipa": "k", "example": "个 gè (one)", "highlighted": "[g]è", "needsSchwa": true, "description": "unaspirated velar stop" }
        ],
        [
          { "ipa": "pʰ", "example": "怕 pà (fear)", "highlighted": "[p]à", "needsSchwa": true, "description": "aspirated bilabial stop" },
          { "ipa": "tʰ", "example": "他 tā (he)", "highlighted": "[t]ā", "needsSchwa": true, "description": "aspirated alveolar stop" },
          { "ipa": "tsʰ", "example": "草 cǎo (grass)", "highlighted": "[c]ǎo", "needsSchwa": true, "description": "aspirated alveolar affricate" },
          { "ipa": "tʂʰ", "example": "车 chē (car)", "highlighted": "[ch]ē", "needsSchwa": true, "description": "aspirated retroflex affricate" },
          { "ipa": "tɕʰ", "example": "七 qī (seven)", "highlighted": "[q]ī", "needsSchwa": true, "description": "aspirated alveolo-palatal affricate" },
          { "ipa": "kʰ", "example": "卡 kǎ (card)", "highlighted": "[k]ǎ", "needsSchwa": true, "description": "aspirated velar stop" }
        ],
        [
          { "ipa": "f", "example": "发 fā (send)", "highlighted": "[f]ā", "description": "voiceless labiodental fricative" },
          null,
          { "ipa": "s", "example": "三 sān (three)", "highlighted": "[s]ān", "description": "voiceless alveolar fricative" },
          { "ipa": "ʂ", "example": "是 shì (is)", "highlighted": "[sh]ì", "description": "voiceless retroflex fricative" },
          { "ipa": "ɕ", "example": "西 xī (west)", "highlighted": "[x]ī", "description": "voiceless alveolo-palatal fricative" },
          { "ipa": "x", "example": "好 hǎo (good)", "highlighted": "[h]ǎo", "description": "voiceless velar fricative" }
        ],
        [
          { "ipa": "m", "example": "马 mǎ (horse)", "highlighted": "[m]ǎ", "description": "bilabial nasal" },
          { "ipa": "n", "example": "你 nǐ (you)", "highlighted": "[n]ǐ", "description": "alveolar nasal" },
          { "ipa": "l", "example": "来 lái (come)", "highlighted": "[l]ái", "description": "alveolar lateral approximant" },
          { "ipa": "ɻ", "example": "人 rén (person)", "highlighted": "[r]én", "description": "retroflex approximant" },
          null,
          null
        ]
      ]
    },
    {
      "title": "Tones (声调)",
      "category": "tone",
      "at": [5, 8],
      "rows": [
        [
          { "ipa": "mā", "example": "妈 mā (mother)", "description": "first tone - high level" },
          { "ipa": "má", "example": "麻 má (hemp)", "description": "second tone - rising" },
          { "ipa": "mǎ", "example": "马 mǎ (horse)", "description": "third tone - dipping" },
          { "ipa": "mà", "example": "骂 mà (scold)", "description": "fourth tone - falling" },
          { "ipa": "ma", "example": "吗 ma (question particle)", "description": "neutral tone - unstressed" }
        ]
      ]
    }
  ]
},

"japanese": {
  "name": "Japanese (Tokyo)",
  "flag": "🇯🇵",
  "defaultVoice": "female",
  "notes": [
    { "topic": "Romanisation", "text": "Hepburn, the standard English-language romanisation, with macrons for long vowels (ō, ū, ā). Long i is written ii, and せんせい is written sensei although it is pronounced [seɴseː]." },
    { "topic": "z and j", "text": "At the start of a word z and j are affricates [dz dʑ] (ざる, じかん); between vowels they are fricatives [z ʑ] (かぜ, かじ). Both forms are shown because learners hear both." },
    { "topic": "Moraic ん", "text": "ん is one sound that changes with the next consonant (m before p, ŋ before k, ɴ at the end of a word), so its forms have their own block." },
    { "topic": "Symbols", "text": "ɯ is the usual symbol for Japanese u, which is less rounded than English u. ç (ひ) and ɸ (ふ) are the forms h takes before i and u." }
  ],
  "sections": [
    {
      "title": "Vowels",
      "subtitle": "Rows: close / mid / open. Columns: front → back. Long vowels on the outside",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "iː", "example": "おにいさん oniisan", "highlighted": "on[ii]san", "description": "long close front vowel" },
          { "ipa": "i", "example": "いぬ inu", "highlighted": "[i]nu", "description": "close front unrounded vowel" },
          { "ipa": "ɯ", "example": "うま uma", "highlighted": "[u]ma", "description": "close back unrounded vowel" },
          { "ipa": "ɯː", "example": "すうじ sūji", "highlighted": "s[ū]ji", "description": "long close back unrounded vowel" }
        ],
        [
          { "ipa": "eː", "example": "せんせい sensei", "highlighted": "sens[ei]", "description": "long mid front vowel (written ei)" },
          { "ipa": "e", "example": "えき eki", "highlighted": "[e]ki", "description": "mid front unrounded vowel" },
          { "ipa": "o", "example": "おか oka", "highlighted": "[o]ka", "description": "mid back rounded vowel" },
          { "ipa": "oː", "example": "そう sō", "highlighted": "s[ō]", "description": "long mid back rounded vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "あか aka", "highlighted": "[a]ka", "description": "open front unrounded vowel" },
          { "ipa": "aː", "example": "おかあさん okāsan", "highlighted": "ok[ā]san", "description": "long open front vowel" },
          null
        ]
      ]
    },
    {
      "title": "Consonants",
      "subtitle": "Voiceless / voiced / sonorants; columns lips → throat",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "ぱん pan", "highlighted": "[p]an", "needsSchwa": true, "description": "voiceless bilabial stop" },
          { "ipa": "ɸ", "example": "ふね fune", "highlighted": "[f]une", "description": "voiceless bilabial fricative" },
          { "ipa": "t", "example": "たこ tako", "highlighted": "[t]ako", "needsSchwa": true, "description": "voiceless alveolar stop" },
          { "ipa": "ts", "example": "つき tsuki", "highlighted": "[ts]uki", "needsSchwa": true, "description": "voiceless alveolar affricate" },
          { "ipa": "s", "example": "さけ sake", "highlighted": "[s]ake", "description": "voiceless alveolar fricative" },
          { "ipa": "tɕ", "example": "ちず chizu", "highlighted": "[ch]izu", "needsSchwa": true, "description": "voiceless alveolo-palatal affricate" },
          { "ipa": "ɕ", "example": "しお shio", "highlighted": "[sh]io", "description": "voiceless alveolo-palatal fricative" },
          { "ipa": "ç", "example": "ひと hito", "highlighted": "[h]ito", "description": "voiceless palatal fricative" },
          { "ipa": "k", "example": "かき kaki", "highlighted": "[k]aki", "needsSchwa": true, "description": "voiceless velar stop" },
          { "ipa": "h", "example": "はな hana", "highlighted": "[h]ana", "description": "voiceless glottal fricative" }
        ],
        [
          { "ipa": "b", "example": "ばん ban", "highlighted": "[b]an", "description": "voiced bilabial stop" },
          null,
          { "ipa": "d", "example": "だれ dare", "highlighted": "[d]are", "description": "voiced alveolar stop" },
          { "ipa": "dz", "example": "ざる zaru", "highlighted": "[z]aru", "description": "voiced alveolar affricate (z at the start of a word)" },
          { "ipa": "z", "example": "かぜ kaze", "highlighted": "ka[z]e", "description": "voiced alveolar fricative (z between vowels)" },
          { "ipa": "dʑ", "example": "じかん jikan", "highlighted": "[j]ikan", "description": "voiced alveolo-palatal affricate (j at the start of a word)" },
          { "ipa": "ʑ", "example": "かじ kaji", "highlighted": "ka[j]i", "description": "voiced alveolo-palatal fricative (j between vowels)" },
          null,
          { "ipa": "g", "example": "がく gaku", "highlighted": "[g]aku", "description": "voiced velar stop" },
          null
        ],
        [
          { "ipa": "m", "example": "まめ mame", "highlighted": "[m]ame", "description": "bilabial nasal" },
          { "ipa": "n", "example": "なに nani", "highlighted": "[n]ani", "description": "alveolar nasal" },
          { "ipa": "ɲ", "example": "にく niku", "highlighted": "[n]iku", "description": "palatal nasal (n before i or y)" },
          { "ipa": "ɾ", "example": "らく raku", "highlighted": "[r]aku", "description": "alveolar tap" },
          { "ipa": "j", "example": "やま yama", "highlighted": "[y]ama", "description": "palatal approximant" },
          { "ipa": "w", "example": "わに wani", "highlighted": "[w]ani", "description": "labial-velar approximant" }
        ]
      ]
    },
    {
      "title": "Moraic ん",
      "subtitle": "ん takes the place of the following consonant",
      "category": "consonant",
      "at": [7, 1],
      "subtype": "sonorant",
      "rows": [
        [
          { "ipa": "m", "example": "さんぽ sanpo", "highlighted": "sa[n]po", "description": "bilabial (moraic ん before p/b)" },
          { "ipa": "n", "example": "ほんとう hontō", "highlighted": "ho[n]tō", "description": "alveolar (moraic ん before t/d/n)" },
          { "ipa": "ŋ", "example": "りんご ringo", "highlighted": "ri[n]go", "description": "velar (moraic ん before k/g)" },
          { "ipa": "ɴ", "example": "ほん hon", "highlighted": "ho[n]", "description": "uvular nasal (moraic ん)" }
        ]
      ]
    },
    {
      "title": "Geminate Consonants",
      "category": "consonant",
      "at": [7, 7],
      "subtype": "unvoiced",
      "rows": [
        [
          { "ipa": "pː", "example": "いっぱい ippai", "highlighted": "i[pp]ai", "description": "long voiceless bilabial stop" },
          { "ipa": "tː", "example": "まった matta", "highlighted": "ma[tt]a", "description": "long voiceless alveolar stop" },
          { "ipa": "sː", "example": "いっさい issai", "highlighted": "i[ss]ai", "description": "long voiceless alveolar fricative" },
          { "ipa": "kː", "example": "がっこう gakkō", "highlighted": "ga[kk]ō", "description": "long voiceless velar stop" }
        ]
      ]
    }
  ]
},

"arabic": {
  "name": "Arabic (MSA)",
  "flag": "🇸🇦",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Variety", "text": "Modern Standard Arabic (MSA). Spoken dialects differ, e.g. ج is [g] in Egypt and ق is often [ʔ] or [g]." },
    { "topic": "Romanisation", "text": "ALA-LC, the standard English-language library romanisation: ṭ ḍ ṣ ẓ for the emphatics, ḥ for ح, ʿ for ع, ʾ for the glottal stop, macrons for long vowels." },
    { "topic": "Layout", "text": "Each emphatic (pharyngealised) consonant sits beside its plain partner (t tˤ, s sˤ). Columns run lips → throat, which puts Arabic's many back-of-mouth sounds at the right." }
  ],
  "sections": [
    {
      "title": "Vowels",
      "subtitle": "Rows: close / open. Long vowels on the outside",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "iː", "example": "كبير kabīr", "highlighted": "kab[ī]r", "description": "long close front vowel" },
          { "ipa": "i", "example": "بنت bint", "highlighted": "b[i]nt", "description": "close front unrounded vowel" },
          { "ipa": "u", "example": "كتب kutub", "highlighted": "k[u]tub", "description": "close back rounded vowel" },
          { "ipa": "uː", "example": "نور nūr", "highlighted": "n[ū]r", "description": "long close back vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "قلم qalam", "highlighted": "q[a]lam", "description": "open central unrounded vowel" },
          { "ipa": "aː", "example": "باب bāb", "highlighted": "b[ā]b", "description": "long open central vowel" },
          null
        ]
      ]
    },
    {
      "title": "Stops & Affricates",
      "subtitle": "Emphatic (pharyngealised) partners beside plain ones",
      "category": "consonant",
      "at": [3, 1],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          null,
          { "ipa": "t", "example": "تين tīn", "highlighted": "[t]īn", "needsSchwa": true, "description": "voiceless alveolar stop" },
          { "ipa": "tˤ", "example": "طير ṭayr", "highlighted": "[ṭ]ayr", "needsSchwa": true, "description": "voiceless pharyngealized alveolar stop" },
          null,
          { "ipa": "k", "example": "كلب kalb", "highlighted": "[k]alb", "needsSchwa": true, "description": "voiceless velar stop" },
          { "ipa": "q", "example": "قلب qalb", "highlighted": "[q]alb", "needsSchwa": true, "description": "voiceless uvular stop" },
          { "ipa": "ʔ", "example": "أسد ʾasad", "highlighted": "[ʾ]asad", "description": "glottal stop" }
        ],
        [
          { "ipa": "b", "example": "باب bāb", "highlighted": "[b]āb", "description": "voiced bilabial stop" },
          { "ipa": "d", "example": "دار dār", "highlighted": "[d]ār", "description": "voiced alveolar stop" },
          { "ipa": "dˤ", "example": "ضرب ḍarb", "highlighted": "[ḍ]arb", "description": "voiced pharyngealized alveolar stop" },
          { "ipa": "dʒ", "example": "جمال jamāl", "highlighted": "[j]amāl", "description": "voiced postalveolar affricate" },
          null,
          null,
          null
        ]
      ]
    },
    {
      "title": "Fricatives",
      "subtitle": "Emphatic partners beside plain ones; columns lips → throat",
      "category": "consonant",
      "at": [5, 1],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          { "ipa": "f", "example": "فم fam", "highlighted": "[f]am", "description": "voiceless labiodental fricative" },
          { "ipa": "θ", "example": "ثلج thalj", "highlighted": "[th]alj", "description": "voiceless dental fricative" },
          null,
          { "ipa": "s", "example": "سمك samak", "highlighted": "[s]amak", "description": "voiceless alveolar fricative" },
          { "ipa": "sˤ", "example": "صبر ṣabr", "highlighted": "[ṣ]abr", "description": "voiceless pharyngealized alveolar fricative" },
          { "ipa": "ʃ", "example": "شمس shams", "highlighted": "[sh]ams", "description": "voiceless postalveolar fricative" },
          { "ipa": "x", "example": "خبز khubz", "highlighted": "[kh]ubz", "description": "voiceless velar fricative" },
          { "ipa": "ħ", "example": "حب ḥubb", "highlighted": "[ḥ]ubb", "description": "voiceless pharyngeal fricative" },
          { "ipa": "h", "example": "هواء hawāʾ", "highlighted": "[h]awāʾ", "description": "voiceless glottal fricative" }
        ],
        [
          null,
          { "ipa": "ð", "example": "ذهب dhahab", "highlighted": "[dh]ahab", "description": "voiced dental fricative" },
          { "ipa": "ðˤ", "example": "ظهر ẓahr", "highlighted": "[ẓ]ahr", "description": "voiced pharyngealized dental fricative" },
          { "ipa": "z", "example": "زيت zayt", "highlighted": "[z]ayt", "description": "voiced alveolar fricative" },
          null,
          null,
          { "ipa": "ɣ", "example": "غرب gharb", "highlighted": "[gh]arb", "description": "voiced velar fricative" },
          { "ipa": "ʕ", "example": "عين ʿayn", "highlighted": "[ʿ]ayn", "description": "voiced pharyngeal fricative" },
          null
        ]
      ]
    },
    {
      "title": "Sonorants",
      "category": "consonant",
      "at": [7, 1],
      "subtype": "sonorant",
      "rows": [
        [
          { "ipa": "m", "example": "ماء māʾ", "highlighted": "[m]āʾ", "description": "bilabial nasal" },
          { "ipa": "n", "example": "نار nār", "highlighted": "[n]ār", "description": "alveolar nasal" },
          { "ipa": "l", "example": "ليل layl", "highlighted": "[l]ayl", "description": "alveolar lateral approximant" },
          { "ipa": "r", "example": "رأس raʾs", "highlighted": "[r]aʾs", "description": "alveolar trill" },
          { "ipa": "j", "example": "يد yad", "highlighted": "[y]ad", "description": "palatal approximant" },
          { "ipa": "w", "example": "ورد ward", "highlighted": "[w]ard", "description": "labial-velar approximant" }
        ]
      ]
    }
  ]
},

"hindi": {
  "name": "Hindi (Standard)",
  "flag": "🇮🇳",
  "defaultVoice": "male",
  "notes": [
    { "topic": "Romanisation", "text": "ISO 15919, the standard scholarly romanisation of Devanagari." },
    { "topic": "Layout", "text": "The stops follow the Devanagari varga grid that Hindi speakers learn at school: columns by place, rows voiceless / aspirated / voiced / breathy voiced / nasal." },
    { "topic": "Symbols", "text": "च छ ज झ are written tʃ tʃʰ dʒ dʒʱ (affricates, as most learners hear them) rather than the older palatal-stop symbols c cʰ ɟ ɟʱ. Short i and u are ɪ and ʊ." },
    { "topic": "Not shown", "text": "ɲ (ञ) is left empty: it barely occurs in Hindi as a separate sound (ज्ञान is pronounced gyān). Nasal vowels (हाँ) and the Perso-Arabic loan sounds (f, z, x, ɣ, q) are not shown." }
  ],
  "sections": [
    {
      "title": "Vowels (स्वर)",
      "subtitle": "Rows: close / mid / open. Columns: front → back. Long vowels on the outside",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "iː", "example": "ईश्वर īśvar", "highlighted": "[ī]śvar", "description": "close front unrounded vowel (long)" },
          { "ipa": "ɪ", "example": "इति iti", "highlighted": "[i]ti", "description": "near-close front unrounded vowel (short i)" },
          null,
          { "ipa": "ʊ", "example": "उठा uṭhā", "highlighted": "[u]ṭhā", "description": "near-close back rounded vowel (short u)" },
          { "ipa": "uː", "example": "ऊपर ūpar", "highlighted": "[ū]par", "description": "close back rounded vowel (long)" }
        ],
        [
          { "ipa": "eː", "example": "एक ek", "highlighted": "[e]k", "description": "close-mid front unrounded vowel" },
          { "ipa": "ɛː", "example": "ऐनक ainak", "highlighted": "[ai]nak", "description": "open-mid front unrounded vowel" },
          { "ipa": "ə", "example": "अगर agar", "highlighted": "[a]gar", "description": "mid central vowel (schwa)" },
          { "ipa": "ɔː", "example": "औरत aurat", "highlighted": "[au]rat", "description": "open-mid back rounded vowel" },
          { "ipa": "oː", "example": "ओखली okhlī", "highlighted": "[o]khlī", "description": "close-mid back rounded vowel" }
        ],
        [
          null,
          null,
          { "ipa": "aː", "example": "आम ām", "highlighted": "[ā]m", "description": "open central unrounded vowel (long)" },
          null,
          null
        ]
      ]
    },
    {
      "title": "Stops & Nasals (वर्ग)",
      "subtitle": "Rows: voiceless / aspirated / voiced / breathy voiced / nasal. Columns: lips → back of mouth (the Devanagari varga order)",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["unvoiced", "aspirated", "voiced", "voiced", "sonorant"],
      "rows": [
        [
          { "ipa": "p", "example": "पानी pānī", "highlighted": "[p]ānī", "needsSchwa": true, "description": "voiceless bilabial stop (unaspirated)" },
          { "ipa": "t̪", "example": "ताज tāj", "highlighted": "[t]āj", "needsSchwa": true, "description": "voiceless dental stop (unaspirated)" },
          { "ipa": "ʈ", "example": "टोपी ṭopī", "highlighted": "[ṭ]opī", "needsSchwa": true, "description": "voiceless retroflex stop (unaspirated)" },
          { "ipa": "tʃ", "example": "चाय cāy", "highlighted": "[c]āy", "needsSchwa": true, "description": "voiceless postalveolar affricate" },
          { "ipa": "k", "example": "काम kām", "highlighted": "[k]ām", "needsSchwa": true, "description": "voiceless velar stop (unaspirated)" }
        ],
        [
          { "ipa": "pʰ", "example": "फल phal", "highlighted": "[ph]al", "needsSchwa": true, "description": "voiceless bilabial stop (aspirated)" },
          { "ipa": "t̪ʰ", "example": "थाली thālī", "highlighted": "[th]ālī", "needsSchwa": true, "description": "voiceless dental stop (aspirated)" },
          { "ipa": "ʈʰ", "example": "ठंडा ṭhaṇḍā", "highlighted": "[ṭh]aṇḍā", "needsSchwa": true, "description": "voiceless retroflex stop (aspirated)" },
          { "ipa": "tʃʰ", "example": "छत chat", "highlighted": "[ch]at", "needsSchwa": true, "description": "aspirated postalveolar affricate" },
          { "ipa": "kʰ", "example": "खाना khānā", "highlighted": "[kh]ānā", "needsSchwa": true, "description": "voiceless velar stop (aspirated)" }
        ],
        [
          { "ipa": "b", "example": "बस bas", "highlighted": "[b]as", "description": "voiced bilabial stop (unaspirated)" },
          { "ipa": "d̪", "example": "दाल dāl", "highlighted": "[d]āl", "description": "voiced dental stop (unaspirated)" },
          { "ipa": "ɖ", "example": "डाल ḍāl", "highlighted": "[ḍ]āl", "description": "voiced retroflex stop (unaspirated)" },
          { "ipa": "dʒ", "example": "जल jal", "highlighted": "[j]al", "description": "voiced postalveolar affricate" },
          { "ipa": "g", "example": "गाना gānā", "highlighted": "[g]ānā", "description": "voiced velar stop (unaspirated)" }
        ],
        [
          { "ipa": "bʱ", "example": "भाई bhāī", "highlighted": "[bh]āī", "description": "voiced bilabial stop (aspirated)" },
          { "ipa": "d̪ʱ", "example": "धन dhan", "highlighted": "[dh]an", "description": "voiced dental stop (aspirated)" },
          { "ipa": "ɖʱ", "example": "ढोल ḍhol", "highlighted": "[ḍh]ol", "description": "voiced retroflex stop (aspirated)" },
          { "ipa": "dʒʱ", "example": "झील jhīl", "highlighted": "[jh]īl", "description": "breathy voiced postalveolar affricate" },
          { "ipa": "gʱ", "example": "घर ghar", "highlighted": "[gh]ar", "description": "voiced velar stop (aspirated)" }
        ],
        [
          { "ipa": "m", "example": "माता mātā", "highlighted": "[m]ātā", "description": "bilabial nasal" },
          { "ipa": "n", "example": "नाक nāk", "highlighted": "[n]āk", "description": "dental nasal" },
          { "ipa": "ɳ", "example": "कारण kāraṇ", "highlighted": "kāra[ṇ]", "description": "retroflex nasal" },
          null,
          { "ipa": "ŋ", "example": "रंग raṅg", "highlighted": "ra[ṅ]g", "description": "velar nasal (only before k, g)" }
        ]
      ]
    },
    {
      "title": "Fricatives & Approximants",
      "category": "consonant",
      "at": [4, 7],
      "rowSubtypes": ["unvoiced", "voiced"],
      "rows": [
        [
          { "ipa": "s", "example": "साथ sāth", "highlighted": "[s]āth", "description": "voiceless alveolar fricative" },
          { "ipa": "ʃ", "example": "शहर śahar", "highlighted": "[ś]ahar", "description": "voiceless postalveolar fricative" }
        ],
        [
          { "ipa": "ʋ", "example": "वह vah", "highlighted": "[v]ah", "description": "labiodental approximant" },
          { "ipa": "l", "example": "लाल lāl", "highlighted": "[l]āl", "description": "alveolar lateral approximant" },
          { "ipa": "r", "example": "राम rām", "highlighted": "[r]ām", "description": "alveolar trill" },
          { "ipa": "ɽ", "example": "बड़ा baṛā", "highlighted": "ba[ṛ]ā", "description": "retroflex flap" },
          { "ipa": "ɽʱ", "example": "पढ़ना paṛhnā", "highlighted": "pa[ṛh]nā", "description": "breathy voiced retroflex flap" },
          { "ipa": "j", "example": "यह yah", "highlighted": "[y]ah", "description": "palatal approximant" },
          { "ipa": "ɦ", "example": "हाथ hāth", "highlighted": "[h]āth", "description": "voiced glottal fricative" }
        ]
      ]
    }
  ]
},

"korean": {
  "name": "Korean (Seoul)",
  "flag": "🇰🇷",
  "defaultVoice": "female",
  "notes": [
    { "topic": "Accent", "text": "Contemporary Seoul Korean." },
    { "topic": "Romanisation", "text": "Revised Romanization, the official South Korean system." },
    { "topic": "Vowels", "text": "Seven monophthongs, as spoken by most Seoul speakers today. ㅔ and ㅐ have merged into one sound (e); ㅟ and ㅚ, listed as monophthongs in older textbooks, are pronounced as the diphthongs wi and we." },
    { "topic": "Consonants", "text": "Korean stops contrast lenis / aspirated / tense rather than voiced / voiceless, so the rows and colours show that three-way contrast. ㄹ is [ɾ] between vowels and [l] at the end of a syllable." }
  ],
  "sections": [
    {
      "title": "Vowels (모음)",
      "subtitle": "Rows: close / mid / open. Columns: front → back",
      "category": "vowel",
      "at": [1, 1],
      "subtype": "oral",
      "rows": [
        [
          { "ipa": "i", "example": "이 i (two)", "highlighted": "[i]", "description": "close front unrounded vowel" },
          { "ipa": "ɯ", "example": "그 geu (that)", "highlighted": "g[eu]", "description": "close back unrounded vowel" },
          { "ipa": "u", "example": "우유 uyu (milk)", "highlighted": "[u]yu", "description": "close back rounded vowel" }
        ],
        [
          { "ipa": "e", "example": "네 ne (yes)", "highlighted": "n[e]", "description": "mid front unrounded vowel (ㅔ and ㅐ)" },
          { "ipa": "ʌ", "example": "어머니 eomeoni (mother)", "highlighted": "[eo]meoni", "description": "open-mid back unrounded vowel" },
          { "ipa": "o", "example": "오이 oi (cucumber)", "highlighted": "[o]i", "description": "mid back rounded vowel" }
        ],
        [
          null,
          { "ipa": "a", "example": "아이 ai (child)", "highlighted": "[a]i", "description": "open central unrounded vowel" },
          null
        ]
      ]
    },
    {
      "title": "Diphthongs",
      "subtitle": "Rows: from j / from w / ɰi",
      "category": "diphthong",
      "at": [1, 5],
      "subtype": "diphthong",
      "rows": [
        [
          { "ipa": "ju", "example": "유리 yuri (glass)", "highlighted": "[yu]ri", "description": "rising diphthong from [j]" },
          { "ipa": "je", "example": "예 ye (yes)", "highlighted": "[ye]", "description": "rising diphthong from [j]" },
          { "ipa": "jʌ", "example": "여자 yeoja (woman)", "highlighted": "[yeo]ja", "description": "rising diphthong from [j]" },
          { "ipa": "jo", "example": "요리 yori (cooking)", "highlighted": "[yo]ri", "description": "rising diphthong from [j]" },
          { "ipa": "ja", "example": "야구 yagu (baseball)", "highlighted": "[ya]gu", "description": "rising diphthong from [j]" }
        ],
        [
          { "ipa": "wi", "example": "위 wi (top)", "highlighted": "[wi]", "description": "rising diphthong from [w]" },
          { "ipa": "we", "example": "회사 hoesa (company)", "highlighted": "h[oe]sa", "description": "rising diphthong from [w] (ㅚ ㅙ ㅞ)" },
          { "ipa": "wʌ", "example": "뭐 mwo (what)", "highlighted": "m[wo]", "description": "rising diphthong from [w]" },
          null,
          { "ipa": "wa", "example": "사과 sagwa (apple)", "highlighted": "sag[wa]", "description": "rising diphthong from [w]" }
        ],
        [
          { "ipa": "ɰi", "example": "의사 uisa (doctor)", "highlighted": "[ui]sa", "description": "diphthong ɯ + i (ㅢ)" },
          null,
          null,
          null,
          null
        ]
      ]
    },
    {
      "title": "Consonants (자음)",
      "subtitle": "Rows: lenis / aspirated / tense. Columns: lips → throat",
      "category": "consonant",
      "at": [4, 1],
      "rowSubtypes": ["lenis", "aspirated", "tense"],
      "rows": [
        [
          { "ipa": "p", "example": "바다 bada (sea)", "highlighted": "[b]ada", "description": "lenis bilabial stop" },
          { "ipa": "t", "example": "다리 dari (leg)", "highlighted": "[d]ari", "description": "lenis alveolar stop" },
          { "ipa": "s", "example": "사다 sada (buy)", "highlighted": "[s]ada", "description": "lenis alveolar fricative" },
          { "ipa": "tɕ", "example": "자다 jada (sleep)", "highlighted": "[j]ada", "description": "lenis alveolopalatal affricate" },
          { "ipa": "k", "example": "가다 gada (go)", "highlighted": "[g]ada", "description": "lenis velar stop" },
          { "ipa": "h", "example": "하다 hada (do)", "highlighted": "[h]ada", "description": "voiceless glottal fricative" }
        ],
        [
          { "ipa": "pʰ", "example": "파도 pado (wave)", "highlighted": "[p]ado", "needsSchwa": true, "description": "aspirated bilabial stop" },
          { "ipa": "tʰ", "example": "타다 tada (ride)", "highlighted": "[t]ada", "needsSchwa": true, "description": "aspirated alveolar stop" },
          null,
          { "ipa": "tɕʰ", "example": "차다 chada (kick)", "highlighted": "[ch]ada", "needsSchwa": true, "description": "aspirated alveolopalatal affricate" },
          { "ipa": "kʰ", "example": "카드 kadeu (card)", "highlighted": "[k]adeu", "needsSchwa": true, "description": "aspirated velar stop" },
          null
        ],
        [
          { "ipa": "p͈", "example": "빵 ppang (bread)", "highlighted": "[pp]ang", "needsSchwa": true, "description": "fortis bilabial stop" },
          { "ipa": "t͈", "example": "따다 ttada (pick)", "highlighted": "[tt]ada", "needsSchwa": true, "description": "fortis alveolar stop" },
          { "ipa": "s͈", "example": "싸다 ssada (cheap)", "highlighted": "[ss]ada", "description": "fortis alveolar fricative" },
          { "ipa": "t͈ɕ", "example": "짜다 jjada (salty)", "highlighted": "[jj]ada", "needsSchwa": true, "description": "fortis alveolopalatal affricate" },
          { "ipa": "k͈", "example": "까다 kkada (peel)", "highlighted": "[kk]ada", "needsSchwa": true, "description": "fortis velar stop" },
          null
        ]
      ]
    },
    {
      "title": "Nasals & Liquids",
      "category": "consonant",
      "at": [7, 1],
      "subtype": "sonorant",
      "rows": [
        [
          { "ipa": "m", "example": "말 mal (horse)", "highlighted": "[m]al", "description": "bilabial nasal" },
          { "ipa": "n", "example": "나라 nara (country)", "highlighted": "[n]ara", "description": "alveolar nasal" },
          { "ipa": "ŋ", "example": "강 gang (river)", "highlighted": "ga[ng]", "description": "velar nasal" },
          { "ipa": "l", "example": "달 dal (moon)", "highlighted": "da[l]", "description": "alveolar lateral approximant (ㄹ at the end of a syllable)" },
          { "ipa": "ɾ", "example": "나라 nara (country)", "highlighted": "na[r]a", "description": "alveolar tap (ㄹ between vowels)" }
        ]
      ]
    }
  ]
},

};

