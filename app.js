// ═══════════════════════════════════════════════════════════════════════════
//  app.js · Mes amis, les animeux · GitHub Pages / 離線 Demo 版本
//  不使用 Firebase：資料、登入狀態、收藏、留言、按讚都存在 localStorage。
// ═══════════════════════════════════════════════════════════════════════════

const STORE_KEY = 'animal_demo_v6';

const DEMO_USERS = [
  { id: 'u-admin', username: '網站管理員', email: 'admin@demo.com', password: '123456', role: 'admin', bio: 'Demo 管理者：可以刪除所有文章、查看管理後台、示範不同權限。' },
  { id: 'u-yu', username: 'sandy', email: 'user@demo.com', password: '123456', role: 'user', bio: '喜歡觀察鳥、山裡的聲音，以及動物和人類生活重疊的地方。' },
  { id: 'u-lin', username: 'emily', email: 'forest@demo.com', password: '123456', role: 'user', bio: '把在野外遇到的動物故事記錄下來。' },
  { id: 'u-chen', username: 'Chen', email: 'chen@demo.com', password: '123456', role: 'user', bio: '台北人，最近開始爬山，沒想到山裡的生物比城市裡更讓我著迷。' },
  { id: 'u-kai',   username: 'Kai',   email: 'kai@demo.com',   password: '123456', role: 'user', bio: '喜歡拍鳥，週末幾乎都在野外，用鏡頭記錄那些不容易被看見的瞬間。' },
  { id: 'u-sara',  username: 'Sara',  email: 'sara@demo.com',  password: '123456', role: 'user', bio: '來自伊斯坦堡，在這座城市裡貓咪比人更懂得如何生活。' },
  { id: 'u-batu',  username: 'Batu',  email: 'batu@demo.com',  password: '123456', role: 'user', bio: '蒙古人，在草原長大，把對馬的記憶帶進這個平台。' },
  { id: 'u-yuki',  username: 'Yuki',  email: 'yuki@demo.com',  password: '123456', role: 'user', bio: '日本奈良出身，從小和鹿一起長大，現在在台灣讀研究所。' },
  { id: 'u-alice', username: 'Alice', email: 'alice@demo.com', password: '123456', role: 'user', bio: '澳洲坎培拉人，習慣了後院的袋鼠，卻還是每次都會停下來看。' }
];

