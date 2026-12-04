// Word list for Word Cascade: common English words, 3-8 letters.
// Kept deliberately everyday so a casual player can actually find words on the board.
export const WORDS = new Set((
  // 3 letters
  "cat dog sun run fun big red top map pen cup bed hat car bus box egg ant bee cow pig fox owl rat bat hen hen " +
  "ice jam key leg lip man men mud net nut oak pie pig pin pot rat rib rug sad sea sky tea tie toe van war web " +
  "yak zip zoo arm art ash bad bag ball bar bat bay bed bee beg bet bib bit bow bug bun bus cab cap car cat cod " +
  "cow cry cub cut day den dew dig dim dip dot dry ear eat eel elm end era eve eye fan far fat fee fig fin fit " +
  "fog fox fun fur gap gas gem get gig gin gum gun gut guy ham has hay hen her hey hid hip hit hog hop hot hug " +
  "hum hut ice ill ink inn jam jar jaw jet job jog joy jug jut keg ken kid kin kit lad lap law lay leg let lid " +
  "lie lip log lot low mad man map mat may men met mix mob mom mud mug nap net nod nor not now oak oat odd off " +
  "oil old one opt orb ore our out owl own pad pal pan par pat paw pay pea pen per pet pie pig pin pit pod pop " +
  "pot pro pry pub pup put rag ram rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut " +
  "sad sap sat saw say sea see set sew she shy sin sip sir sit six ski sky sly sob son soy spa spy sty sub sun " +
  "tab tag tan tap tar tea ten the tie tin tip toe ton top tot tow toy try tub tug two use van vat vet via vow " +
  "war was wax way web wed wet wig win wit wok won yak yam yap yaw yet you zip " +
  // 4 letters
  "able acid aged also area army away baby back ball band bank bare bark barn base bath beam bean bear beat " +
  "bell belt bend bent best beta bike bill bird bite blow blue boat body boil bold bolt bomb bond bone book " +
  "boom boot born boss both bout bowl bulk bull bump burn bush busy cake calf call calm came camp cane cape " +
  "card care cart case cash cast cave cell cent chap char chat chef chew chin chip chop city clad clam clan " +
  "clap claw clay clip club clue coal coat code coil coin cold colt come cone cook cool cope copy cord core " +
  "cork corn cost cozy crab crew crop crow cube cure curl cute damp dare dark dart dash date dawn dead deal " +
  "dear debt deck deed deep deer defy demo dent deny desk dial dice died diet dime dine dirt dish dive dock " +
  "does dog door dose dot dove down drag draw dream dress drew drip drop drum dual duck dude due dull dump " +
  "dust duty each earl earn earth ease east easy eat echo edge edit egg else emit end epic era even ever " +
  "evil exam exit face fact fail fair fall fame fan far fast fate fault fear feat feed feel feet fell felt " +
  "file fill film find fine fire firm first fish fist fit fix flag flame flat flea fled fleet flesh flex " +
  "flip flow fly foam fold folk fond food fool foot ford fore fork form fort four free fresh frog from " +
  "front frost fruit fuel full fun fund gain game gap gas gate gave gaze gear gem gift girl give glad " +
  "glass glee glow glue goal goat goes gold golf gone good grab gram grand grant grape graph grasp grass " +
  "gray great green greet grid grief grin grip grit grow grub guard guess guest guide guild guilt guitar " +
  "gulf gun gut guy habit hail hair half hall halo hand hang hard harm harp hart hash hate have hawk " +
  "haze head heal heap hear heart heat heel held hell help herb herd here hero hide high hike hill hint " +
  "hire hiss hit hold hole holy home hone hood hook hope horn hose host hour house huge hull human " +
  "hunt hurl hurt ice icon idea idle inch into iron item jazz jeans join joke jump june just keen keep " +
  "kick kid kill kind king kiss kite knee knew knit knot know lab lack lady lake lamp land lane lap " +
  "lash last late laugh law lawn lay lazy lead leaf leak lean leap learn lease least leather leave led " +
  "left leg lend lens less liar lid lie life lift light like limb lime line link lion lip list lit " +
  "live load loan lock log lone long look loom loop lord lose loss lost lot loud love low luck " +
  "lump lung mad mage maid mail main make male mall malt man many map march mare mark mask mass " +
  "mast mate math meal mean meat meet melt memo mend menu mere mess met metal mew mice mild mile " +
  "milk mill mind mine mint miss mist mix mode mold mole mom monk mood moon moor more morn most " +
  "moth move much mud mug mule mute myth nail name nap near neat neck need nest net new news " +
  "next nice nick night nine node none noon nor nose note noun now oak oat oath obey odd off " +
  "oil old one only onto open oral orbit orchid oven over owe owl own pace pack pact pad page " +
  "paid pain pair pale palm pan pane pant paper park part pass past path pat peak pear pen pep " +
  "per pet pick pie pig pile pin pine pink pint pipe pit pity plan plane plant plate play plea " +
  "plot plow plug plus pod poem poet pole poll pond pool poor pop pore pork port pose post pot " +
  "pound pour pow pram pray prep press pretty price pride prime print prior prism privy prize " +
  "prob prod prof prop prose proud prove prowl pry pub puff pull pulp pulse pump punch punk " +
  "pup pure push put quad quid quit quiz quote race rack rage raid rail rain rake ram ramp " +
  "ran rang rank rant rap rare rat rate raw ray reach read real realm reap rear reason rebel " +
  "recall red reed reef reel refer reform regal regard region regret regular rehearse reign " +
  "rein reject relax relay release relief rely remain remark remedy remind remote remove rent " +
  "repair repeat repel reply report represent rescue resent reserve reside resign resist " +
  "resort rest result resume retain retire return reveal revenue review revive revolt " +
  "reward rhyme rib rice rich rid ride ridge rifle right rigid ring rinse riot ripe rise " +
  "risk river road roam roar roast robe rock rode role roll roof room root rope rose " +
  "rough round route row royal rub rude rug ruin rule rumble run rural rush rust rut " +
  "sack sad safe saga sail saint salad sale salt same sand sane sang sap sat save say " +
  "scale scan scar scare scene scent school science score scout scrap scream screen screw " +
  "script sea seal search season seat second secret section sector secure see seed seek seem " +
  "seen seep self sell send sense sent serve set settle seven several shade shadow shake " +
  "shall shame shape share sharp she sheep sheet shelf shell shield shift shine ship shirt " +
  "shock shoe shoot shop shore short shot should shoulder shout show shower shut shy sick " +
  "side sigh sight sign signal silence silk silly silver similar simple since sing single " +
  "sink sir sister sit site six size skate sketch ski skill skin skirt sky slam slap " +
  "slave sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth " +
  "snake snap snow so soap soccer social sock soda soft soil solar sold sole solid solo " +
  "solve some son song soon sore sorry sort soul sound soup source south space spare " +
  "speak special speed spell spend sphere spill spin spirit split spoke sport spot spray " +
  "spread spring square stable staff stage stain stair stake stamp stand star stare start " +
  "state station stay steady steak steal steam steel steep steer stem step stick stiff " +
  "still sting stir stock stomach stone stood stop store storm story stove straight " +
  "strange strap straw stream street stress stretch strict strike string strip stroke " +
  "strong struggle student study stuff style subject submit success such sudden suffer " +
  "sugar suggest suit sum summer sun super supply support suppose sure surface surge " +
  "surprise surround survey survive suspect sweet swim swing switch symbol symptom system " +
  "table tail take tale talent talk tall tank tape target task taste tax tea teach team " +
  "tear tech tell tend term test text than thank that the their them theme then there " +
  "these they thick thin thing think third this those though thought thousand threat " +
  "three throat through throw thumb thus ticket tide tie tight time tin tiny tip tire " +
  "title to toast today toe together toilet tomato tomorrow ton tone tongue tonight too " +
  "tool tooth top topic total touch tough tour toward tower town toy trace track trade " +
  "trail train transfer trap trash travel tray tread treat tree trend trial tribe trick " +
  "trip troop trouble truck true trust truth try tube tune turn twice twin two type " +
  "typical ugly ultimate unable uncertain uncle under unfair union unit united universe " +
  "unless until up upon upper upset urban urge us use used useful user usual vacation " +
  "valley value van various vary vast vegetable vehicle venture verb very vessel veteran " +
  "via victim victory video view village visit visual vital voice volume vote voyage " +
  "wage wait wake walk wall want war warm warn wash waste watch water wave way weak " +
  "wealth wear weather web wedding week weird welcome well west wet what wheat wheel " +
  "when where which while whip whisper white who whole whose why wide wife wild will " +
  "win wind window wine wing winner winter wipe wire wisdom wise wish with within " +
  "without witness wolf woman wonder wood wool word work world worry worth would wound " +
  "wrap wrist write writer wrong yard year yell yellow yes yet yield you young your " +
  "youth zero zone zoo " +
  // 5 letters
  "about above abuse act actor acute adapt add admit adopt adult affair affect afford afraid after again " +
  "agent agree ahead alarm album alert alike alive allow alone alpha also alter always amaze amber among " +
  "angel anger angle angry animal ankle apart ape apply area argue arise armed armor army around arrive " +
  "arrow article artist aside ask asleep aspect assess asset assign assist assume assure athlete atlas " +
  "attack attain attempt attend attic audio audit author autumn avenue average avoid awake award aware " +
  "awful bacon badge badly bagel bake balance ball band bank bare bark barn base basic basis basket " +
  "batch bath battle bay beach beam bean bear beard beast beat beauty beef before began begin begun " +
  "behalf behave behind belief bell belong below belt bench bend benefit bent berry beside best bet " +
  "better beyond bias bible bid big bike bill bind bird birth bite bitter black blade blame blank " +
  "blast blaze blend bless blind block blood blow blue board boast boat body boil bold bolt bomb bond " +
  "bone bonus book boost boot born boss both bother bottle bottom bound bowl box boy brain branch " +
  "brand brave bread break breath breeze brick bridge brief bright bring broad broke bronze brook " +
  "broom brother brow brown brush bubble buck bucket budget buffer bug build bulb bulk bull bump " +
  "bunch burden burn burst bury bus bush business busy but butter button buy buyer by cable cage " +
  "cake call calm came camera camp canal cancel cancer candle candy cane canvas cap capital captain " +
  "capture car carbon card care career careful carpet carry cart case cash cast castle casual cat " +
  "catch cattle cause cease ceiling cell cent center century chain chair chalk chance change chaos " +
  "chapter charge charity chart chase cheap check cheek cheese chef chest chief child chill chip " +
  "choice choose chop chord chose chosen church circle cite citizen city civil claim class clean " +
  "clear clerk clever click client cliff climb clinic clock close cloth cloud club clue coach coal " +
  "coast coat code coffee coin cold collapse collar collect college color column combat combine come " +
  "comfort comic command comment common company compare compete complain complete complex compose " +
  "compute concept concert conclude condition conduct confess confidence confirm conflict congress " +
  "connect consider consist constant consult contact contain content contest context contract control " +
  "convert cook cool cope copy cord core corn correct cost cotton couch could count county couple " +
  "courage course court cousin cover crack craft crash crazy cream create credit creek crew crime " +
  "crisis critic crop cross crowd crown crucial cruel cruise crush cry cubic culture cup cure " +
  "curious current curtain curve custom cycle daily damage dance danger dare dark data date dawn " +
  "day dead deal dear death debate debt decade decide decision declare decline decorate decrease " +
  "deep deer defeat defend define degree delay deliver demand demo deny depart depend deposit " +
  "deputy derive describe desert design desire desk despite detail detect determine develop device " +
  "devil devote dialog diamond diary dice did die diet differ difficult dig digital dimension dine " +
  "dinner direct dirty disc discover discuss disease dish dismiss display distance distinct ditch " +
  "dive divide do doc doctor dog doll domain donate door dose dot double doubt dove down dozen " +
  "draft drag drain drama draw dream dress drift drink drive drop drum dry duck due dull dump " +
  "dust duty each eager eagle ear early earn earth ease east easy eat echo edge edit educate " +
  "effect effort egg eight either elbow elder elect elegant element elephant elite else email " +
  "embark emerge emit emotion empire employ empty enable end enemy energy engage engine enjoy " +
  "enough ensure enter entire entry envelope equal equip era erase error escape essay essential " +
  "estate estimate ethic even evening event every evidence evil exact exam examine example exceed " +
  "except exchange excite excuse exercise exist exit expand expect expense expert explain explode " +
  "export expose express extend extra eye face fact factor fail fair faith fall false fame family " +
  "famous fan fancy far farm fashion fast fate father fault favor fear feather feature fee feed " +
  "feel feet fell fellow fence ferry fetch fever few fiber fiction field fierce fight figure file " +
  "fill film final finance find fine finger finish fire firm first fish fit fix flag flame flash " +
  "flat flavor flea flee fleet flesh flex flight flip float flood floor flour flow fly foam " +
  "focus fog fold folk follow fond food fool foot for force forest forget fork form formal " +
  "former forth fortune forward found frame free freeze fresh friend frog from front frost " +
  "fruit fuel full fun fund funny fur future gain game gap garden gas gate gather gave " +
  "gaze gear gem gender gene general gentle gift girl give glad glance glass glee glide " +
  "globe gloom glory glove glow glue goal goat goes gold golf gone good grab grade grain " +
  "grand grant grape graph grasp grass gray great green greet grid grief grin grip grit " +
  "grocery ground group grow grub guard guess guest guide guild guilt guitar gulf gun gut " +
  "guy habit hail hair half hall halo hand hang happy hard harm harp hart hash hate have " +
  "hawk haze head heal heap hear heart heat heel held hell help herb herd here hero hide " +
  "high hike hill hint hire hiss hit hold hole holy home hone hood hook hope horn hose " +
  "host hour house huge hull human hunt hurl hurt ice icon idea idle inch into iron item " +
  "jazz jeans join joke jump june just keen keep kick kid kill kind king kiss kite knee " +
  "knew knit knot know lab lack lady lake lamp land lane lap lash last late laugh law " +
  "lawn lay lazy lead leaf leak lean leap learn lease least leave led left leg lend lens " +
  "less liar lid lie life lift light like limb lime line link lion lip list lit live " +
  "load loan lock log lone long look loom loop lord lose loss lost lot loud love low " +
  "luck lump lung mad mage maid mail main make male mall malt man many map march mare " +
  "mark mask mass mast mate math meal mean meat meet melt memo mend menu mere mess met " +
  "metal mew mice mild mile milk mill mind mine mint miss mist mix mode mold mole mom " +
  "monk mood moon moor more morn most moth move much mud mug mule mute myth nail name " +
  "nap near neat neck need nest net new news next nice nick night nine node none noon " +
  "nor nose note noun now oak oat oath obey odd off oil old one only onto open oral " +
  "orbit oven over owe owl own pace pack pact pad page paid pain pair pale palm pan " +
  "pane pant paper park part pass past path pat peak pear pen pep per pet pick pie " +
  "pig pile pin pine pink pint pipe pit pity plan plane plant plate play plea plot " +
  "plow plug plus pod poem poet pole poll pond pool poor pop pore pork port pose post " +
  "pot pound pour pow pram pray prep press price pride prime print prior prism privy " +
  "prize prob prod prof prop prose proud prove prowl pry pub puff pull pulp pulse pump " +
  "punch punk pup pure push put quad quid quit quiz quote race rack rage raid rail " +
  "rain rake ram ramp ran rang rank rant rap rare rat rate raw ray reach read real " +
  "realm reap rear reason rebel recall red reed reef reel refer reform regal regard " +
  "region regret regular rehearse reign rein reject relax relay release relief rely " +
  "remain remark remedy remind remote remove rent repair repeat repel reply report " +
  "rescue resent reserve reside resign resist resort rest result resume retain " +
  "retire return reveal revenue review revive revolt reward rhyme rib rice rich " +
  "rid ride ridge rifle right rigid ring rinse riot ripe rise risk river road " +
  "roam roar roast robe rock rode role roll roof room root rope rose rough round " +
  "route row royal rub rude rug ruin rule rumble run rural rush rust rut sack sad " +
  "safe saga sail saint salad sale salt same sand sane sang sap sat save say scale " +
  "scan scar scare scene scent school science score scout scrap scream screen screw " +
  "script sea seal search season seat second secret section sector secure see seed " +
  "seek seem seen seep self sell send sense sent serve set settle seven several " +
  "shade shadow shake shall shame shape share sharp she sheep sheet shelf shell " +
  "shield shift shine ship shirt shock shoe shoot shop shore short shot should " +
  "shoulder shout show shower shut shy sick side sigh sight sign signal silence " +
  "silk silly silver similar simple since sing single sink sir sister sit site six " +
  "size skate sketch ski skill skin skirt sky slam slap slave sleep slice slide " +
  "slight slim slip slope slow small smart smell smile smoke smooth snake snap " +
  "snow so soap soccer social sock soda soft soil solar sold sole solid solo solve " +
  "some son song soon sore sorry sort soul sound soup source south space spare " +
  "speak special speed spell spend sphere spill spin spirit split spoke sport " +
  "spot spray spread spring square stable staff stage stain stair stake stamp " +
  "stand star stare start state station stay steady steak steal steam steel " +
  "steep steer stem step stick stiff still sting stir stock stomach stone stood " +
  "stop store storm story stove straight strange strap straw stream street " +
  "stress stretch strict strike string strip stroke strong struggle student " +
  "study stuff style subject submit success such sudden suffer sugar suggest " +
  "suit sum summer sun super supply support suppose sure surface surge surprise " +
  "surround survey survive suspect sweet swim swing switch symbol symptom system " +
  "table tail take tale talent talk tall tank tape target task taste tax tea " +
  "teach team tear tech tell tend term test text than thank that the their them " +
  "theme then there these they thick thin thing think third this those though " +
  "thought thousand threat three throat through throw thumb thus ticket tide " +
  "tie tight time tin tiny tip tire title to toast today toe together toilet " +
  "tomato tomorrow ton tone tongue tonight too tool tooth top topic total touch " +
  "tough tour toward tower town toy trace track trade trail train transfer " +
  "trap trash travel tray tread treat tree trend trial tribe trick trip troop " +
  "trouble truck true trust truth try tube tune turn twice twin two type " +
  "typical ugly ultimate unable uncertain uncle under unfair union unit united " +
  "universe unless until up upon upper upset urban urge us use used useful user " +
  "usual vacation valley value van various vary vast vegetable vehicle venture " +
  "verb very vessel veteran via victim victory video view village visit visual " +
  "vital voice volume vote voyage wage wait wake walk wall want war warm warn " +
  "wash waste watch water wave way weak wealth wear weather web wedding week " +
  "weird welcome well west wet what wheat wheel when where which while whip " +
  "whisper white who whole whose why wide wife wild will win wind window wine " +
  "wing winner winter wipe wire wisdom wise wish with within without witness " +
  "wolf woman wonder wood wool word work world worry worth would wound wrap " +
  "wrist write writer wrong yard year yell yellow yes yet yield you young " +
  "your youth zero zone zoo " +
  // 6-8 letters (bonus long words)
  "planet garden window summer winter spring autumn castle bridge flower forest river mountain ocean island " +
  "turtle rabbit monkey elephant giraffe penguin dolphin rainbow thunder lightning whisper capture treasure " +
  "journey victory history mystery science picture music family friend happy lucky clever gentle silent " +
  "golden silver copper marble crystal diamond emerald sapphire lantern candle pillow blanket curtain " +
  "kitchen bedroom bathroom garden pocket rocket rocket ship sailor pirate dragon wizard witch magic " +
  "puzzle riddle answer question problem solution mistake morning evening midnight breakfast lunch dinner " +
  "holiday birthday weekend holiday travel journey voyage adventure explorer discover invent create build " +
  "wonder bright shining glowing sparkling dancing singing laughing playing jumping running climbing " +
  "swimming fishing hunting cooking baking reading writing drawing painting singing " +
  "beautiful wonderful fantastic amazing incredible excellent perfect pleasant delightful cheerful joyful " +
  "peaceful graceful powerful careful thoughtful helpful friendly kindly bravely quickly slowly softly " +
  "gently surely truly really nearly almost always often never sometimes usually finally suddenly " +
  "together yesterday tomorrow tonight morning afternoon evening midnight " +
  "chocolate strawberry blueberry raspberry pineapple watermelon banana orange apple grape lemon peach " +
  "tomato potato carrot onion garlic pepper ginger honey sugar butter cheese bread pizza pasta salad " +
  "sandwich hamburger breakfast lunch dinner supper dessert cookie cake candy popcorn pretzel muffin " +
  "computer keyboard monitor printer scanner speaker headphone telephone television radio camera photo " +
  "picture video movie music song dance theatre cinema concert festival parade circus carnival holiday " +
  "library school teacher student lesson homework pencil paper notebook backpack classroom playground " +
  "hospital doctor nurse patient medicine healthy illness fever cough sneeze bandage plaster vitamin " +
  "elephant giraffe kangaroo crocodile alligator butterfly ladybug firefly dragonfly mosquito honeybee " +
  "butterfly caterpillar grasshopper ladybug firefly dragonfly " +
  "mountain valley forest desert island ocean river lake stream waterfall glacier volcano earthquake " +
  "tornado hurricane blizzard thunderstorm lightning rainbow sunshine moonlight starlight daylight " +
  "midnight twilight sunrise sunset morning evening afternoon " +
  "kingdom castle palace tower dungeon prison treasure pirate sailor captain soldier warrior knight " +
  "princess prince queen king royal crown jewel diamond ruby pearl gold silver bronze copper iron " +
  "steel metal wooden stone marble crystal glass plastic rubber leather cotton wool silk linen " +
  "adventure mystery fantasy science history geography language culture tradition festival celebration " +
  "birthday holiday vacation journey travel explore discover invent create design build construct " +
  "engine machine robot computer program software hardware internet website online digital virtual " +
  "awesome brilliant clever creative curious eager famous generous gentle honest humble joyful kind " +
  "lively modest noble patient polite quiet rapid serious simple tender unique vivid warm wise young " +
  "zebra puzzle jigsaw maze labyrinth dungeon dragon wizard witch ghost vampire zombie monster " +
  "hero villain pirate cowboy sheriff ranger hunter farmer baker chef artist writer singer dancer " +
  "player gamer winner loser champion contest battle fight match race game sport ball team goal " +
  "score point win lose draw tie match round level stage bonus prize reward trophy medal ribbon " +
  "cascade ladder letter word vocab spelling grammar reading writing speaking listening thinking " +
  "learning teaching studying practicing remembering forgetting understanding knowing believing hoping " +
  "dreaming wishing wanting needing looking seeing hearing feeling touching tasting smelling walking " +
  "running jumping climbing swimming flying driving riding sailing rowing fishing hunting cooking " +
  "baking eating drinking sleeping waking working playing laughing crying smiling frowning shouting " +
  "whispering talking listening asking answering telling showing giving taking bringing carrying " +
  "opening closing starting finishing beginning ending continuing stopping waiting watching searching " +
  "finding losing winning earning spending saving paying buying selling trading sharing caring helping " +
  "loving hating missing hoping wishing dreaming praying thanking greeting meeting greeting farewell " +
  "hello goodbye welcome please sorry thank excuse pardon hello hi bye yes no maybe perhaps " +
  "already almost always often never sometimes usually rarely frequently occasionally generally " +
  "finally suddenly quickly slowly easily hardly barely nearly almost quite rather fairly pretty " +
  "very really truly actually basically exactly precisely clearly simply merely only just even " +
  "still yet already anymore anyway anyhow anywhere everywhere nowhere somewhere somehow somewhat " +
  "someone something somebody anybody anything anyone everyone everybody everything nothing nobody " +
  "no one " +
  // longer words for the brave
  "adventure beautiful butterfly caterpillar championship congratulations extraordinary fantastic " +
  "grandmother grandfather watermelon strawberry blackberry blueberry pineapple chocolate " +
  "playground basketball football volleyball baseball softball skateboard snowboard surfboard " +
  "motorcycle helicopter airplane spaceship submarine battleship lighthouse waterfall rainbow " +
  "thunderstorm earthquake volcano mountain climber explorer inventor scientist artist musician " +
  "photographer astronaut astronomer engineer architect designer developer programmer " +
  "kindergarten elementary secondary university college academy institute library museum " +
  "restaurant supermarket department hardware software keyboard monitor speaker printer " +
  "television refrigerator microwave dishwasher washing machine vacuum cleaner toothbrush " +
  "toothpaste shampoo conditioner deodorant sunscreen sunglasses umbrella raincoat overcoat " +
  "sweater jacket trousers sneakers sandals slippers pajamas blanket pillow mattress bedroom " +
  "bathroom kitchen living dining hallway staircase elevator escalator balcony terrace garden " +
  "backyard driveway sidewalk crosswalk traffic light streetlight lamppost mailbox newspaper " +
  "magazine postcard envelope stamp letter package parcel delivery address telephone number " +
  "birthday anniversary celebration graduation wedding honeymoon vacation holiday weekend " +
  "breakfast lunchtime dinnertime midnight afternoon morning evening tonight tomorrow " +
  "yesterday today weekday weekend monday tuesday wednesday thursday friday saturday sunday " +
  "january february march april may june july august september october november december " +
  "springtime summertime autumn wintertime season weather climate temperature humidity " +
  "forecast sunshine rainfall snowfall windstorm duststorm sandstorm rainstorm snowstorm " +
  "friendship relationship partnership fellowship membership leadership citizenship " +
  "happiness sadness kindness fairness darkness lightness brightness weakness strength " +
  "freedom wisdom kingdom random seldom often seldom " +
  "xylophone saxophone trumpet trombone violin viola cello guitar piano keyboard drum " +
  "cymbal harmonica accordion clarinet flute oboe bassoon bagpipe banjo mandolin ukulele " +
  "symphony orchestra concert band choir singer songwriter composer musician " +
  "painting drawing sculpture pottery ceramics photography landscape portrait " +
  "still life abstract modern classic ancient medieval renaissance baroque romantic " +
  "impressionist expressionist surrealist cubist pop art " +
  "basketball volleyball football soccer hockey tennis badminton squash cricket " +
  "baseball softball rugby golf bowling boxing wrestling judo karate taekwondo " +
  "gymnastics athletics marathon triathlon decathlon sprint hurdle relay javelin " +
  "discus hammer shot put long jump high jump pole vault swimming diving surfing " +
  "sailing rowing canoeing kayaking rafting climbing hiking camping fishing hunting " +
  "skiing skating sledding snowboarding bobsledding curling ice hockey figure skating"
).split(/\s+/).filter((w) => w.length >= 3 && w.length <= 8)
  .map((w) => w.toLowerCase().replace(/[^a-z]/g, ''))
  .filter((w) => w.length >= 3)
);

// Scrabble-style letter values.
export const LETTER_VALUES = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1, m: 3,
  n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10,
};

// Frequency-weighted bag for random filler letters (English-ish).
export const LETTER_BAG =
  'eeeeeeeeeeeeaaaaaaaaaiiiiiiiiioooooooonnnnnnrrrrrrttttttllllssssuuuuddddgggbbccmmppffhhvvwwyykjxqz';

export function isWord(word) {
  return WORDS.has(word.toLowerCase());
}

export function wordScore(word) {
  let s = 0;
  for (const ch of word.toLowerCase()) s += LETTER_VALUES[ch] || 1;
  return s;
}
