const WORDLE_ANSWERS = [
  "about", "above", "actor", "acute", "admit", "adopt", "adult", "after", "again", "agent",
  "agree", "ahead", "alarm", "album", "alert", "alike", "alive", "allow", "alone", "along",
  "alter", "among", "anger", "angle", "angry", "apart", "apple", "apply", "arena", "argue",
  "arise", "array", "arrow", "aside", "asset", "avoid", "awake", "award", "aware", "badly",
  "baker", "basic", "basis", "beach", "began", "begin", "begun", "being", "below", "bench",
  "birth", "black", "blame", "blank", "blast", "blind", "block", "blood", "board", "boost",
  "booth", "bound", "brain", "brand", "bread", "break", "breed", "brief", "bring", "broad",
  "broke", "brown", "build", "built", "buyer", "cable", "candy", "carry", "catch", "cause",
  "chain", "chair", "chart", "chase", "cheap", "check", "chest", "chief", "child", "chose",
  "civil", "claim", "class", "clean", "clear", "click", "climb", "clock", "close", "cloud",
  "coach", "coast", "could", "count", "court", "cover", "craft", "crash", "cream", "crime",
  "cross", "crowd", "crown", "curve", "cycle", "daily", "dance", "dated", "dealt", "death",
  "debut", "delay", "depth", "dirty", "dozen", "draft", "drama", "drawn", "dream", "dress",
  "drill", "drink", "drive", "drove", "dying", "eager", "early", "earth", "eight", "elbow",
  "elect", "empty", "enemy", "enjoy", "enter", "entry", "equal", "error", "event", "every",
  "exact", "exist", "extra", "faith", "false", "fault", "favor", "feast", "fence", "field",
  "fifth", "fifty", "fight", "final", "first", "fixed", "flame", "flash", "fleet", "floor",
  "fluid", "focus", "force", "forth", "forty", "forum", "found", "frame", "fresh", "front",
  "fruit", "fully", "funny", "giant", "given", "glass", "globe", "going", "grace", "grade",
  "grain", "grand", "grant", "grass", "grave", "great", "green", "gross", "group", "grown",
  "guard", "guess", "guest", "guide", "happy", "harsh", "haste", "heart", "heavy", "hello",
  "hence", "hobby", "honey", "honor", "horse", "hotel", "house", "human", "ideal", "image",
  "index", "inner", "input", "issue", "joint", "judge", "known", "label", "large", "laser",
  "later", "laugh", "layer", "learn", "lease", "least", "leave", "legal", "lemon", "level",
  "light", "limit", "lives", "local", "logic", "loose", "lower", "lucky", "lunch", "lying",
  "magic", "major", "maker", "march", "match", "maybe", "mayor", "meant", "media", "metal",
  "might", "minor", "minus", "mixed", "model", "money", "month", "moral", "motor", "mount",
  "mouse", "mouth", "movie", "music", "needs", "never", "newly", "night", "noise", "north",
  "noted", "novel", "nurse", "occur", "ocean", "offer", "often", "order", "other", "ought",
  "paint", "panel", "paper", "party", "peace", "phase", "phone", "photo", "piece", "pilot",
  "pitch", "place", "plain", "plane", "plant", "plate", "point", "pound", "power", "press",
  "price", "pride", "prime", "print", "prior", "prize", "proof", "proud", "prove", "queen",
  "quick", "quiet", "quite", "radio", "raise", "range", "rapid", "ratio", "reach", "ready",
  "refer", "right", "rival", "river", "roast", "robot", "rough", "round", "route", "royal",
  "rural", "sadly", "scale", "scene", "scope", "score", "sense", "serve", "seven", "shall",
  "shape", "share", "sharp", "sheet", "shelf", "shell", "shift", "shine", "shirt", "shock",
  "shoot", "short", "shown", "sight", "since", "sixth", "sixty", "skill", "sleep", "slide",
  "small", "smart", "smile", "smoke", "solid", "solve", "sorry", "sound", "south", "space",
  "spare", "speak", "speed", "spend", "spent", "split", "spoke", "sport", "staff", "stage",
  "stake", "stand", "start", "state", "steam", "steel", "stick", "still", "stock", "stone",
  "stood", "store", "storm", "story", "strip", "stuck", "study", "stuff", "style", "sugar",
  "suite", "super", "sweet", "table", "taken", "taste", "teach", "teeth", "thank", "theft",
  "their", "theme", "there", "these", "thick", "thing", "think", "third", "those", "three",
  "threw", "throw", "tight", "times", "tired", "title", "today", "topic", "total", "touch",
  "tough", "tower", "track", "trade", "train", "treat", "trend", "trial", "tried", "tries",
  "truck", "truly", "trust", "truth", "twice", "under", "union", "unity", "until", "upper",
  "upset", "urban", "usage", "usual", "valid", "value", "video", "virus", "visit", "vital",
  "voice", "waste", "watch", "water", "wheel", "where", "which", "while", "white", "whole",
  "whose", "woman", "women", "world", "worry", "worse", "worst", "worth", "would", "wound",
  "write", "wrong", "wrote", "yield", "young", "youth"
];