const DEMO_POSTS = [
  // 動物的世界：原頁面可見主題 + 新增 Demo 文章
  {
    id: 'animal-monkey', category: 'animal', title: 'Punchi, How Are You：日本獼猴的群居生活與社會關係', animalName: '日本獼猴',
    content: '日本獼猴（Macaca fuscata），俗稱雪猴，是世界上分布最北的非人靈長類動物之一。牠們生活在本州、四國與九州的山區森林，部分族群甚至棲息在積雪深厚的地帶，因此得名。\n\n在群體結構上，日本獼猴採取母系社會。每個群體通常由二十到一百多隻個體組成，核心是有親緣關係的雌性個體，雄性則大多在青春期後離開出生群體，加入其他群體或單獨遊蕩。雌性的社會地位通常承襲自母親，這讓母女之間的關係成為整個群體階層的骨幹。\n\n理毛（grooming）是獼猴社會中最重要的社交行為之一。從外觀看只是在清除寄生蟲和異物，但研究者發現，個體花在理毛上的時間遠遠超出維持清潔所需。多餘的理毛時間幾乎完全是社交性的——用來確認關係、修復緊張、維繫同盟。高地位個體通常比低地位個體獲得更多來自他人的理毛，這種不對等的服務，正是階層存在的日常體現。\n\n幼猴的出生是群體互動最頻繁的時刻。母猴固然是主要照顧者，但其他雌性也會頻繁靠近、觸碰甚至短暫抱抱幼猴，靈長類研究者稱這種行為為「借嬰」。高地位母猴的幼猴往往受到更多群體成員的注意與接觸，社會地位的影響從出生就開始展現。\n\n食物分配是另一個顯示階層的場景。在資源有限的環境下，高地位個體幾乎不需要與他人競爭就能優先取食，低地位個體則必須等待、或在邊緣搶得機會。即便如此，群體內部仍存在大量的食物分享行為，尤其在親屬之間。\n\n觀察日本獼猴，像是在看一個高度社會化的物種如何用關係管理生存壓力。那些理毛的手勢、等待的距離、靠近與退讓的時機，都是牠們在複雜群體環境中不斷解讀與回應的語言。這種語言的複雜程度，其實並不輸給我們。',
    imageUrl: 'Image/punchi.jpg', authorId: 'u-admin', authorName: '網站管理員', date: '2026-05-18', bookmarkedBy: ['u-yu'], likedBy: ['u-yu'], comments: [
      { id: 'c1', authorId: 'u-yu', authorName: 'sandy', text: '很難想像光是理毛就能承載這麼多社交意義，下次看猴子的時候會完全不同的眼光了。', date: '2026-05-19' }
    ]
  },
  {
    id: 'animal-habitat', category: 'animal', title: '棲地與環境如何影響動物的生活節奏', animalName: '棲地觀察',
    content: '動物的日常行為並非隨機，它受到棲地條件精密地調節。食物的分布、天敵的活動時間、氣溫的起伏，共同構成一套環境時鐘，讓每一種動物發展出最適合自己的生存節奏。\n\n在未受干擾的自然環境中，許多動物的活動模式高度可預測。以台灣山區的山羌為例，牠們通常在清晨與黃昏最為活躍，白天藏身密林休憩，夜間則相對謹慎。這種「晨昏型」的時間安排，讓牠們能在天敵活躍度最低的時段覓食，將風險控制在最小範圍。\n\n然而，當道路、建築與人類活動進入棲地之後，這套節奏就開始瓦解。光害讓昆蟲的夜間飛行行為改變，進而影響以昆蟲為食的蝙蝠和夜行性鳥類。噪音讓鳥類在繁殖季必須更早開始、更大聲地鳴叫，才能在環境背景音中完成求偶溝通。道路分割了棲地，讓動物在移動、覓食與繁殖時面臨額外的阻礙與風險。\n\n更難被察覺的是氣候對時序的影響。暖冬讓某些植物提早開花，如果依賴這些植物的授粉昆蟲活躍時間沒有同步調整，就會出現「物候錯位」——植物與依賴它的動物的生命週期不再對齊，整條食物鏈的時序因此失衡。遷徙鳥類尤其脆弱：牠們在幾千公里外按照日照長短決定出發時機，抵達繁殖地時，食物高峰期可能已經過了。\n\n棲地的品質不只是面積的問題，更是時間結構的問題。一片森林夠不夠用，取決於它能否讓住在裡面的動物在對的時間做對的事。我們改變環境，往往改變的不只是空間——而是整個生態系的節奏。當節奏亂了，動物失去的不只是棲所，而是賴以生存的時間感。',
    imageUrl: 'Image/turtle.jpg', authorId: 'u-admin', authorName: '網站管理員', date: '2026-05-16', bookmarkedBy: [], likedBy: ['u-lin'], comments: []
  },
  {
    id: 'animal-social', category: 'animal', title: '群居與獨居：不同動物的社會模式', animalName: '鳥類與哺乳類',
    content: '動物世界裡，群居和獨居都是演化出來的生存策略，沒有哪種更先進，只有哪種更適合當下的環境壓力。理解這兩種模式背後的邏輯，是認識動物行為的重要起點。\n\n選擇群居的物種，通常面臨兩種共同壓力：天敵與食物。一群動物的眼睛、耳朵與鼻子加在一起，比任何個體都更能及早偵測危險——這在視野開闊的草原上尤其重要。牛羚、斑馬在非洲草原大規模聚集，部分原因是「稀釋效應」：個體被捕食的機率會隨群體規模增加而降低。掠食者如狼、非洲野犬，則利用群體協作來對付體型遠大於自己的獵物，提高每次狩獵的回報率。\n\n獨居動物通常選擇了另一條路：降低資源競爭。老虎、雲豹、多數熊類都是獨居的，牠們的棲地往往是資源密度不足以支撐多個個體共同生活的環境。對這些動物而言，建立並捍衛領域，是確保穩定食物來源的核心策略。氣味標記、尿液標記與爪痕，是牠們建立無聲邊界的語言。\n\n不過「獨居」並不等於完全不與同類互動。獨居動物在繁殖季節必定會相遇，親代照顧期間涉及複雜的個體關係。研究者也陸續發現，許多被歸類為獨居的物種，其實存在比想像中更多的非繁殖期社交行為。台灣的石虎是一個好例子：牠們在追蹤研究中顯示，不同個體的活動範圍存在驚人的重疊，彼此之間似乎維持著某種透過氣味痕跡建立的間接溝通網絡。\n\n鳥類的社會模式則更為多樣。同一個科別裡，可能同時存在嚴格的獨居繁殖者與龐大的集體營巢物種，差異往往來自食物分布的可預測性——食物分散且難以預測時，獨自行動更有效率；食物集中且可共用時，群聚才有意義。\n\n群居或獨居，是動物應對生存挑戰所給出的答案。而演化告訴我們，這個答案從來不是固定的。',
    imageUrl: 'Image/cute_birds.jpg', authorId: 'u-lin', authorName: 'emily', date: '2026-05-14', bookmarkedBy: [], likedBy: ['u-admin'], comments: []
  },
  {
    id: 'animal-sparrow', category: 'animal', title: '為甚麼台灣街道上麻雀越來越少', animalName: '麻雀',
    content: '麻雀曾是台灣城鄉最常見的鳥類之一。在許多人的童年記憶裡，早晨的街道、學校操場旁的矮樹叢、住宅旁的屋簷下，幾乎隨時都能聽到牠們吱吱喳喳的聲音。但近年來，越來越多人開始注意到一個靜悄悄的變化：麻雀不見了。\n\n這個現象並非台灣獨有。日本、英國、荷蘭等地的都市麻雀族群，在過去三四十年間都出現了明顯衰退，部分地區的數量甚至下降超過六成。研究者提出了幾個相互交織的原因。\n\n首先是築巢空間的消失。麻雀偏好在建築縫隙中築巢——屋簷下、磚縫間、鬆動的牆面角落。現代建築工法越來越精密，玻璃帷幕、平滑外牆、密封屋簷讓麻雀幾乎找不到落腳之處。一棟老公寓改建完成之後，一整個社區的麻雀可能在一個繁殖季內失去所有巢址。\n\n其次是食物結構的改變。麻雀在繁殖期需要大量昆蟲餵養雛鳥，但城市鋪面化的推進、農藥的廣泛使用、綠地的縮減，讓都市昆蟲的多樣性大幅降低。以前路邊土壤裡隨手可得的蟲，現在被瀝青與混凝土覆蓋了。\n\n第三是種間競爭的壓力。白頭翁對都市環境的適應力強於麻雀，在許多都市綠地逐漸佔據了原本屬於麻雀的生態位。適應力較弱的麻雀，在資源有限的環境中逐漸落於下風。\n\n麻雀的消失是靜默的。沒有一個明確的時間點，只有某天早上你突然意識到，那個熟悉的聲音好像已經很久沒聽到了。牠們曾經和人類的生活緊緊相依，如今的疏遠，是城市對生態擠壓的一面安靜的鏡子。',
    imageUrl: 'Image/demo_sparrow.jpg', authorId: 'u-yu', authorName: 'sandy', date: '2026-05-24', bookmarkedBy: ['u-admin'], likedBy: ['u-admin', 'u-lin'], comments: [
      { id: 'c2', authorId: 'u-admin', authorName: '網站管理員', text: '麻雀消失這件事真的很容易被忽略，因為是漸漸變少而不是突然不見，這篇讓我想去留意一下住家附近還有沒有麻雀。', date: '2026-05-24' }
    ]
  },
  {
    id: 'animal-human-view', category: 'animal', title: '用動物的視角看世界，人類對於牠們是什麼樣的存在？', animalName: '動物感官',
    content: '我們習慣從自己的角度感知世界，卻很少停下來想：對街上的貓、公園裡的鴿子、山林間的野豬而言，人類究竟是什麼？\n\n每一種動物感知世界的方式都不同。狗的嗅覺比人類靈敏上萬倍，牠們或許比任何人都更清楚一個陌生人最近去過哪裡、情緒狀態如何、身上帶著什麼氣味。鳥類的視覺可以感知紫外線，牠們眼中的羽毛顏色遠比人眼所見的豐富複雜，許多看起來相似的個體，對同類來說其實截然不同。蝙蝠依靠聲波在黑暗中導航，人類的城市對牠們而言是一片充滿迴響與干擾的複雜聲景。\n\n在這些迥異的感知世界裡，人類留下了龐大的訊號。我們的聲音、氣味、行走方式、光源，對野生動物來說是需要持續解讀的背景刺激。對許多物種而言，「人類」這個刺激所代表的，首先是危險——牠們與人類相遇的歷史中，充滿了被驅趕、被獵捕、被侵入領域的記憶，而這種記憶有時會透過行為傳遞給後代。\n\n但也有動物學會了利用人類。城市裡的烏鴉把堅果放在斑馬線上，等車輛輾過後再去撿食——這是透過觀察人類行為發展出的工具使用策略。野豬在農村邊緣來回試探，摸清了哪個時段人類活動最少。某些獼猴群體甚至發展出搶奪遊客食物的「分工模式」，有個體負責搶，有個體負責將食物帶離現場。\n\n人類對牠們來說，不只是威脅，也是資源，是這個棲地的一部分——一個行為可以被預測、可以被利用、也需要被小心避開的大型動物。\n\n或許，動物比我們想像中更了解我們。只是牠們的觀察，我們從來沒有機會讀到。',
    imageUrl: 'Image/demo_animal_view.jpg', authorId: 'u-admin', authorName: '網站管理員', date: '2026-05-23', bookmarkedBy: [], likedBy: ['u-yu'], comments: []
  },
  {
    id: 'animal-bear-japan', category: 'animal', title: '日本，熊出沒！為何越來越頻繁', animalName: '熊',
    content: '近年來，日本媒體持續報導熊闖入住宅區、便利商店甚至市中心的事件，引發廣泛討論。數據顯示，日本黑熊靠近人類聚落的頻率確實在上升，而這背後是多重因素交疊的結果，沒有哪一個單一原因可以解釋全貌。\n\n森林食物的豐歉是最直接的觸發因素。熊在秋季需要大量進食以積累越冬脂肪，主要食物來源包括橡實、山毛櫸果實等堅果類植物。當氣候異常導致這些植物大面積歉收時，熊的活動範圍會顯著擴大，牠們會更願意冒險靠近人類聚落，尋找農作物、垃圾桶裡的廚餘，或是果園裡未採收的水果作為替代食物。\n\n農村人口外移與高齡化，是另一個被研究者越來越重視的結構性因素。隨著農業人口持續減少，大量農地被荒廢，灌木叢與次生林快速蔓延，原本作為人熊緩衝帶的農村邊界逐漸消失。熊進入人類活動範圍的「代價」在無形中降低了，接觸的機率因此上升。\n\n與此同時，日本部分地區的熊族群數量在過去數十年間有所恢復，這與狩獵活動的減少和保育意識的提升有關。更多的熊，加上更易接近的人類邊界，碰撞的頻率自然增加。\n\n值得注意的是，並非所有靠近人類的熊都具有攻擊性。許多事件中，熊其實是在尋找食物，而非主動尋釁。但熊一旦習慣在人類環境中取食，就很難再自行改變——這種「問題熊」的處置，往往以安樂死告終，對熊和人來說都是悲劇。\n\n日本一些地方政府正嘗試「共存」方案：電圍欄保護農作物、防熊垃圾桶、早期預警系統，以及在聚落邊緣恢復農業活動以重建緩衝帶。熊出沒，是大自然對人類邊界擴張的一種回應。如何在不傷害彼此的情況下重新找到那條線，是這個時代無法迴避的生態課題。',
    imageUrl: 'Image/demo_japan_bear.jpg', authorId: 'u-lin', authorName: 'emily', date: '2026-05-22', bookmarkedBy: ['u-yu'], likedBy: [], comments: []
  },

  {
    id: 'animal-migbird', category: 'animal', title: '候鳥每年遷徙幾千公里，牠們怎麼找到路', animalName: '候鳥',
    content: '候鳥遷徙是自然界最令人驚嘆的現象之一。每年秋季，數以億計的鳥類從繁殖地出發，橫越山脈、大洋與沙漠，抵達幾千公里外的越冬地；春天再沿著大略相同的路徑返回。這段旅程的精準程度，讓人不禁想問：牠們是怎麼找到路的？\n\n答案不是只有一個。鳥類演化出多種互相補充的導航機制，讓牠們在不同天氣與環境條件下都能保持方向感。\n\n最廣為人知的是地磁感知。鳥類眼睛裡有一種含磁鐵蛋白質的特殊細胞，可以偵測地球磁場的強度與傾角，幫助牠們判斷自己所在的緯度位置，就像一個內建的羅盤。這個能力在夜間遷徙的鳥類中尤其關鍵，因為黑暗中無法依賴視覺地標。\n\n白天飛行的鳥類則利用太陽位置作為導航基準。牠們的大腦內建了生理時鐘，能根據時間補償太陽在天空中的移動，讓「跟著太陽飛」這件事變得精準可行。\n\n夜間遷徙的鳥類（約佔遷徙鳥種的六成以上）則利用星空——尤其是北極星附近天區的旋轉模式，來判斷正北方向。研究顯示，雛鳥在羽翼未豐時就已開始觀察夜空，在出生的第一個夏天「記住」這套星圖，作為日後遷徙的基準。\n\n除了這些機制，鳥類也會利用地形記憶——山脈、海岸線、河流，甚至城市的光污染模式，都可能是牠們更新位置資訊的視覺錨點。年長個體甚至能記住備用路線，在主要路線受阻時自動切換。\n\n台灣位於東亞澳遷徙線的重要節點，每年秋季有大量過境鳥在此停留補充體力，其中不乏來自西伯利亞或阿拉斯加的長途旅行者。觀察這些鳥，其實是在窺見一段跨越大陸旅程的中繼點。',
    imageUrl: 'Image/cute_birds.jpg', authorId: 'u-kai', authorName: 'Kai', date: '2026-05-20', bookmarkedBy: ['u-admin', 'u-chen'], likedBy: ['u-yu', 'u-admin', 'u-chen'], comments: [
      { id: 'c-mg1', authorId: 'u-chen', authorName: 'Chen', text: '原來鳥類有這麼多套導航系統同時在運作，難怪幾千公里都能找到路。', date: '2026-05-21' }
    ]
  },
  {
    id: 'animal-stonecat', category: 'animal', title: '台灣石虎：森林邊緣的最後守護者', animalName: '石虎',
    content: '石虎（Prionailurus bengalensis chinensis）是台灣唯一的野生貓科動物，體型約是家貓的兩倍，身上佈滿深褐色斑點，耳背有明顯的白色斑塊。牠曾廣泛分布於全島低海拔山區，如今族群僅剩數百隻，主要集中在苗栗、台中與南投的淺山地帶。\n\n石虎的生存困境，是台灣淺山環境問題的縮影。\n\n棲地破碎化是最根本的威脅。石虎偏好森林與農田交界的淺山環境，但這恰好也是人類開發壓力最大的區域——道路、工廠、農舍與住宅不斷蠶食這片土地，把原本連續的棲地切割成孤立碎片。對需要大範圍移動才能尋找食物和配偶的石虎而言，破碎的棲地意味著基因交流受阻、族群逐漸孤立。\n\n路殺是另一個直接且殘酷的死亡原因。台灣的路殺觀測資料顯示，石虎是被道路奪命比例最高的野生哺乳類之一。在族群總數僅數百隻的情況下，每一次路殺都是對整個族群的重創。\n\n人為誤傷也是問題。用於捕鼠或野兔的夾子陷阱，有時意外捕到石虎，造成截肢或死亡。農民對雞舍遭石虎入侵的擔憂，也偶爾引發直接的捕殺衝突。\n\n目前已有多個保育團體與政府機關合作，嘗試在石虎棲地設置生態廊道、改善道路設計以減少路殺，並建立友善石虎農業的認證機制。石虎的未來，取決於人類願意在淺山地帶為牠們留多少空間。',
    imageUrl: 'Image/fox_eyes.jpg', authorId: 'u-admin', authorName: '網站管理員', date: '2026-05-19', bookmarkedBy: ['u-yu', 'u-kai'], likedBy: ['u-lin', 'u-chen', 'u-kai'], comments: [
      { id: 'c-sc1', authorId: 'u-kai', authorName: 'Kai', text: '之前在苗栗拍到過一次石虎的路殺，那個畫面一直沒辦法忘記。', date: '2026-05-20' },
      { id: 'c-sc2', authorId: 'u-chen', authorName: 'Chen', text: '友善石虎農業的認證感覺很有意義，有機會的話很想去找這些農產品支持。', date: '2026-05-21' }
    ]
  },
  {
    id: 'animal-crow', category: 'animal', title: '烏鴉比我們想的還要聰明', animalName: '烏鴉',
    content: '如果要選一種最像人類的動物，很多人會說黑猩猩或海豚，但烏鴉的支持者也不在少數。近年針對烏鴉認知能力的研究，不斷刷新科學界對「鳥腦」的認知——牠們不只會使用工具，還能製作工具、規劃未來、解讀他者意圖，甚至記仇。\n\n工具使用方面，新喀里多尼亞烏鴉的表現最令研究者驚豔。牠們會從樹枝折下細枝，修整成特定形狀，用來勾出樹皮縫隙中的昆蟲。更難得的是，工具設計並非一成不變，而是根據任務需求調整。在實驗室裡，有個體學會彎折金屬線製作鉤子——這是野外完全不存在的材料，說明牠們能把工具製作的抽象概念應用到全新情境。\n\n關於未來規劃，研究者發現烏鴉會儲藏食物，並記得每個儲藏點的位置與時間。更有趣的是，牠們會根據「是否被同伴觀察到」來決定要不要轉移儲藏點——這意味著牠們能推測他者知道什麼，並據此採取行動，這在非人類動物中相當罕見。\n\n「記仇」也有科學依據。華盛頓大學一項研究讓研究人員戴特定面具去捕捉烏鴉，事後在校園以同款面具行走，烏鴉不只記住了那張臉，還對後來戴同款面具的陌生人表現警戒，並把這種「威脅資訊」傳遞給同伴。\n\n台灣常見的巨嘴鴉與玉頸鴉，在城市中的覓食行為也展現令人印象深刻的問題解決能力。牠們對人類的適應速度，有時讓研究者覺得，被觀察的究竟是誰。',
    imageUrl: 'Image/blackbird.jpg', authorId: 'u-kai', authorName: 'Kai', date: '2026-05-17', bookmarkedBy: ['u-admin', 'u-lin'], likedBy: ['u-yu', 'u-lin', 'u-chen'], comments: [
      { id: 'c-cr1', authorId: 'u-yu', authorName: 'sandy', text: '烏鴉記仇這件事真的讓我重新看待牠們了，以後不敢隨便對烏鴉不友善。', date: '2026-05-18' }
    ]
  },
  {
    id: 'animal-coral', category: 'animal', title: '珊瑚不是植物：認識珊瑚礁生態系', animalName: '珊瑚',
    content: '很多人第一次聽到「珊瑚是動物」時都會愣一下。但確實如此——珊瑚是刺胞動物門的無脊椎動物，每一個珊瑚蟲都是一隻微小的動物，牠們聚集在一起，分泌碳酸鈣骨骼，日積月累形成我們所看到的礁體結構。\n\n珊瑚礁佔海洋面積不到百分之一，卻支撐了全球約四分之一的海洋物種——包括魚類、甲殼類、軟體動物、棘皮動物，以及無數我們還沒命名的生物。這個密度讓珊瑚礁被稱為「海洋中的熱帶雨林」。\n\n珊瑚之所以能長得如此茂盛，關鍵在於牠與一種叫做共生藻（Symbiodinium）的微藻之間的共生關係。這些藻類住在珊瑚組織內，透過光合作用提供珊瑚所需能量的九成左右，作為交換，珊瑚提供藻類庇護所與養分。這個精巧的合作關係非常脆弱——當海水溫度升高超過正常範圍時，珊瑚會將共生藻驅逐出去，礁體因此失去顏色，這就是「珊瑚白化」。\n\n白化後的珊瑚並非立即死亡，但失去了主要能量來源，長期下去會大量死亡。近年來由於全球暖化，大規模白化事件的頻率明顯增加。澳洲大堡礁在過去十年間已歷經多次嚴重白化，部分區域的珊瑚覆蓋率下降超過五成。\n\n台灣周邊海域的珊瑚礁，尤其是墾丁、小琉球、綠島與蘭嶼一帶，同樣面臨升溫、過度捕撈與水質惡化的多重壓力。認識珊瑚礁，是認識我們自己賴以生存的海洋的重要一步。',
    imageUrl: 'Image/turtle.jpg', authorId: 'u-admin', authorName: '網站管理員', date: '2026-05-15', bookmarkedBy: ['u-yu', 'u-chen'], likedBy: ['u-kai', 'u-lin', 'u-yu'], comments: []
  },

  // 我們眼中的動物：原頁面可見主題 + 新增 Demo 文章
  {
    id: 'story-dog', category: 'story', title: '為小狗停留的那一分鐘', animalName: '小狗',
    content: '等紅燈的時候，路口旁的草叢邊坐著一隻黃色小狗。不是流浪狗常見的那種警覺與緊繃，也不像在等主人，牠就這樣靜靜地看著車流，眼神平靜得讓我一時不知道該說什麼。\n\n那一分鐘，我沒有滑手機，只是看著牠。城市的節奏那麼快，但牠好像完全不受影響，就只是在那裡，以自己的速度存在著。偶爾有機車靠近，牠會微微側頭看一眼，然後視線再移回車流。\n\n綠燈亮了，我走過去。牠也沒動，繼續看著別的地方。也許在牠眼裡，我只是今天路口來來去去的背景之一。但那個畫面我記了很久——在一個所有人都急著趕路的地方，牠是唯一一個看起來真的不趕路的。',
    imageUrl: 'Image/dog.jpg', authorId: 'u-yu', authorName: 'sandy', date: '2026-05-17', bookmarkedBy: [], likedBy: ['u-admin'], comments: []
  },
  {
    id: 'story-cat', category: 'story', title: '想像小喵的世界', animalName: '貓',
    content: '牠坐在那堵老磚牆的最高處，俯視整條巷子。我在下面拍照，牠連頭都沒轉一下，像是對我的存在完全不在乎，又像是早就把我計算進了今天的巷子風景裡。\n\n我一直覺得貓是少數真正活在當下的動物。不焦慮下一餐在哪，不計劃明天去哪裡，就只是此刻這堵牆、這個視角、這片午後的光線。牠的尾巴緩緩擺動著，像是某種內在節拍器，讓牠維持在一種我沒有辦法形容的穩定裡。\n\n如果我能有五分鐘從牠的高度看這條巷子，不知道會看見什麼。也許是我們從沒注意過的屋頂地形，或是牆縫之間流動的氣味地圖。最後我收起手機走了，牠還在那裡，繼續看著某個我永遠不會知道是什麼的地方。',
    imageUrl: 'Image/cat.jpg', authorId: 'u-lin', authorName: 'emily', date: '2026-05-15', bookmarkedBy: ['u-yu'], likedBy: [], comments: []
  },
  {
    id: 'story-birds-food', category: 'story', title: '觀察搶飯的鳥兒', animalName: '鳥',
    content: '午餐時間，廣場邊的幾隻麻雀和白頭翁保持著微妙的距離，站在人群散去之後才有牠們的位置。說是搶飯，其實牠們一點都不急——只是比我們更清楚這個廣場每天幾點會有食物掉落。\n\n我坐在旁邊吃便當，觀察牠們的調度邏輯。哪隻先動、哪隻負責把風、哪個角落最安全。沒有亂哄哄，有一套只有牠們自己懂的秩序。麻雀佔住最近的位置，白頭翁在稍遠處等著，偶爾有人走近，所有鳥同時飛起又同時落回，像是排練過的動作。\n\n這讓我覺得，「搶」這個字用錯了。牠們只是在利用我們的習慣，而且比我們更有耐心。我花了二十分鐘吃完午餐，牠們大概花了更少的時間，吃到了比我更多種類的東西。',
    imageUrl: 'Image/bird.jpg', authorId: 'u-admin', authorName: 'sandy', date: '2026-05-13', bookmarkedBy: [], likedBy: ['u-yu'], comments: []
  },
  {
    id: 'story-blackbird', category: 'story', title: '高速公路旁的小黑鳥在吃甚麼', animalName: '小黑鳥',
    content: '那天在高架橋下等公車，注意到護欄旁有一隻小黑鳥，不停地低頭啄著地面某個我看不見的東西。牠的動作非常穩定，像是在工作，完全沒有理會旁邊呼嘯而過的車流和震動地面的大卡車。\n\n我一直想搞清楚牠在找什麼。昆蟲？種子？還是路面縫隙裡某種我根本叫不出名字的東西？後來我查了一下，這種環境裡常見的是白腰文鳥或是斑文鳥，但在那個當下我完全不確定，只覺得牠的存在和周圍的一切都格格不入，卻又莫名地和諧。\n\n公車來了，我沒找到答案。但那整天我都在想那隻鳥——在人類製造的最嘈雜的環境裡，牠找到了屬於自己的覓食節奏，不慌不忙。某種意義上，比在月台上焦慮刷手機的我更自在。',
    imageUrl: 'Image/demo_black_bird.jpg', authorId: 'u-yu', authorName: 'sandy', date: '2026-05-24', bookmarkedBy: ['u-admin'], likedBy: ['u-admin'], comments: [
      { id: 'c3', authorId: 'u-lin', authorName: 'emily', text: '我也有類似的經驗，在橋墩旁看到一隻鳥很認真地在找東西，後來蹲下來才發現那裡有一條小縫隙，裡面不知道住了什麼。', date: '2026-05-24' }
    ]
  },
  {
    id: 'story-cirque-bear', category: 'story', title: '在圈谷遇到的熊熊', animalName: '熊',
    content: '是警示牌先讓我緊張的。「本區域近期發現台灣黑熊活動痕跡，請提高警覺，建議結伴行動並製造聲響。」字體很小，釘在登山口入口的木牌旁，但我盯著它看了很久。\n\n後來在稜線旁的一棵台灣冷杉上，找到了新鮮的爪痕，約莫兩公尺高的位置。不是很深，但很清晰，樹皮還帶著濕潤，看起來是近期留下的。\n\n我和同行的山友對看了一眼，沒說什麼，不約而同地把說話聲音放大了一些。據說熊不喜歡驚喜，讓牠先知道你在，遠比讓牠突然遭遇到你安全。我們最後沒有看到熊，但整段下山的路，我一直有一種被注視的感覺。不是恐懼，比較像是——提醒。這片山不只是我們在走。',
    imageUrl: 'Image/demo_cirque_bear.jpg', authorId: 'u-lin', authorName: 'emily', date: '2026-05-23', bookmarkedBy: [], likedBy: ['u-yu'], comments: []
  },
  {
    id: 'story-barking-deer', category: 'story', title: '半夜帳篷裡聽到山羌在叫', animalName: '山羌',
    content: '大概是凌晨兩點，帳篷外突然傳來一聲很大的叫聲，把我從淺眠中驚醒。\n\n那聲音短促、粗啞，像狗叫又不完全像，帶著一種我難以形容的野性。我和睡在旁邊的朋友面面相覷，誰都不敢先動，就這樣屏著呼吸，等第二聲。後來又叫了兩次，然後一切恢復寂靜，只剩下風吹過樹梢的聲音。\n\n隔天早上爬去問了有山林經驗的山友，才確認是山羌。牠的警戒叫聲在夜裡的山中能傳很遠，有時候是感受到天敵，有時候是和同類的溝通，有時候只是宣示自己的存在。附上的音檔是之後找到的山羌叫聲錄音，和那晚聽到的幾乎一樣。\n\n那晚之後，我開始覺得山不是沉默的，只是說話的語言不是我們的語言。',
    imageUrl: 'Image/demo_barking_deer.jpg', audioUrl: 'Audio/demo_barking_deer.wav', authorId: 'u-yu', authorName: 'sandy', date: '2026-05-22', bookmarkedBy: [], likedBy: ['u-admin', 'u-lin'], comments: []
  },
  {
    id: 'story-orange-cat', category: 'story', title: '每天早上便利商店外等我的那隻橘貓', animalName: '橘貓',
    content: '那隻橘貓在便利商店外的報架旁大概已經蹲了整個冬天。我第一次注意到牠是在十二月，以為只是路過，後來每天早上去買咖啡，牠都在那個位置。\n\n牠不親人，但也不怕人。距離保持在一臂之遙，你走近牠不跑，但伸手過去牠會後退一步。那個距離我覺得很誠實——我允許你存在，但不需要你靠近。\n\n有一天下大雨，我以為牠不會在，沒想到牠縮在報架後面，把自己藏得只剩一顆頭露出來。我多站了一分鐘，然後進去多買了一個飯糰，放在報架旁邊。不知道牠有沒有吃。',
    imageUrl: 'Image/cat.jpg', authorId: 'u-chen', authorName: 'Chen', date: '2026-05-21', bookmarkedBy: ['u-yu', 'u-lin'], likedBy: ['u-admin', 'u-yu', 'u-lin', 'u-kai'], comments: [
      { id: 'c-oc1', authorId: 'u-lin', authorName: 'emily', text: '「我允許你存在，但不需要你靠近」，這句話讓我覺得貓真的很有個性。', date: '2026-05-22' },
      { id: 'c-oc2', authorId: 'u-yu', authorName: 'sandy', text: '我們附近也有這種固定守著某個位置的貓，感覺牠們對街道的了解比我還深。', date: '2026-05-22' }
    ]
  },
  {
    id: 'story-pigeon', category: 'story', title: '跟著一隻鴿子在大街上走了三個路口', animalName: '鴿子',
    content: '那天不趕時間，看到一隻鴿子就在人行道上走，和行人保持著一致的步調，完全沒有要飛起來的意思。我鬼使神差地跟著牠走了一段。\n\n牠走路的節奏很穩，頭前後晃動，像是在專心確認每一步腳下有沒有吃的。偶爾停下來啄兩下，然後繼續走。在第三個路口，牠轉彎進了一條小巷就不見了。\n\n我繼續走回原來的方向，才意識到剛才有三個路口的時間我什麼都沒想，只是跟著一隻鴿子走。某種意義上，這是我那週最放鬆的十分鐘。',
    imageUrl: 'Image/bird.jpg', authorId: 'u-chen', authorName: 'Chen', date: '2026-05-20', bookmarkedBy: ['u-admin'], likedBy: ['u-yu', 'u-kai'], comments: []
  },
  {
    id: 'story-lizard', category: 'story', title: '外婆家牆角的那條蜥蜴今年還在', animalName: '蜥蜴',
    content: '每年暑假去外婆家，廚房後面那堵水泥牆角一定有一條蜥蜴。我不知道是不是同一條，但牠一直在那個位置。小時候很怕，現在覺得牠是某種不成文的老住戶。\n\n外婆說牠在那裡「很久了」，幫忙吃蟲，不要去趕。牠確實不怎麼動，只有蒼蠅靠近的時候會閃電一樣地彈出去，然後回到原本的姿勢，像什麼都沒發生過。\n\n今年暑假牠還在，身上有一段尾巴顏色看起來不太一樣——可能斷過再長回來。我盯著牠看了好一會兒，然後進去吃飯了。有些東西就是需要一個固定待著的生物。',
    imageUrl: 'Image/sheep.jpg', authorId: 'u-kai', authorName: 'Kai', date: '2026-05-19', bookmarkedBy: ['u-lin'], likedBy: ['u-admin', 'u-lin', 'u-chen'], comments: [
      { id: 'c-lz1', authorId: 'u-chen', authorName: 'Chen', text: '「有些東西就是需要一個固定待著的生物」，說不出哪裡但這句話讓我很有共鳴。', date: '2026-05-20' }
    ]
  },
  {
    id: 'story-frog', category: 'story', title: '梅雨季，宿舍廁所出現了一隻青蛙', animalName: '青蛙',
    content: '牠出現的那個早上，我還以為是眼花。廁所的排水孔旁邊，坐著一隻指甲蓋大小的小青蛙，綠的，一動也不動。\n\n我去上課，回來牠還在。三天後又出現，這次在馬桶水箱後面。室友說可能是從水管進來的，要不要抓出去放掉。我說再觀察看看。\n\n最後是梅雨季結束之後牠自己消失的。沒有留下任何痕跡，就這樣不在了。我希望牠是找到更好的地方去了，而不是乾掉了。那段時間每天早上進廁所，習慣先看一眼那個角落，後來空了，還是會看。',
    imageUrl: 'Image/fox.jpg', authorId: 'u-lin', authorName: 'emily', date: '2026-05-18', bookmarkedBy: ['u-yu', 'u-chen'], likedBy: ['u-yu', 'u-admin', 'u-chen', 'u-kai'], comments: [
      { id: 'c-fg1', authorId: 'u-yu', authorName: 'sandy', text: '最後那句「還是會看」讓我看了很久，說不清楚為什麼。', date: '2026-05-19' },
      { id: 'c-fg2', authorId: 'u-kai', authorName: 'Kai', text: '青蛙從水管進來很常見，大雨之後尤其多，你們那棟樓的排水系統可能跟外面的排水溝有縫隙相連。', date: '2026-05-19' }
    ]
  },

  {
    id: 'story-istanbul-cats', category: 'story', title: '伊斯坦堡的街貓，才是這座城市的真正主人', animalName: '街貓',
    location: { lat: 41.01, lng: 28.97, city: '伊斯坦堡', country: '土耳其' },
    content: '伊斯坦堡的街貓不是流浪貓，牠們是被整座城市共同飼養的居民。每個街角都有人放食物和水，每棟公寓門口幾乎都有貓的睡覺角落。沒有人「擁有」牠們，但每一隻貓都有一群認識牠的人類。\n\n有一天我在老城區坐下來喝茶，一隻橘白貓直接跳上我的桌子，用那種「這裡我已經很熟」的眼神看著我。服務生走來不但沒有趕牠，還順手摸了牠一下。那個瞬間，我覺得自己才是這條街上的訪客，貓才是主人。\n\n在這座城市，貓是公共財，是街道的一部分，是城市記憶的載體。你愛牠，不是因為牠是你的，而是因為牠在這裡，就跟你一樣。',
    imageUrl: 'Image/cat.jpg', authorId: 'u-sara', authorName: 'Sara', date: '2026-05-16', bookmarkedBy: ['u-yu', 'u-lin'], likedBy: ['u-admin', 'u-yu', 'u-lin', 'u-chen'], comments: [
      { id: 'c-ist1', authorId: 'u-lin', authorName: 'emily', text: '「你愛牠，不是因為牠是你的，而是因為牠在這裡」這句話讓我看了好幾遍。', date: '2026-05-17' }
    ]
  },
  {
    id: 'story-mongolia-horses', category: 'story', title: '在草原長大，馬不是交通工具，牠是家人', animalName: '馬',
    location: { lat: 47.9, lng: 106.9, city: '烏蘭巴托', country: '蒙古' },
    content: '我小時候第一次騎馬大概是四歲，不是在馬術學校，是我爸直接把我放上去。草原的孩子不學「騎馬」，就像城裡的孩子不學「走路」——你就是會。\n\n但我長大後離開草原去城市讀書，才意識到對我們家族來說，馬從來不只是移動的工具。秋天幫馬準備過冬的飼料、馬生病的時候整個家族都跟著揪心、遠行回來的時候馬認得出你的氣味。牠是陪你一起長大的存在，不是工具，是家人。\n\n現在我住在烏蘭巴托，騎馬的機會少了很多。每次回草原見到那匹老馬，牠還是會走過來用頭蹭我的手。這種事情，我一直不知道怎麼跟城市裡長大的朋友解釋。',
    imageUrl: 'Image/sheep.jpg', authorId: 'u-batu', authorName: 'Batu', date: '2026-05-14', bookmarkedBy: ['u-admin'], likedBy: ['u-yu', 'u-kai'], comments: []
  },
  {
    id: 'story-nara-deer', category: 'story', title: '奈良の鹿：和人類共存了一千三百年', animalName: '鹿',
    location: { lat: 34.69, lng: 135.83, city: '奈良', country: '日本' },
    content: '奈良的鹿是神聖的——在神道教裡，鹿是神明的使者，因此受到保護超過一千三百年。牠們在東大寺和春日大社之間的公園自由行走，每天和數萬名觀光客共處，卻依然是野生動物，有自己的社會結構和活動範圍。\n\n讓我印象最深的不是鹿群，而是一隻老鹿靜靜站在人群邊緣的樣子。牠不要求食物，也不看人，只是在那裡待著，像是見過太多個世代的旅客，早就把我們全部看透了。\n\n在奈良長大的我，小時候覺得鹿是理所當然。直到去別的城市讀書，才發現「和野生動物共享日常空間」這件事，對大多數人來說是難以想像的。',
    imageUrl: 'Image/fox.jpg', authorId: 'u-yuki', authorName: 'Yuki', date: '2026-05-12', bookmarkedBy: ['u-yu', 'u-admin'], likedBy: ['u-lin', 'u-chen', 'u-admin'], comments: [
      { id: 'c-nar1', authorId: 'u-chen', authorName: 'Chen', text: '之前去奈良，鹿真的就這樣在路上走，一開始嚇到了，後來才慢慢覺得很美好。', date: '2026-05-13' }
    ]
  },
  {
    id: 'story-australia-kangaroo', category: 'story', title: '後院來了一隻袋鼠，我才搞清楚「野生」是什麼意思', animalName: '袋鼠',
    location: { lat: -35.28, lng: 149.13, city: '坎培拉', country: '澳洲' },
    content: '那天早上我打開後院的門，一隻袋鼠正站在草坪中央，用一種「你來打擾我了」的表情看著我。我住在坎培拉郊區，大家說偶爾會有袋鼠，但真的出現還是讓我愣了三秒。\n\n牠沒有跑走，只是退後了幾步，繼續低頭吃草。我回屋倒了咖啡再出來，牠還在。我們對視了很久。在台灣長大的我，把野生動物和「自然保護區」畫上等號，但牠告訴我，在這裡，野生動物就住在你隔壁。\n\n後來我查了一下，坎培拉的袋鼠族群密度其實很高，尤其郊區公園和住宅邊緣。牠們不是誤闖進來，而是我們蓋房子的地方，原本就是牠們的地方。',
    imageUrl: 'Image/lion.jpg', authorId: 'u-alice', authorName: 'Alice', date: '2026-05-10', bookmarkedBy: ['u-lin'], likedBy: ['u-yu', 'u-admin', 'u-lin'], comments: []
  }
];

const DEMO_LOCATIONS = {
  'story-dog':           { lat: 25.04,  lng: 121.50, city: '台北',  country: '台灣' },
  'story-cat':           { lat: 22.99,  lng: 120.21, city: '台南',  country: '台灣' },
  'story-birds-food':    { lat: 25.04,  lng: 121.50, city: '台北',  country: '台灣' },
  'story-blackbird':     { lat: 24.14,  lng: 120.68, city: '台中',  country: '台灣' },
  'story-cirque-bear':   { lat: 23.97,  lng: 121.60, city: '花蓮',  country: '台灣' },
  'story-barking-deer':  { lat: 23.82,  lng: 120.97, city: '南投',  country: '台灣' },
  'story-orange-cat':    { lat: 25.04,  lng: 121.50, city: '台北',  country: '台灣' },
  'story-pigeon':        { lat: 25.04,  lng: 121.50, city: '台北',  country: '台灣' },
  'story-lizard':        { lat: 22.63,  lng: 120.30, city: '高雄',  country: '台灣' },
  'story-frog':          { lat: 25.04,  lng: 121.50, city: '台北',  country: '台灣' },
};

function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

function defaultStore() {
  const posts = clone(DEMO_POSTS).map(p => {
    if (!p.location && DEMO_LOCATIONS[p.id]) p.location = DEMO_LOCATIONS[p.id];
    return p;
  });
  return { users: clone(DEMO_USERS), posts, currentUserId: null, announcement: '', notifications: [
    { id: 'n1', text: 'Demo 提醒：可用 admin@demo.com / 123456 管理員。', date: '2026-05-25', read: false },
    { id: 'n2', text: 'Demo 提醒：可用 user@demo.com / 123456 一般用戶。', date: '2026-05-25', read: false }
  ] };
}