const WORDLE_EXTRA = [
  "abide", "abled", "abode", "abort", "absor", "abuse", "acorn", "adapt", "adept", "admin",
  "adore", "adorn", "affix", "afoot", "agile", "aging", "agony", "aided",
  "aimed", "aired", "aisle", "alien", "align", "allay", "alley", "allot", "aloft", "aloud",
  "alpha", "altar", "amass", "amber", "amble", "amend", "ample", "amply", "amuse", "angel",
  "ankle", "annex", "annoy", "antic", "anvil", "aorta", "apron", "aptly", "arbor", "ardor",
  "aroma", "arose", "arson", "artsy", "ascot", "ashen", "askew", "atlas", "atoll", "atone",
  "attic", "audio", "audit", "aunty", "avail", "avert", "avian", "awoke", "axiom", "azure",
  "bacon", "badge", "bagel", "baggy", "baked", "baler", "balmy", "banjo", "barge", "baron",
  "basin", "baste", "batch", "baton", "batty", "bayou", "beady", "beard", "beast", "beech",
  "belly", "berry", "bible", "bicep", "binge", "birch", "birth", "bison", "bitch", "blade",
  "bland", "bleak", "bleat", "bleed", "blend", "bless", "blimp", "blink", "bliss", "blitz",
  "bloat", "blond", "bloom", "blown", "bluer", "bluff", "blunt", "blurt", "blush", "board",
  "boast", "bogus", "bonus", "booze", "bossy", "botch", "bough", "boxer", "brace", "braid",
  "brash", "brave", "bravo", "brawl", "brawn", "breed", "briar", "bribe", "brick", "bride",
  "brine", "brink", "brisk", "broil", "brook", "broom", "broth", "brush", "brute", "buddy",
  "budge", "buggy", "bugle", "bulge", "bully", "bunch", "burnt", "burst", "bushy", "butch",
  "butte", "buxom", "cacao", "cache", "cacti", "caddy", "cadet", "cagey", "cairn", "camel",
  "canal", "canny", "canoe", "canto", "caper", "caput", "cargo", "carol", "caste", "cater",
  "caulk", "cease", "cedar", "cello", "chafe", "chaff", "chant", "chaos", "charm",
  "chasm", "cheat", "cheek", "cheer", "chess", "chick", "chide", "chili", "chill", "chime",
  "chirp", "chock", "choir", "choke", "chord", "chore", "chuck", "chump", "chunk", "churn",
  "chute", "cider", "cigar", "cinch", "circa", "civic", "clack", "clamp", "clang", "clank",
  "clasp", "clerk", "cleft", "cliff", "cling", "clink", "cloak", "clone", "clout", "clown",
  "cluck", "clued", "clump", "clung", "coast", "cobra", "cocoa", "comet", "comma", "conch",
  "coral", "corny", "couch", "cough", "could", "coupe", "covet", "cower", "coyly", "crack",
  "crane", "crank", "crate", "crave", "craze", "crazy", "creak", "creed", "creek", "creep",
  "creme", "crepe", "crept", "cress", "crest", "crier", "crisp", "croak", "crock", "crone",
  "crony", "crook", "croon", "crude", "crumb", "crush", "crust", "crypt", "cubic", "cumin",
  "curio", "curly", "curry", "curse", "curvy", "cushy", "cutie", "cyber", "cynic", "daddy",
  "daffy", "dairy", "daisy", "dally", "dandy", "dread", "dealt", "debit", "decay", "decor",
  "decoy", "decry", "defer", "deign", "deity", "delta", "demon", "denim", "dense", "depot",
  "derby", "deter", "detox", "deuce", "devil", "diary", "dicey", "digit", "dilly", "dimly",
  "diner", "dingo", "dingy", "diode", "dirge", "disco", "ditch", "ditto", "ditty", "diver",
  "dizzy", "dodge", "dodgy", "dogma", "dolly", "donor", "donut", "dopey", "doubt", "dough",
  "dowdy", "dowel", "downy", "dowry", "dozen", "drake", "drape", "drawl", "dread", "dried",
  "drier", "drift", "droit", "droll", "drone", "drool", "droop", "dross", "drown", "druid",
  "drunk", "dryer", "dryly", "duchy", "dully", "dummy", "dumpy", "dunce", "dusky", "dusty",
  "dutch", "duvet", "dwarf", "dwell", "dwelt", "dying", "eaten", "eater", "ebony",
  "edict", "edify", "eerie", "egret", "eider", "eight", "eject", "eking", "elate", "elbow",
  "elder", "elect", "elegy", "elfin", "elide", "elite", "elope", "elude", "email", "embed",
  "ember", "emcee", "empty", "enact", "endow", "enemy", "enjoy", "ennui", "ensue", "enter",
  "envoy", "epoch", "epoxy", "equip", "erase", "erect", "erode", "error", "erupt", "essay",
  "ester", "ether", "ethic", "evade", "evoke", "exact", "exalt", "excel", "exert", "exile",
  "exist", "expel", "extol", "extra", "exult", "eying", "fable", "facet", "faint", "fairy",
  "fanny", "fault", "favor", "feast", "fecal", "feign", "fella", "felon", "femur", "ferry",
  "fetch", "fetid", "fetus", "fever", "fewer", "fiber", "field", "fiend", "fiery", "filly",
  "filmy", "filth", "final", "finch", "finer", "first", "fishy", "fixer", "fizzy", "fjord",
  "flack", "flail", "flair", "flake", "flaky", "flame", "flank", "flare", "flash", "flask",
  "fleck", "fleet", "flesh", "fleck", "flick", "flier", "fling", "flint", "flirt", "float",
  "flock", "flood", "floor", "flora", "floss", "flour", "flout", "flown", "fluff", "fluid",
  "fluke", "flume", "flung", "flunk", "flush", "flute", "foamy", "focal", "focus", "foggy",
  "foist", "folio", "folly", "foray", "force", "forge", "forgo", "forte", "forth", "forty",
  "forum", "found", "foyer", "frail", "frame", "frank", "fraud", "freak", "freed", "fresh",
  "friar", "fried", "frill", "frisk", "fritz", "frock", "frond", "front", "frost", "froth",
  "frown", "froze", "fruit", "fudge", "fugue", "fully", "fungi", "funky", "funny", "furor",
  "furry", "fussy", "fuzzy", "gaffe", "gaily", "gamer", "gamma", "gamut", "gassy", "gaudy",
  "gauge", "gaunt", "gauze", "gavel", "gawky", "gayer", "gayly", "gazer", "gecko", "geeky",
  "geese", "genie", "genre", "ghost", "ghoul", "giant", "giddy", "gipsy", "girly", "girth",
  "given", "giver", "glade", "gland", "glare", "glass", "glaze", "gleam", "glean", "glide",
  "glint", "gloat", "globe", "gloom", "glory", "gloss", "glove", "glyph", "gnash", "gnome",
  "godly", "going", "golem", "golly", "goner", "goody", "gooey", "goofy", "goose", "gorge",
  "gouge", "gourd", "grace", "grade", "graft", "grail", "grain", "grand", "grant", "grape",
  "graph", "grasp", "grass", "grate", "grave", "gravy", "graze", "great", "greed", "green",
  "greet", "grief", "grill", "grime", "grimy", "grind", "gripe", "groan", "groin", "groom",
  "grope", "gross", "group", "grout", "grove", "growl", "grown", "gruel", "gruff", "grunt",
  "guard", "guava", "guess", "guest", "guide", "guild", "guile", "guilt", "guise", "gulch",
  "gully", "gumbo", "gummy", "guppy", "gusto", "gusty", "gypsy", "habit", "hairy", "halve",
  "handy", "happy", "hardy", "harem", "harpy", "harry", "harsh", "haste", "hasty", "hatch",
  "hater", "haunt", "haven", "havoc", "hazel", "heady", "heard", "heart", "heath", "heave",
  "heavy", "hedge", "hefty", "heist", "helix", "hello", "hence", "heron", "hilly", "hinge",
  "hippo", "hippy", "hitch", "hoard", "hobby", "hoist", "holly", "homie", "honey", "honor",
  "horde", "horny", "horse", "hotel", "hotly", "hound", "house", "hovel", "hover", "howdy",
  "human", "humid", "humor", "humph", "humus", "hunch", "hunky", "hurry", "husky", "hussy",
  "hutch", "hydro", "hyena", "hymen", "hyper", "icily", "icing", "ideal", "idiom", "idiot",
  "idler", "idyll", "igloo", "iliac", "image", "imbue", "impel", "imply", "inane", "inbox",
  "incur", "index", "inept", "inert", "infer", "ingot", "inlay", "inlet", "inner", "input",
  "inter", "intro", "ionic", "irate", "irony", "islet", "issue", "itchy", "ivory", "jaunt",
  "jazzy", "jelly", "jerky", "jetty", "jewel", "jiffy", "joint", "joist", "joker", "jolly",
  "joust", "judge", "juice", "juicy", "jumbo", "jumpy", "junta", "junto", "juror", "karma",
  "kayak", "kebab", "khaki", "kinky", "kiosk", "kitty", "knack", "knave", "knead", "kneed",
  "kneel", "knelt", "knife", "knock", "knoll", "known", "koala", "krill", "label", "labor",
  "laden", "ladle", "lager", "lance", "lanky", "lapel", "lapse", "large", "larva", "lasso",
  "latch", "later", "lathe", "latte", "laugh", "layer", "leach", "leafy", "leaky", "leant",
  "leapt", "learn", "lease", "leash", "least", "leave", "ledge", "leech", "leery", "lefty",
  "legal", "leggy", "lemon", "lemur", "leper", "level", "lever", "libel", "liege", "light",
  "liken", "lilac", "limbo", "limit", "linen", "liner", "lingo", "lipid", "lithe", "liver",
  "livid", "llama", "loamy", "loath", "lobby", "local", "locus", "lodge", "lofty", "logic",
  "login", "loopy", "loose", "lorry", "loser", "louse", "lousy", "lover", "lower", "lowly",
  "loyal", "lucid", "lucky", "lumen", "lumpy", "lunar", "lunch", "lunge", "lupus", "lurch",
  "lurid", "lusty", "lying", "lymph", "lynch", "lyric", "macaw", "macho", "macro", "madam",
  "madly", "mafia", "magic", "magma", "maize", "major", "maker", "mambo", "mamma", "mammy",
  "mango", "mangy", "mania", "manic", "manly", "manor", "maple", "march", "marry", "marsh",
  "mason", "masse", "match", "matey", "mauve", "maxim", "maybe", "mayor", "mealy", "meant",
  "meaty", "mecca", "medal", "media", "medic", "melee", "melon", "mercy", "merge", "merit",
  "merry", "metal", "meter", "metro", "micro", "midge", "midst", "might", "milky", "mimic",
  "mince", "miner", "minim", "minor", "minty", "minus", "mirth", "miser", "missy", "mocha",
  "modal", "model", "modem", "mogul", "moist", "molar", "moldy", "money", "month", "moody",
  "moose", "moral", "moron", "morph", "mossy", "motel", "motif", "motor", "motto", "mould",
  "mound", "mount", "mourn", "mouse", "mouth", "mover", "movie", "mower", "mucky", "mucus",
  "muddy", "mulch", "mummy", "munch", "mural", "murky", "mushy", "music", "musky", "musty",
  "myrrh", "nadir", "naive", "nanny", "nasal", "nasty", "natal", "naval", "navel", "needy",
  "neigh", "nerdy", "nerve", "never", "newer", "newly", "nicer", "niche", "niece", "night",
  "ninja", "ninny", "ninth", "noble", "nobly", "noise", "noisy", "nomad", "noose", "north",
  "nosey", "notch", "noted", "novel", "nudge", "nurse", "nutty", "nylon", "nymph", "oaken",
  "obese", "occur", "ocean", "octal", "octet", "odder", "oddly", "offal", "offer", "often",
  "olden", "older", "olive", "ombre", "omega", "onion", "onset", "opera", "opine", "opium",
  "optic", "orbit", "order", "organ", "other", "otter", "ought", "ounce", "outdo", "outer",
  "outgo", "ovary", "ovate", "overt", "ovine", "ovoid", "owing", "owner", "oxide", "ozone",
  "paddy", "pagan", "paint", "paler", "palsy", "panel", "panic", "pansy", "papal", "paper",
  "parer", "parka", "parry", "parse", "party", "pasta", "paste", "pasty", "patch", "patio",
  "patsy", "pattu", "pause", "payee", "payer", "peace", "peach", "pearl", "pecan", "pedal",
  "penal", "pence", "penne", "penny", "perch", "peril", "perky", "pesky", "pesto", "petal",
  "petty", "phase", "phone", "phony", "photo", "piano", "picky", "piece", "piety", "piggy",
  "pilot", "pinch", "piney", "pinky", "pinto", "piper", "pique", "pitch", "pithy", "pivot",
  "pixel", "pixie", "pizza", "place", "plaid", "plain", "plait", "plane", "plank", "plant",
  "plate", "plaza", "plead", "pleat", "plied", "plier", "pluck", "plumb", "plume", "plump",
  "plunk", "plush", "poesy", "point", "poise", "poker", "polar", "polka", "polyp", "pooch",
  "poppy", "porch", "posse", "pouch", "pound", "pouty", "power", "prank", "prawn", "preen",
  "press", "price", "prick", "pride", "pried", "prime", "primo", "print", "prior", "prism",
  "privy", "prize", "probe", "prone", "prong", "proof", "prose", "proud", "prove", "prowl",
  "proxy", "prude", "prune", "psalm", "pubic", "pudgy", "puget", "pulse", "punch", "pupil",
  "puppy", "puree", "purer", "purge", "purse", "pushy", "putty", "pygmy", "quack", "quail",
  "quake", "qualm", "quark", "quart", "quash", "quasi", "queen", "queer", "quell", "query",
  "quest", "queue", "quick", "quiet", "quill", "quilt", "quirk", "quite", "quota", "quote",
  "quoth", "rabbi", "rabid", "racer", "radar", "radii", "radio", "rainy", "raise", "rajah",
  "rally", "ralph", "ramen", "ranch", "randy", "range", "rapid", "rarer", "raspy", "ratio",
  "ratty", "raven", "rayon", "razor", "reach", "react", "ready", "realm", "rearm", "rebel",
  "rebus", "rebut", "recap", "recur", "reign", "relax", "relay", "relic", "remit", "renal",
  "renew", "repay", "repel", "reply", "rerun", "reset", "resin", "retro", "retry", "reuse",
  "revel", "revue", "rhino", "rhyme", "rider", "ridge", "rifle", "right", "rigid", "rigor",
  "rinse", "ripen", "riper", "risen", "riser", "risky", "rival", "river", "rivet", "roach",
  "roast", "robin", "robot", "rocky", "rodeo", "roger", "rogue", "roomy", "roost", "rotor",
  "rouge", "rough", "round", "rouse", "route", "rover", "rowdy", "rower", "royal", "ruddy",
  "ruder", "rugby", "ruler", "rumba", "rumor", "rupee", "rural", "rusty", "sadly", "safer",
  "saint", "salad", "sally", "salon", "salsa", "salty", "salve", "salvo", "sandy", "saner",
  "sappy", "sassy", "satin", "satyr", "sauce", "saucy", "sauna", "saute", "savor", "savoy",
  "savvy", "scald", "scale", "scalp", "scaly", "scamp", "scant", "scare", "scarf", "scary",
  "scene", "scent", "scion", "scoff", "scold", "scone", "scoop", "scope", "score", "scorn",
  "scour", "scout", "scowl", "scram", "scrap", "scree", "screw", "scrub", "scrum", "scuba",
  "sedan", "seedy", "segue", "seize", "semen", "sense", "sepia", "serif", "serum", "serve",
  "setup", "seven", "sever", "sewer", "shack", "shade", "shady", "shaft", "shake",
  "shaky", "shale", "shall", "shalt", "shame", "shank", "shape", "shard", "share", "shark",
  "sharp", "shave", "shawl", "shear", "sheen", "sheep", "sheer", "sheet", "sheik", "shelf",
  "shell", "shied", "shift", "shine", "shiny", "shire", "shirk", "shirt", "shoal", "shock",
  "shone", "shook", "shoot", "shore", "shorn", "short", "shout", "shove", "shown", "showy",
  "shrew", "shrub", "shrug", "shuck", "shunt", "shush", "shyly", "siege", "sieve", "sight",
  "sigma", "silky", "silly", "since", "sinew", "singe", "siren", "sissy", "sixth", "sixty",
  "skate", "skier", "skiff", "skill", "skimp", "skirt", "skulk", "skull", "skunk", "slack",
  "slain", "slang", "slant", "slash", "slate", "sleek", "sleep", "sleet", "slept", "slice",
  "slick", "slide", "slime", "slimy", "sling", "slink", "sloop", "slope", "slosh", "sloth",
  "slump", "slung", "slunk", "slurp", "slush", "slyly", "smack", "small", "smart", "smash",
  "smear", "smell", "smelt", "smile", "smirk", "smite", "smith", "smock", "smoke", "smoky",
  "smote", "snack", "snail", "snake", "snaky", "snare", "snarl", "sneak", "sneer", "snide",
  "sniff", "snipe", "snoop", "snore", "snort", "snout", "snowy", "snuck", "snuff", "soapy",
  "sober", "soggy", "solar", "solid", "solve", "sonar", "sonic", "sooth", "sooty", "sorry",
  "sound", "south", "sower", "space", "spade", "spank", "spare", "spark", "spasm", "spawn",
  "speak", "spear", "speck", "speed", "spell", "spend", "spent", "sperm", "spice", "spicy",
  "spied", "spiel", "spike", "spiky", "spill", "spilt", "spine", "spiny", "spire", "spite",
  "splat", "split", "spoil", "spoke", "spoof", "spook", "spool", "spoon", "spore", "sport",
  "spout", "spray", "spree", "sprig", "spunk", "spurn", "spurt", "squad", "squat", "squib",
  "stack", "staff", "stage", "staid", "stain", "stair", "stake", "stale", "stalk", "stall",
  "stamp", "stand", "stank", "stare", "stark", "start", "stash", "state", "stave", "stead",
  "steak", "steal", "steam", "steed", "steel", "steep", "steer", "stein", "stern", "stick",
  "stiff", "still", "stilt", "sting", "stink", "stint", "stock", "stoic", "stoke", "stole",
  "stomp", "stone", "stony", "stood", "stool", "stoop", "store", "stork", "storm", "story",
  "stout", "stove", "strap", "straw", "stray", "strip", "strut", "stuck", "study", "stuff",
  "stump", "stung", "stunk", "stunt", "style", "suave", "sugar", "suing", "suite", "sulky",
  "sully", "sumac", "sunny", "super", "surer", "surge", "surly", "sushi", "swami", "swamp",
  "swarm", "swash", "swath", "swear", "sweat", "sweep", "sweet", "swell", "swept", "swift",
  "swill", "swine", "swing", "swirl", "swish", "swoon", "swoop", "sword", "swore", "sworn",
  "swung", "synod", "syrup", "tabby", "table", "taboo", "tacit", "tacky", "taffy", "taint",
  "taken", "taker", "tally", "talon", "tamer", "tango", "tangy", "taper", "tapir", "tardy",
  "tarot", "taste", "tasty", "tatty", "taunt", "tawny", "teach", "teary", "tease", "teddy",
  "teeth", "tempo", "tenet", "tenor", "tense", "tenth", "tepee", "tepid", "terra", "terse",
  "testy", "thank", "theft", "their", "theme", "there", "these", "theta", "thick", "thief",
  "thigh", "thing", "think", "third", "thong", "thorn", "those", "three", "threw", "throb",
  "throw", "thrum", "thumb", "thump", "thyme", "tiara", "tibia", "tidal", "tiger", "tight",
  "tilde", "timer", "timid", "tipsy", "titan", "tithe", "title", "toast", "today", "toddy",
  "token", "tonal", "toner", "tonic", "tooth", "topaz", "topic", "torch", "torso", "torus",
  "total", "totem", "touch", "tough", "towel", "tower", "toxic", "toxin", "trace", "track",
  "tract", "trade", "trail", "train", "trait", "tramp", "trash", "trawl", "tread", "treat",
  "treed", "trend", "triad", "trial", "tribe", "trice", "trick", "tried", "tripe", "trite",
  "troll", "troop", "trope", "trout", "trove", "truce", "truck", "truer", "truly", "trump",
  "trunk", "truss", "trust", "truth", "tryst", "tubal", "tuber", "tulip", "tulle", "tumor",
  "tunic", "turbo", "tutor", "twang", "tweak", "tweed", "tweet", "twice", "twine", "twirl",
  "twist", "twixt", "tying", "udder", "ulcer", "ultra", "umbra", "uncle", "uncut", "under",
  "undid", "undue", "unfit", "unify", "union", "unite", "unity", "unlit", "unmet", "unset",
  "untie", "until", "unwed", "unzip", "upper", "upset", "urban", "urine", "usage", "usher",
  "using", "usual", "usurp", "utile", "utter", "vague", "valet", "valid", "valor", "value",
  "valve", "vapid", "vapor", "vault", "vaunt", "vegan", "venom", "venue", "verge", "verse",
  "verso", "verve", "vicar", "video", "vigil", "vigor", "villa", "vinyl", "viola", "viper",
  "viral", "virus", "visit", "visor", "vista", "vital", "vivid", "vixen", "vocal", "vodka",
  "vogue", "voice", "voila", "vomit", "voter", "vouch", "vowel", "vying", "wacky", "wafer",
  "wager", "wagon", "waist", "waive", "waltz", "warty", "waste", "watch", "water", "waver",
  "waxen", "weary", "weave", "wedge", "weedy", "weigh", "weird", "welch", "welsh", "wench",
  "whack", "whale", "wharf", "wheat", "wheel", "whelp", "where", "which", "whiff", "while",
  "whine", "whiny", "whirl", "whisk", "white", "whole", "whoop", "whose", "widen", "wider",
  "widow", "width", "wield", "wight", "willy", "wimpy", "wince", "winch", "windy", "wiser",
  "wispy", "witch", "witty", "woken", "woman", "women", "woody", "wooer", "wooly", "woozy",
  "wordy", "world", "worry", "worse", "worst", "worth", "would", "wound", "woven", "wrack",
  "wrath", "wreak", "wreck", "wrest", "wring", "wrist", "write", "wrong", "wrote", "wrung",
  "wryly", "yacht", "yearn", "yeast", "yield", "young", "youth", "zebra", "zesty", "zonal"
];