function loadStore() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) {
    const fresh = defaultStore();
    saveStore(fresh);
    return fresh;
  }
  try {
    const parsed = JSON.parse(raw);
    // 保留使用者操作，但補上新版 Demo 文章。
    const existingIds = new Set((parsed.posts || []).map(p => p.id));
    DEMO_POSTS.forEach(p => { if (!existingIds.has(p.id)) parsed.posts.push(clone(p)); });
    parsed.users = parsed.users || clone(DEMO_USERS);
    parsed.notifications = parsed.notifications || [];
    if (parsed.announcement === undefined) parsed.announcement = '';
    parsed.posts.forEach(p => {
      if (!p.status) p.status = 'published';
      if (p.pinned === undefined) p.pinned = false;
      if (!p.location && DEMO_LOCATIONS[p.id]) p.location = DEMO_LOCATIONS[p.id];
    });
    saveStore(parsed);
    return parsed;
  } catch (e) {
    const fresh = defaultStore();
    saveStore(fresh);
    return fresh;
  }
}

function saveStore(store) { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
let store = loadStore();
let _currentUser = store.users.find(u => u.id === store.currentUserId) || null;
let _authReady = true;

function onAuthReady(callback) { callback(_currentUser); }
function getCurrentUser() { return _currentUser; }
function findUser(id) { return store.users.find(u => u.id === id); }
function findPost(id) { return store.posts.find(p => p.id === id); }
function newId(prefix) { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`; }

async function login(email, password) {
  const user = store.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return { success: false, error: '帳號或密碼錯誤。可用 admin@demo.com / 123456 或 user@demo.com / 123456' };
  store.currentUserId = user.id;
  saveStore(store);
  _currentUser = user;
  updateNavAuthUI();
  return { success: true, user };
}

async function logout() {
  store.currentUserId = null;
  saveStore(store);
  _currentUser = null;
  updateNavAuthUI();
}

async function register(username, email, password) {
  if (!username || !email || !password) return { success: false, error: '請填寫所有欄位' };
  if (password.length < 6) return { success: false, error: '密碼至少需要 6 個字元' };
  if (store.users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { success: false, error: '此 Email 已被使用' };
  const user = { id: newId('u'), username: username.trim(), email: email.trim(), password, role: 'user', bio: '' };
  store.users.push(user);
  store.currentUserId = user.id;
  saveStore(store);
  _currentUser = user;
  return { success: true, user };
}

async function getUserById(userId) { return findUser(userId) || null; }

async function updateProfile(updates) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: '請先登入' };
  if (updates.username) user.username = updates.username.trim();
  if (updates.bio !== undefined) user.bio = updates.bio.trim();
  store.posts.forEach(p => { if (p.authorId === user.id) p.authorName = user.username; });
  saveStore(store);
  _currentUser = user;
  return { success: true };
}

async function getPosts(category) {
  const me = getCurrentUser();
  let posts = store.posts.slice();
  if (category) posts = posts.filter(p => p.category === category);
  if (!me || me.role !== 'admin') {
    posts = posts.filter(p => p.status === 'published' || !p.status);
  }
  return posts.sort((a, b) => {
    if (b.pinned && !a.pinned) return 1;
    if (a.pinned && !b.pinned) return -1;
    return new Date(b.date) - new Date(a.date);
  });
}

async function getFeaturedPosts(category, limit) {
  let posts = await getPosts(category);
  return posts.sort((a, b) => ((b.likedBy || []).length + (b.bookmarkedBy || []).length) - ((a.likedBy || []).length + (a.bookmarkedBy || []).length)).slice(0, limit || 6);
}

async function getPostsByUser(userId) {
  const me = getCurrentUser();
  return store.posts
    .filter(p => p.authorId === userId)
    .filter(p => p.status === 'published' || !p.status || (me && (me.id === userId || me.role === 'admin')))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}
async function getBookmarkedPosts(userId) { return (await getPosts()).filter(p => (p.bookmarkedBy || []).includes(userId)); }

async function createPost({ title, animalName, content, imageUrl, audioUrl, category }) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: '請先登入' };
  if (!title || !content || !category) return { success: false, error: '請填寫所有必填欄位' };
  const post = {
    id: newId('post'), title: title.trim(), animalName: (animalName || '').trim(), content: content.trim(),
    imageUrl: imageUrl || 'Image/demo_new_post.png', audioUrl: audioUrl || '', authorId: user.id, authorName: user.username,
    category, date: new Date().toISOString().slice(0, 10), bookmarkedBy: [], likedBy: [], comments: [],
    status: user.role === 'admin' ? 'published' : 'pending', pinned: false
  };
  store.posts.unshift(post);
  addNotification(user.role === 'admin'
    ? `${user.username} 發布了新文章：「${post.title}」`
    : `${user.username} 投稿了新文章，等待審核：「${post.title}」`);
  saveStore(store);
  return { success: true, post };
}

async function deletePost(postId) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: '請先登入' };
  const post = findPost(postId);
  if (!post) return { success: false, error: '找不到文章' };
  if (post.authorId !== user.id && user.role !== 'admin') return { success: false, error: '沒有權限刪除此文章' };
  store.posts = store.posts.filter(p => p.id !== postId);
  addNotification(`${user.username} 刪除了文章：「${post.title}」`);
  saveStore(store);
  return { success: true };
}

async function toggleBookmark(postId) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: '請先登入', needLogin: true };
  const post = findPost(postId);
  if (!post) return { success: false, error: '找不到文章' };
  post.bookmarkedBy = post.bookmarkedBy || [];
  const already = post.bookmarkedBy.includes(user.id);
  post.bookmarkedBy = already ? post.bookmarkedBy.filter(id => id !== user.id) : [...post.bookmarkedBy, user.id];
  if (!already) addNotification(`${user.username} 收藏了「${post.title}」`);
  saveStore(store);
  return { success: true, bookmarked: !already };
}

async function toggleLike(postId) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: '請先登入', needLogin: true };
  const post = findPost(postId);
  if (!post) return { success: false, error: '找不到文章' };
  post.likedBy = post.likedBy || [];
  const already = post.likedBy.includes(user.id);
  post.likedBy = already ? post.likedBy.filter(id => id !== user.id) : [...post.likedBy, user.id];
  if (!already) addNotification(`${user.username} 按讚了「${post.title}」`);
  saveStore(store);
  return { success: true, liked: !already, count: post.likedBy.length };
}

async function addComment(postId, text) {
  const user = getCurrentUser();
  if (!user) return { success: false, error: '請先登入', needLogin: true };
  const post = findPost(postId);
  if (!post) return { success: false, error: '找不到文章' };
  if (!text.trim()) return { success: false, error: '請輸入留言內容' };
  post.comments = post.comments || [];
  post.comments.push({ id: newId('c'), authorId: user.id, authorName: user.username, text: text.trim(), date: new Date().toISOString().slice(0, 10) });
  addNotification(`${user.username} 留言在「${post.title}」：${text.trim().slice(0, 24)}`);
  saveStore(store);
  return { success: true, comments: post.comments };
}

function addNotification(text) {
  store.notifications.unshift({ id: newId('n'), text, date: new Date().toISOString().slice(0, 10), read: false });
}

function formatDate(val) {
  if (!val) return '';
  const d = val.toDate ? val.toDate() : new Date(val);
  if (Number.isNaN(d.getTime())) return val;
  return `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}`;
}

function esc(str) {
  return String(str || '').replace(/[&<>'"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
}

function imageStyle(post) {
  return post.imageUrl ? `background-image:url('${esc(post.imageUrl)}')` : 'background:#ddd';
}

function imageFallback(el) {
  el.style.backgroundImage = 'none';
  el.classList.add('missing-image');
  el.innerHTML += '<span class="img-placeholder-text">圖片預留 PNG</span>';
}

function updateNavAuthUI() {
  const el = document.getElementById('nav-auth');
  if (!el) return;
  const user = getCurrentUser();
  const unread = (store.notifications || []).filter(n => !n.read).length;
  if (user) {
    const badge = user.role === 'admin' ? '<span class="admin-badge">管理員</span>' : '<span class="admin-badge user-badge">一般用戶</span>';
    el.innerHTML = `
      <div class="d-flex align-items-center gap-2 ms-lg-4 mt-2 mt-lg-0 nav-auth-wrap">
        ${badge}
        <button class="notify-btn" onclick="toggleNotifications()" title="通知">🔔${unread ? `<span>${unread}</span>` : ''}</button>
        <a href="profile.html" class="nav-auth-name">${esc(user.username)}</a>
        <button onclick="handleLogout()" class="nav-auth-btn">登出</button>
        <div class="notify-panel" id="notify-panel" style="display:none"></div>
      </div>`;
  } else {
    el.innerHTML = `<a href="login.html" class="nav-auth-btn ms-lg-4 mt-2 mt-lg-0" style="display:inline-block">登入 / 註冊</a>`;
  }
  renderAnnouncementBar();
}

function initNavAuth() { onAuthReady(updateNavAuthUI); }
async function handleLogout() { await logout(); location.href = 'index.html'; }

function toggleNotifications() {
  const panel = document.getElementById('notify-panel');
  if (!panel) return;
  const open = panel.style.display !== 'none';
  if (open) { panel.style.display = 'none'; return; }
  panel.innerHTML = (store.notifications || []).slice(0, 8).map(n => `<div class="notify-item"><strong>${formatDate(n.date)}</strong><br>${esc(n.text)}</div>`).join('') || '<div class="notify-item">目前沒有通知</div>';
  panel.style.display = '';
  store.notifications.forEach(n => n.read = true);
  saveStore(store);
  setTimeout(updateNavAuthUI, 200);
}

function renderPostCards(posts, container, emptyMsg) {
  if (!container) return;
  emptyMsg = emptyMsg || '目前沒有文章';
  if (!posts || posts.length === 0) {
    container.innerHTML = `<p class="empty-msg">${emptyMsg}</p>`;
    return;
  }
  const user = getCurrentUser();
  container.innerHTML = posts.map(post => {
    const bookmarked = user && (post.bookmarkedBy || []).includes(user.id);
    const liked = user && (post.likedBy || []).includes(user.id);
    const canDelete = user && (user.id === post.authorId || user.role === 'admin');
    const catLabel = post.category === 'story' ? '小故事' : '動物知識';
    const catColor = post.category === 'story' ? 'tag-blue' : 'tag-green';
    const bmCount = (post.bookmarkedBy || []).length;
    const likeCount = (post.likedBy || []).length;
    const comments = post.comments || [];
    const audioBlock = post.audioUrl ? `<div class="card-audio"><div class="card-audio-label">🔊 聆聽牠的聲音</div><audio controls preload="none" style="width:100%"><source src="${esc(post.audioUrl)}" type="audio/mpeg">你的瀏覽器不支援音訊播放。</audio></div>` : '';
    return `
      <div class="dyn-card" id="card-${post.id}">
        ${audioBlock}
        <a href="post.html?id=${post.id}" class="dyn-card-img-link" style="display:block;text-decoration:none">
          <div class="dyn-card-img" style="${imageStyle(post)}" onerror="imageFallback(this)">
            <span class="tag-badge ${catColor}">${catLabel}</span>
            ${post.pinned ? `<span class="pin-badge">📌 置頂</span>` : ''}
            ${post.status === 'pending' ? `<span class="pending-badge">⏳ 待審核</span>` : ''}
            ${bmCount > 0 ? `<span class="bookmark-count-badge">★ ${bmCount}</span>` : ''}
          </div>
        </a>
        <div class="dyn-card-body">
          ${post.animalName ? `<div class="dyn-animal">${esc(post.animalName)}</div>` : ''}
          <h5 class="dyn-title"><a href="post.html?id=${post.id}" style="color:inherit;text-decoration:none">${esc(post.title)}</a></h5>
          <div class="dyn-footer">
            <span class="dyn-meta"><a href="profile.html?id=${post.authorId}" class="dyn-author">${esc(post.authorName)}</a> ・ ${formatDate(post.date)}</span>
            <div class="dyn-actions">
              <button class="like-btn ${liked ? 'like-active' : ''}" onclick="handleLike('${post.id}', this)" title="按讚">♥ <span>${likeCount}</span></button>
              <button class="comment-btn" onclick="toggleComments('${post.id}')" title="留言">💬 <span>${comments.length}</span></button>
              <button class="bm-btn ${bookmarked ? 'bm-active' : ''}" onclick="handleBookmark('${post.id}', this)" title="${bookmarked ? '取消收藏' : '加入收藏'}">${bookmarked ? '★' : '☆'}</button>
              ${user && user.role === 'admin' ? `<button class="pin-btn ${post.pinned ? 'pin-active' : ''}" onclick="handlePinPost('${post.id}', this)" title="${post.pinned ? '取消置頂' : '置頂'}">📌</button>` : ''}
              ${canDelete ? `<button class="del-btn" onclick="handleDeletePost('${post.id}')" title="刪除">✕</button>` : ''}
            </div>
          </div>
          <div class="comments-box" id="comments-${post.id}" style="display:none">
            <div class="comments-list">${renderComments(comments)}</div>
            <div class="comment-form">
              <input type="text" id="comment-input-${post.id}" placeholder="留下你的觀察或提問…">
              <button onclick="handleAddComment('${post.id}')">送出</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
  document.querySelectorAll('.dyn-card-img').forEach(el => {
    const bg = el.style.backgroundImage;
    if (!bg || bg === 'none') return;
    const url = bg.slice(5, -2);
    const img = new Image();
    img.onerror = () => imageFallback(el);
    img.src = url;
  });
}

function renderComments(comments) {
  if (!comments || comments.length === 0) return '<p class="empty-comment">目前還沒有留言。</p>';
  return comments.map(c => `<div class="comment-row"><strong>${esc(c.authorName)}</strong><span>${formatDate(c.date)}</span><p>${esc(c.text)}</p></div>`).join('');
}

async function handleBookmark(postId, btn) {
  const result = await toggleBookmark(postId);
  if (!result.success) { if (result.needLogin) location.href = 'login.html'; return; }
  btn.textContent = result.bookmarked ? '★' : '☆';
  btn.classList.toggle('bm-active', result.bookmarked);
}

async function handleLike(postId, btn) {
  const result = await toggleLike(postId);
  if (!result.success) { if (result.needLogin) location.href = 'login.html'; return; }
  btn.classList.toggle('like-active', result.liked);
  btn.querySelector('span').textContent = result.count;
  updateNavAuthUI();
}

function toggleComments(postId) {
  const box = document.getElementById('comments-' + postId);
  if (box) box.style.display = box.style.display === 'none' ? '' : 'none';
}

async function handleAddComment(postId) {
  const input = document.getElementById('comment-input-' + postId);
  const result = await addComment(postId, input.value);
  if (!result.success) { if (result.needLogin) location.href = 'login.html'; else alert(result.error); return; }
  input.value = '';
  const box = document.getElementById('comments-' + postId);
  box.querySelector('.comments-list').innerHTML = renderComments(result.comments);
  const btn = document.querySelector(`#card-${postId} .comment-btn span`);
  if (btn) btn.textContent = result.comments.length;
  updateNavAuthUI();
}