const WORDLE_VALID = new Set([...WORDLE_ANSWERS, ...WORDLE_EXTRA]);
const WORDLE_STORAGE_KEY = "education.wordle.solved.v1";
const WORDLE_ARCHIVE_LENGTH = 30;
const WORDLE_START_DATE = Date.UTC(2024, 0, 1);
const DAY_MS = 24 * 60 * 60 * 1000;
const WORDLE_KEYS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["enter", "z", "x", "c", "v", "b", "n", "m", "backspace"]
];
const KEY_STATE_RANK = { absent: 1, present: 2, correct: 3 };

const $ = (id) => document.getElementById(id);
const grid = $("wordleGrid");
const keyboard = $("wordleKeyboard");
const status = $("wordleStatus");
const resultPanel = $("wordleResult");
const resultText = $("wordleResultText");
const guessesLeftEl = $("wordleGuessesLeft");
const captionEl = $("wordleCaption");
const puzzleNumberEl = $("wordlePuzzleNumber");
const archivePanel = $("archivePanel");
const archiveGrid = $("archiveGrid");
const noticeEl = $("wordleNotice");
let noticeTimer = 0;

const state = {
  answerIndex: 0,
  answer: "",
  puzzleNumber: 0,
  guesses: [],
  current: "",
  keyStates: {},
  over: false,
  won: false
};