async function handleDeletePost(postId) {
  if (!confirm('確定要刪除這篇文章嗎？')) return;
  const result = await deletePost(postId);
  if (result.success) {
    const card = document.getElementById('card-' + postId);
    if (card) { card.style.opacity = '0'; setTimeout(() => card.remove(), 300); }
  } else alert(result.error);
}

const AVATAR_GRADIENTS = [
  '135deg,#7fc241,#2da9ff',
  '135deg,#ff6b9d,#ffa94d',
  '135deg,#845ef7,#339af0',
  '135deg,#f76707,#ffd43b',
  '135deg,#2da9ff,#7fc241',
];

function avatarGradient(authorId) {
  const idx = (authorId || '').split('').reduce((s, c) => s + c.charCodeAt(0), 0) % AVATAR_GRADIENTS.length;
  return AVATAR_GRADIENTS[idx];
}

function renderSocialCards(posts, container, emptyMsg) {
  if (!container) return;
  emptyMsg = emptyMsg || '目前沒有文章';
  if (!posts || posts.length === 0) {
    container.innerHTML = `<p class="empty-msg">${emptyMsg}</p>`;
    return;
  }
  const user = getCurrentUser();
  container.innerHTML = posts.map(post => {
    const bookmarked = user && (post.bookmarkedBy || []).includes(user.id);
    const liked      = user && (post.likedBy || []).includes(user.id);
    const canDelete  = user && (user.id === post.authorId || user.role === 'admin');
    const likeCount  = (post.likedBy || []).length;
    const comments   = post.comments || [];
    const avatarLetter = (post.authorName || '?')[0].toUpperCase();
    const audioBlock = post.audioUrl ? `
      <div class="social-audio">
        <div class="social-audio-label">🔊 聆聽牠的聲音</div>
        <audio controls preload="none"><source src="${esc(post.audioUrl)}" type="audio/mpeg"></audio>
      </div>` : '';
    return `
      <div class="social-card" id="card-${post.id}">
        <div class="social-card-header">
          <div class="social-avatar" style="background:linear-gradient(${avatarGradient(post.authorId)})">${avatarLetter}</div>
          <div class="social-author-info">
            <a href="profile.html?id=${post.authorId}" class="social-author-name">${esc(post.authorName)}</a>
            <div class="social-date">${formatDate(post.date)}</div>
          </div>
          ${canDelete ? `<button class="del-btn" onclick="handleDeletePost('${post.id}')" title="刪除" style="margin-left:auto">✕</button>` : ''}
        </div>
        ${post.imageUrl ? `
          <a href="post.html?id=${post.id}" class="social-card-img-link" style="position:relative;display:block">
            <div class="social-card-img" style="${imageStyle(post)}" onerror="imageFallback(this)"></div>
            ${post.pinned ? `<span class="pin-badge">📌 置頂</span>` : ''}
            ${post.status === 'pending' ? `<span class="pending-badge">⏳ 待審核</span>` : ''}
          </a>` : ''}
        <div class="social-card-body">
          ${post.animalName ? `<div class="social-animal-tag">${esc(post.animalName)}</div>` : ''}
          <a href="post.html?id=${post.id}" class="social-title-link">
            <div class="social-card-title">${esc(post.title)}</div>
          </a>
          <p class="social-card-text">${esc((post.content || '').replace(/\n/g, ' ').slice(0, 72))}…</p>
        </div>
        ${audioBlock}
        <div class="social-card-actions">
          <button class="like-btn ${liked ? 'like-active' : ''}" onclick="handleLike('${post.id}', this)" title="按讚">♥ <span>${likeCount}</span></button>
          <button class="comment-btn" onclick="toggleComments('${post.id}')" title="留言">💬 <span>${comments.length}</span></button>
          <button class="bm-btn ${bookmarked ? 'bm-active' : ''}" onclick="handleBookmark('${post.id}', this)" title="${bookmarked ? '取消收藏' : '加入收藏'}">${bookmarked ? '★' : '☆'}</button>
          ${user && user.role === 'admin' ? `<button class="pin-btn ${post.pinned ? 'pin-active' : ''}" onclick="handlePinPost('${post.id}', this)" title="${post.pinned ? '取消置頂' : '置頂'}">📌</button>` : ''}
          ${canDelete ? `<button class="del-btn" onclick="handleDeletePost('${post.id}')" title="刪除">✕</button>` : ''}
        </div>
        <div class="comments-box" id="comments-${post.id}" style="display:none">
          <div class="comments-list">${renderComments(comments)}</div>
          <div class="comment-form">
            <input type="text" id="comment-input-${post.id}" placeholder="留下你的觀察或提問…">
            <button onclick="handleAddComment('${post.id}')">送出</button>
          </div>
        </div>
      </div>`;
  }).join('');
  document.querySelectorAll('.social-card-img').forEach(el => {
    const bg = el.style.backgroundImage;
    if (!bg || bg === 'none') return;
    const url = bg.slice(5, -2);
    const img = new Image();
    img.onerror = () => imageFallback(el);
    img.src = url;
  });
}

function filterPosts(posts, keyword) {
  const q = (keyword || '').trim().toLowerCase();
  if (!q) return posts;
  return posts.filter(p => [p.title, p.animalName, p.content, p.authorName].join(' ').toLowerCase().includes(q));
}

function renderSearchBox(containerId, posts, renderFn) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `<div class="search-panel"><input id="post-search" type="search" placeholder="搜尋標題、動物名稱、內文或作者…"><button onclick="document.getElementById('post-search').value=''; document.getElementById('post-search').dispatchEvent(new Event('input'))">清除</button></div>`;
  const input = document.getElementById('post-search');
  input.addEventListener('input', () => renderFn(filterPosts(posts, input.value)));
}


async function pinPost(postId) {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') return { success: false };
  const post = findPost(postId);
  if (!post) return { success: false };
  post.pinned = !post.pinned;
  saveStore(store);
  return { success: true, pinned: post.pinned };
}

async function approvePost(postId) {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') return { success: false };
  const post = findPost(postId);
  if (!post) return { success: false };
  post.status = 'published';
  addNotification(`管理員核准了文章：「${post.title}」`);
  saveStore(store);
  return { success: true };
}

async function setAnnouncement(text) {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') return { success: false };
  store.announcement = (text || '').trim();
  saveStore(store);
  renderAnnouncementBar();
  return { success: true };
}