function readSolved() {
  try {
    const raw = window.localStorage.getItem(WORDLE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeSolved(solved) {
  try {
    window.localStorage.setItem(WORDLE_STORAGE_KEY, JSON.stringify([...solved]));
  } catch {
    // Storage is optional; the game still works without it.
  }
}

function todayIndex() {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.floor((today - WORDLE_START_DATE) / DAY_MS);
  const wrapped = ((days % WORDLE_ANSWERS.length) + WORDLE_ANSWERS.length) % WORDLE_ANSWERS.length;
  return wrapped;
}

function puzzleNumberFor(index) {
  return index + 1;
}

function evaluate(guess, answer) {
  const result = Array(5).fill("absent");
  const counts = {};
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] !== answer[i]) counts[answer[i]] = (counts[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === answer[i]) result[i] = "correct";
  }
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === "correct") continue;
    if (counts[guess[i]] > 0) {
      result[i] = "present";
      counts[guess[i]] -= 1;
    }
  }
  return result;
}

function loadPuzzle(index) {
  state.answerIndex = index;
  state.answer = WORDLE_ANSWERS[index];
  state.puzzleNumber = puzzleNumberFor(index);
  state.guesses = [];
  state.current = "";
  state.keyStates = {};
  state.over = false;
  state.won = false;
  puzzleNumberEl.textContent = String(state.puzzleNumber).padStart(3, "0");
  resultPanel.hidden = true;
  hideNotice();
  captionEl.textContent = "Type a word, or use the keyboard below.";
  status.textContent = `Puzzle ${state.puzzleNumber} loaded. Type your first guess.`;
  renderGrid();
  renderKeyboard();
  updateScoreboard();
  renderArchive();
}

function buildGrid() {
  grid.innerHTML = "";
  for (let row = 0; row < 6; row += 1) {
    const rowEl = document.createElement("div");
    rowEl.className = "wordle-row";
    rowEl.setAttribute("role", "row");
    for (let col = 0; col < 5; col += 1) {
      const tile = document.createElement("div");
      tile.className = "wordle-tile";
      tile.setAttribute("role", "gridcell");
      tile.addEventListener("animationend", () => tile.classList.remove("wordle-tile--pop"));
      rowEl.appendChild(tile);
    }
    grid.appendChild(rowEl);
  }
}

// Update one row in place, so tiles are never rebuilt or re-animated.
function paintRow(row) {
  const rowEl = grid.children[row];
  if (!rowEl) return;
  const guess = state.guesses[row];
  const letters = guess ? guess.word : row === state.guesses.length ? state.current : "";
  const scores = guess ? guess.scores : [];
  for (let col = 0; col < 5; col += 1) {
    const tile = rowEl.children[col];
    const letter = letters[col] || "";
    tile.textContent = letter;
    tile.className = "wordle-tile" + (tile.classList.contains("wordle-tile--pop") ? " wordle-tile--pop" : "");
    tile.removeAttribute("aria-label");
    if (letter) tile.classList.add("wordle-tile--filled");
    if (scores[col]) {
      tile.classList.add(`wordle-tile--${scores[col]}`);
      tile.setAttribute("aria-label", `${letter.toUpperCase()}, ${scores[col]}`);
    } else if (letter) {
      tile.setAttribute("aria-label", letter.toUpperCase());
    }
  }
}