function renderAnnouncementBar() {
  let bar = document.getElementById('announcement-bar');
  const ann = store.announcement;
  if (!ann) { if (bar) bar.remove(); return; }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'announcement-bar';
    const topDark = document.querySelector('.top-dark');
    if (topDark) topDark.insertAdjacentElement('afterend', bar);
    else return;
  }
  bar.className = 'announcement-bar';
  bar.innerHTML = `<span class="ann-icon">📢</span><span class="ann-text">${esc(ann)}</span><button class="ann-close" onclick="document.getElementById('announcement-bar').style.display='none'" title="關閉">✕</button>`;
}

async function handlePinPost(postId, btn) {
  const result = await pinPost(postId);
  if (!result.success) return;
  btn.classList.toggle('pin-active', result.pinned);
  btn.title = result.pinned ? '取消置頂' : '置頂';
  const card = document.getElementById('card-' + postId);
  if (card) {
    const existing = card.querySelector('.pin-badge');
    if (result.pinned && !existing) {
      const imgEl = card.querySelector('.dyn-card-img, .social-card-img');
      if (imgEl) imgEl.insertAdjacentHTML('beforeend', '<span class="pin-badge">📌 置頂</span>');
    } else if (!result.pinned && existing) {
      existing.remove();
    }
  }
}

function resetDemoData() {
  if (!confirm('要重置 Demo 資料嗎？所有新增文章、留言與登入狀態會回到初始值。')) return;
  localStorage.removeItem(STORE_KEY);
  location.reload();
}