function renderGrid() {
  if (grid.children.length !== 6) buildGrid();
  for (let row = 0; row < 6; row += 1) paintRow(row);
}

function buildKeyboard() {
  keyboard.innerHTML = "";
  WORDLE_KEYS.forEach((keys) => {
    const rowEl = document.createElement("div");
    rowEl.className = "wordle-key-row";
    keys.forEach((key) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wordle-key";
      button.dataset.key = key;
      if (key === "enter") {
        button.classList.add("wordle-key--wide");
        button.textContent = "Enter";
        button.setAttribute("aria-label", "Enter, submit guess");
      } else if (key === "backspace") {
        button.classList.add("wordle-key--wide");
        button.textContent = "Del";
        button.setAttribute("aria-label", "Del, delete letter");
      } else {
        button.textContent = key;
        button.setAttribute("aria-label", `Letter ${key.toUpperCase()}`);
      }
      rowEl.appendChild(button);
    });
    keyboard.appendChild(rowEl);
  });
}

// Update key colours and labels in place, so keyboard focus stays on the key.
function renderKeyboard() {
  if (!keyboard.children.length) buildKeyboard();
  keyboard.querySelectorAll(".wordle-key").forEach((button) => {
    const key = button.dataset.key;
    if (key.length !== 1) return;
    button.classList.remove("wordle-key--absent", "wordle-key--present", "wordle-key--correct");
    const keyState = state.keyStates[key];
    if (keyState) button.classList.add(`wordle-key--${keyState}`);
    button.setAttribute("aria-label", keyState ? `Letter ${key.toUpperCase()}, ${keyState}` : `Letter ${key.toUpperCase()}`);
  });
}

function updateKeyStates(scores, guess) {
  for (let i = 0; i < 5; i += 1) {
    const letter = guess[i];
    const next = scores[i];
    const current = state.keyStates[letter];
    if (!current || KEY_STATE_RANK[next] > KEY_STATE_RANK[current]) state.keyStates[letter] = next;
  }
}

function updateScoreboard() {
  const left = 6 - state.guesses.length;
  guessesLeftEl.textContent = String(left);
  if (state.over) {
    guessesLeftEl.textContent = state.won ? "✓" : "0";
    captionEl.textContent = state.won
      ? `Solved in ${state.guesses.length} ${state.guesses.length === 1 ? "guess" : "guesses"}.`
      : `The word was “${state.answer.toUpperCase()}”.`;
  } else {
    captionEl.textContent = left === 1 ? "Last guess. Make it count." : "Type a word, or use the keyboard below.";
  }
}

function announce(message) {
  // Clear first so a repeated message is read again.
  status.textContent = "";
  window.requestAnimationFrame(() => { status.textContent = message; });
}

// A visible message under the grid, for a guess that cannot be played.
// Screen readers get the same words through the status region.
function showNotice(message) {
  noticeEl.textContent = message;
  noticeEl.hidden = false;
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(hideNotice, 3000);
  const rowEl = grid.children[state.guesses.length];
  if (rowEl) {
    rowEl.classList.remove("wordle-row--shake");
    void rowEl.offsetWidth;
    rowEl.classList.add("wordle-row--shake");
  }
  announce(message);
}

function hideNotice() {
  window.clearTimeout(noticeTimer);
  noticeEl.hidden = true;
  noticeEl.textContent = "";
}

function submitGuess() {
  if (state.over) return;
  if (state.current.length < 5) {
    showNotice("Not enough letters. Each guess needs five letters.");
    return;
  }
  if (!WORDLE_VALID.has(state.current)) {
    showNotice(`“${state.current.toUpperCase()}” is not in the word list. Try another word.`);
    return;
  }
  const scores = evaluate(state.current, state.answer);
  state.guesses.push({ word: state.current, scores });
  updateKeyStates(scores, state.current);
  hideNotice();
  state.current = "";
  const solved = state.guesses[state.guesses.length - 1].word === state.answer;
  const exhausted = state.guesses.length === 6;

  if (solved || exhausted) {
    state.over = true;
    state.won = solved;
    const stored = readSolved();
    if (solved) {
      stored.add(state.puzzleNumber);
      writeSolved(stored);
    }
    resultText.textContent = solved
      ? `Nice work — ${state.answer.toUpperCase()} in ${state.guesses.length} ${state.guesses.length === 1 ? "guess" : "guesses"}.`
      : `Out of guesses. The word was ${state.answer.toUpperCase()}. Next one?`;
    resultPanel.hidden = false;
    announce(solved ? "Solved. The next game button is ready." : `The word was ${state.answer.toUpperCase()}. Try another puzzle.`);
    $("wordleResultNext").focus();
  } else {
    const left = 6 - state.guesses.length;
    const spoken = state.guesses[state.guesses.length - 1].scores
      .map((score, i) => `${state.guesses[state.guesses.length - 1].word[i].toUpperCase()} ${score}`).join(", ");
    announce(`${spoken}. ${left} ${left === 1 ? "guess" : "guesses"} left.`);
  }

  updateScoreboard();
  paintRow(state.guesses.length - 1);
  paintRow(state.guesses.length);
  renderKeyboard();
  renderArchive();
}

function addLetter(letter) {
  if (state.over || state.current.length >= 5) return;
  hideNotice();
  state.current += letter;
  const tile = grid.children[state.guesses.length].children[state.current.length - 1];
  tile.classList.add("wordle-tile--pop");
  paintRow(state.guesses.length);
}

function removeLetter() {
  if (state.over || !state.current.length) return;
  hideNotice();
  state.current = state.current.slice(0, -1);
  paintRow(state.guesses.length);
}

function handleKey(key) {
  if (key === "enter") submitGuess();
  else if (key === "backspace") removeLetter();
  else if (/^[a-z]$/.test(key)) addLetter(key);
}

function renderArchive() {
  const today = todayIndex();
  const solved = readSolved();
  archiveGrid.innerHTML = "";
  for (let offset = 0; offset < WORDLE_ARCHIVE_LENGTH; offset += 1) {
    const index = ((today - offset) % WORDLE_ANSWERS.length + WORDLE_ANSWERS.length) % WORDLE_ANSWERS.length;
    const number = puzzleNumberFor(index);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "archive-item";
    button.dataset.index = String(index);
    button.innerHTML = `${number}<small>${offset === 0 ? "today" : "puzzle"}</small>`;
    button.setAttribute("aria-label", `Puzzle ${number}${offset === 0 ? ", today's puzzle" : ""}${solved.has(number) ? ", solved" : ""}`);
    if (solved.has(number)) button.classList.add("archive-item--solved");
    if (index === state.answerIndex) button.classList.add("archive-item--current");
    if (index === state.answerIndex) button.setAttribute("aria-current", "true");
    archiveGrid.appendChild(button);
  }
}

function openArchive() {
  archivePanel.hidden = false;
  $("archiveToggle").setAttribute("aria-expanded", "true");
  $("closeArchive").focus();
}

function closeArchive() {
  archivePanel.hidden = true;
  $("archiveToggle").setAttribute("aria-expanded", "false");
  $("archiveToggle").focus();
}

function nextRandomPuzzle() {
  const total = WORDLE_ANSWERS.length;
  const today = todayIndex();
  const offset = 1 + Math.floor(Math.random() * (WORDLE_ARCHIVE_LENGTH - 1));
  let index = ((today - offset) % total + total) % total;
  if (index === state.answerIndex) index = (index + 1) % total;
  loadPuzzle(index);
}

function shareResult() {
  const gridRows = state.guesses.map((guess) => guess.scores.map((score) => {
    if (score === "correct") return "🟩";
    if (score === "present") return "🟨";
    return "⬛";
  }).join("")).join("\n");
  const attempts = state.won ? state.guesses.length : "X";
  const text = `Education Wordle ${state.puzzleNumber} ${attempts}/6\n\n${gridRows}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => announce("Result copied to clipboard."),
      () => announce("Could not copy the result. Select the grid and copy it manually.")
    );
  } else {
    announce("Clipboard is unavailable in this browser.");
  }
}

function init() {
  const index = todayIndex();
  loadPuzzle(index);
}

keyboard.addEventListener("click", (event) => {
  const button = event.target.closest(".wordle-key");
  if (!button) return;
  handleKey(button.dataset.key);
});

document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();
  const target = event.target;
  const onControl =
    target instanceof Element &&
    target.closest("a, button, input, textarea, select, [contenteditable='true']");
  // Enter activates a focused link or button (the on-screen keyboard, result
  // actions, archive items). Only page-level input submits a guess.
  if (key === "enter" && onControl) return;
  if (key === "enter" || key === "backspace" || /^[a-z]$/.test(key)) {
    event.preventDefault();
    handleKey(key);
  }
});

$("wordleNextGame").addEventListener("click", nextRandomPuzzle);
$("wordleResultNext").addEventListener("click", nextRandomPuzzle);
$("wordleShare").addEventListener("click", shareResult);
$("archiveToggle").addEventListener("click", () => {
  if (archivePanel.hidden) openArchive();
  else closeArchive();
});
$("closeArchive").addEventListener("click", closeArchive);
$("wordleToday").addEventListener("click", () => {
  loadPuzzle(todayIndex());
  updateScoreboard();
  closeArchive();
});
archiveGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".archive-item");
  if (!button) return;
  loadPuzzle(Number(button.dataset.index));
  updateScoreboard();
  closeArchive();
});

init();
