// Data
const questions = [
  {
    "id": "Q1",
    "question": "可以除塵蟎嗎？",
    "category": "effects",
    "tags": [
      "除塵蟎",
      "過敏",
      "黴菌",
      "間接效果"
    ],
    "simplified_answer": "我們不能直接殺死塵蟎（那是殺蟲劑做的事），但是我們可以把塵蟎的「便當」搶走！塵蟎最愛吃黴菌，我們的機器可以讓家裡不長黴菌，塵蟎沒東西吃、餓肚子，數量自然就變少了。",
    "professional_answer": "我們無法直接殺滅塵蟎，因為塵蟎是昆蟲而非微生物。但 Wetop 可藉由分解環境中的黴菌孢子，來**斷絕塵蟎的食物鏈**。當塵蟎缺乏足夠的食物來源時，其繁殖速度會受到抑制，進而間接達到減少塵蟎數量的效果。",
    "answer": "不能直接殺滅塵蟎，但能間接減少塵蟎數量。"
  },
  {
    "id": "Q2",
    "question": "對過敏問題有改善嗎？",
    "category": "effects",
    "tags": [
      "過敏",
      "健康",
      "過敏原",
      "改善症狀"
    ],
    "relatedQuestions": [
      "Q1",
      "Q3"
    ],
    "simplified_answer": "雖然我們的機器不是藥，不能保證能治好過敏，但是很多有過敏問題的客人跟我們說，自從 24 小時開著機器，搭配醫生建議，打噴嚏、皮膚癢的情況真的改善很多。因為機器能幫忙把空氣中和家裡角落那些會讓你過敏的髒東西分解掉。",
    "professional_answer": "過敏成因複雜，需多方面配合。本產品非醫療器材，無法提供治療保證。然而，根據台灣過敏協會的建議，減少過敏原接觸是重要一環。許多實際案例顯示，在配合醫師處方的前提下，24 小時連續使用 Wetop 設備，能有效降解環境中的過敏原（如黴菌、VOCs），確實能顯著改善因此造成的許多過敏症狀。",
    "answer": "無法治療過敏，但能顯著改善過敏症狀。"
  },
  {
    "id": "Q3",
    "question": "對失眠問題有改善嗎？",
    "category": "effects",
    "tags": [
      "失眠",
      "睡眠品質",
      "健康",
      "環境改善"
    ],
    "relatedQuestions": [
      "Q2"
    ],
    "simplified_answer": "睡不好的原因很多，機器本身不能治療失眠。不過，很多客人告訴我們，自從用了我們的機器，家裡空氣變好、沒異味，整個環境變得很舒服，人也比較放鬆，晚上確實變得比較好睡，睡眠品質也提升了。",
    "professional_answer": "失眠原因眾多，常與自律神經失調有關。本產品非醫療器材，無法保證療效。但同樣地，許多使用者案例回饋，在配合醫師的治療方案下，連續使用Wetop 創造一個潔淨、低污染的休憩環境，有助於身心放鬆，確實對改善睡眠品質（如入睡困難、淺眠、早醒）有正面幫助。",
    "answer": "無法治療失眠，但能改善睡眠品質。"
  },
  {
    "id": "Q4",
    "question": "在廚房使用有什麼效能？",
    "category": "effects",
    "tags": [
      "廚房",
      "油煙",
      "除異味",
      "表面清潔"
    ],
    "simplified_answer": "效果超好！就算抽油煙機再強，廚房炒完菜還是會有油煙味。我們的機器可以主動把飄在空氣中的油煙和臭味分解掉，連牆壁、櫃子上黏黏的油漬也會慢慢被分解。讓廚房不再油膩膩、臭烘烘，對煮飯的人和全家人的健康都很好。",
    "professional_answer": "效能顯著。一般抽油煙機無法完全捕捉烹飪油煙，導致約 20% 的油煙逸散至室內。Wetop 具備即時淨化空氣與物體表面的能力，可主動分解空氣中的油煙分子與異味，並降解附著在牆面、廚具上的油漬，減少油膩感與異味累積，進而保護家人的呼吸健康。",
    "answer": "效能顯著，能分解油煙和異味。"
  },
  {
    "id": "Q5",
    "question": "對於驅蟲（蟑螂、螞蟻）有什麼效能？",
    "category": "effects",
    "tags": [
      "驅蟲",
      "蟑螂",
      "螞蟻",
      "除異味"
    ],
    "relatedQuestions": [
      "Q4"
    ],
    "simplified_answer": "有間接的趕走牠們的效果。蟑螂、螞蟻都是「聞香而來」的。我們的機器可以把廚房裡那些油油臭臭的味道分解掉，讓牠們聞不到食物的味道。當牠們在你家一直找不到東西吃，自然就會覺得「這裡沒搞頭」，然後就搬家了。",
    "professional_answer": "具備間接的驅離效果。昆蟲主要透過嗅覺來尋找食物。廚房表面累積的油漬在微生物作用下會產生異味，吸引昆蟲。Wetop 能持續分解這些油漬與微生物，消除異味來源。當昆蟲在環境中無法再輕易透過嗅覺發現食物殘渣或氣味時，它們便會失去覓食的導引，自然會考慮遷移至他處。",
    "answer": "有間接驅離效果。"
  },
  {
    "id": "Q6",
    "question": "Wetop 環境淨化器的原理就是光觸媒嗎？",
    "category": "technology",
    "tags": [
      "光觸媒",
      "AOP",
      "技術原理",
      "淨化因子"
    ],
    "simplified_answer": "不是。光觸媒只是我們技術的一部分。您可以想像我們的機器是一個多功能的「空氣淨化廚房」。光觸媒是其中一個爐子，但我們還有「光解」和「離子化」等其他更厲害的爐子同時開火。這樣就能做出更有效、更全面的「淨化因子」，主動跑到家裡各個角落去分解髒污，比單純的光觸媒厲害很多。",
    "professional_answer": "Wetop 環境淨化器採用的並非單純的光觸媒技術，而是一種複合式高階氧化技術 (Advanced Oxidation Process, AOP)。產品內部整合了**光解反應*\n*、**離子化反應**及**光催化反應**三種反應機制。\n\n具體原理如下：反應腔體內的寬頻譜紫外線燈管（波長小於 200 nm）照射空氣中的水氣與氧氣，將其離子化，產生多種高活性淨化因子，包含過氧化氫(H₂O₂)、水合氫離子 (H₃O⁺)、氫氧根離子 (OH⁻)、超氧離子 (O₂⁻) 及臭氧(O₃) 等。這些淨化因子被主動釋放到環境中，直接與空氣及物體表面的污染物發生化學反應，實現即時淨化。\n\n相比之下，光觸媒只是其中一個環節。我們的反應腔設計能創造連續不間斷的反應過程，整體淨化效率遠高於單純的光觸媒技術。",
    "answer": "不是。光觸媒只是我們技術的一部分。"
  },
  {
    "id": "Q7",
    "question": "Wetop 環境淨化器運作時產生的味道是什麼？",
    "category": "technology",
    "tags": [
      "味道",
      "臭氧",
      "淨化因子",
      "正常現象"
    ],
    "relatedQuestions": [
      "Q6",
      "Q8"
    ],
    "simplified_answer": "這不是單一的味道，而是很多種「乾淨空氣分子」混合在一起的味道，聞起來有點像下完大雨後，森林裡那種很清新的空氣味。我們的鼻子很靈敏，所以就算只有一點點，也能聞到。\n\n不過，這個味道會隨著環境變化而改變。如果您用久了，家裡變乾淨了，味道就會變淡，甚至聞不到。這不代表機器壞了，而是環境已經被淨化了。最簡單的驗證方式，就是把機器移到一個有味道的房間，您很快就會聞到它的「工作味道」。",
    "professional_answer": "設備產生的氣味是多種淨化因子的複合味道，主要成分包含過氧化氫(H₂O₂)、水合氫離子 (H₃O⁺)、氫氧根離子 (OH⁻)、超氧離子 (O₂⁻) 及臭氧(O₃) 等。此味道並非純粹的臭氧味，其氣味特徵與雨後森林的清新空氣相似。\n\n需要特別說明的是，嗅覺感知是非常複雜的。在實際居家環境中，淨化因子從反應腔產生後，會持續與環境污染物碰撞反應，過程中產生的中間產物難以預測。因此，不應將出風口的氣味作為產品品質的判斷標準。建議使用澱粉碘化鉀試紙（沾水放在出風口）來判斷產品是否正常運作，藉由顏色變化的時間來確認。",
    "answer": "是多種淨化因子的複合味道，類似雨後森林的清新空氣。"
  },
  {
    "id": "Q8",
    "question": "臭氧濃度安全嗎？",
    "category": "safety",
    "tags": [
      "臭氧",
      "安全標準",
      "FDA",
      "EPA"
    ],
    "relatedQuestions": [
      "Q7",
      "Q24"
    ],
    "simplified_answer": "絕對安全！我們的機器產生的臭氧非常非常少，遠低於國際安全標準。這個濃度就像是大自然森林裡的濃度一樣，對人體完全無害，甚至比很多影印機運作時產生的臭氧還低。我們有通過美國最嚴格的檢驗，您可以放心 24 小時開著。",
    "professional_answer": "絕對符合安全標準。Wetop 產品產生的臭氧濃度極低（< 0.05 ppm），遠低於美國 FDA (0.05 ppm) 及 OSHA (0.1 ppm) 的室內安全規範。\n\n我們的技術核心並非依賴高濃度臭氧殺菌，而是利用複合淨化因子。事實上，我們通過了美國加州空氣資源局 (CARB) 的嚴格認證，該認證專門針對空氣淨化設備的臭氧排放進行限制，證明我們的產品在有人在場的情況下長期使用是完全安全的。",
    "answer": "絕對安全，遠低於國際標準，通過嚴格認證。"
  },
  {
    "id": "Q9",
    "question": "長時間使用對人體有害嗎？",
    "category": "safety",
    "tags": [
      "長期使用",
      "安全",
      "人機共存",
      "無害"
    ],
    "relatedQuestions": [
      "Q8",
      "Q24"
    ],
    "simplified_answer": "完全不會！我們的機器設計就是讓您「人機共存」的，也就是人在旁邊也可以一直開著。它產生的淨化因子對人體細胞沒有傷害，反而能幫您把環境變乾淨，減少生病的機會。就像在森林裡呼吸新鮮空氣一樣，對身體只有好處沒有壞處。",
    "professional_answer": "無害且有益。Wetop 的設計初衷即為**人機共存**。我們產生的淨化因子濃度經過精密調控，針對的是單細胞微生物（如細菌、病毒）及化學污染物，對於多細胞的人體組織不會產生負面影響。\n\n相反地，長期使用能持續降低環境中的病原體與過敏原濃度，減少呼吸道感染與過敏反應的風險，對人體健康具有積極的保護作用。",
    "answer": "無害且有益，設計為人機共存，保護呼吸健康。"
  },
  {
    "id": "Q10",
    "question": "Wetop 與其他大廠的水離子、負離子技術有什麼功能差異？",
    "category": "technology",
    "tags": [
      "技術比較",
      "負離子",
      "作用範圍",
      "壽命"
    ],
    "relatedQuestions": [
      "Q6",
      "Q15",
      "Q22"
    ],
    "simplified_answer": "別家的技術像是「近戰兵」，只能處理機器旁邊一小圈的空氣。我們的技術像是派出「空降部隊」，吹出來的「淨化兵」可以活比較久（半小時以上），能飄到房間的每個角落，連牆壁、沙發、窗簾上的壞東西都能處理。攻擊範圍更大、更全面，這就是最大的不同。",
    "professional_answer": "主要差異在於**作用壽命**與**作用範圍**。\n\n其他廠商的離子技術產生的活性離子壽命極短（通常小於 1 秒），因此淨化範圍僅限於機器周邊的極小空間。Wetop 技術產生的淨化因子中，包含了分子態的過氧化氫 (H₂O₂) 與臭氧 (O₃)，其半衰期可達數十分鐘，使其具備擴散至整個空間的能力，能同時對**空氣**與**物體表面**進行即時淨化。\n\n此外，我們的反應器內還包含光解及觸媒氧化反應，整體淨化效率更為全面。\n\n市面上許多廠商創新了許多技術名詞，但根本上仍可分為兩類：被動式（濾網攔截，如 HEPA、活性碳）與主動式（化學分解，如負離子、臭氧）。Wetop的獨特之處在於能同時淨化空氣與物體表面，這是既有空氣清淨機無法做到的。",
    "answer": "最大差異在於作用壽命與作用範圍。"
  },
  {
    "id": "Q11",
    "question": "實際使用時，為何去除污染物的效率跟實驗室數據有差異？",
    "category": "technology",
    "tags": [
      "實驗室數據",
      "實際效果",
      "變數",
      "期望管理"
    ],
    "simplified_answer": "實驗室是把機器關在一個完全密封、沒有人、污染固定的完美小房間裡測的。但你家裡隨時有人在走動、呼吸，窗戶也不是完全密封，髒東西也一直跑出來，情況複雜多了。所以實際效果跟實驗室數據有差是正常的，沒有任何一家敢保證在你家能做到跟實驗室一模一樣。",
    "professional_answer": "實驗室數據是在理想化條件下測得的，而實際使用環境存在三大變數：\n\n1. **空間密閉性**：實際空間並非完全密閉 2. **污染源複雜度**：家中污染物的種類與濃度是動態變化的 3. **人員活動**：人的呼吸與活動本身就是一個持續的污染源由於無法確認這三點與實驗室的差異，任何廠商都無法具體保證在多少時間內能完全去除固定空間的所有污染物。",
    "answer": "實驗室是理想條件，實際環境有三大變數。"
  },
  {
    "id": "Q12",
    "question": "燈管壽命多長？如何更換？",
    "category": "usage",
    "tags": [
      "燈管",
      "壽命",
      "耗材",
      "更換"
    ],
    "simplified_answer": "我們的燈管很耐用，如果 24 小時都不關機，可以用大概兩年半（約\n25,000 小時）。更換也很簡單，就像換家裡的燈泡一樣，把舊的拔下來，新的插上去就好了，不需要請師傅來，自己就能輕鬆搞定。",
    "professional_answer": "Wetop 採用的特殊規格紫外線燈管，設計壽命長達 **25,000 小時**。若以 24 小時連續運轉計算，約可使用 **2.5 至 3 年**。\n\n更換方式採模組化設計，用戶無需特殊工具即可自行更換。當發現設備運作指示燈異常或已達建議更換年限時，購買原廠替換燈管依說明書步驟更換即可，維護成本低且便利。",
    "answer": "壽命約 2.5 年（24小時開），可自行更換。"
  },
  {
    "id": "Q13",
    "question": "需要清洗濾網嗎？",
    "category": "usage",
    "tags": [
      "濾網",
      "免耗材",
      "維護",
      "清洗"
    ],
    "simplified_answer": "不用！這就是我們最方便的地方。我們沒有那種需要一直換、一直洗的濾網。我們只有一個簡單的防塵網，大概幾個月看一次，如果有灰塵，用吸塵器吸一吸，或者水沖一下晾乾裝回去就好了，完全不用花錢買耗材，省錢又省事。",
    "professional_answer": "不需要清洗傳統意義上的 HEPA 濾網，因為 Wetop 是無濾網耗材設計。\n\n設備僅配置簡易的**初效防塵網**，用於阻擋大型灰塵進入機體。建議每 3 個月檢查一次，若有積塵，使用吸塵器清潔或水洗晾乾後裝回即可。這種設計大幅降低了用戶的維護負擔與後續耗材成本。",
    "answer": "免更換濾網，僅需定期清潔防塵網。"
  },
  {
    "id": "Q14",
    "question": "耗電量大嗎？",
    "category": "usage",
    "tags": [
      "耗電",
      "省電",
      "電費",
      "功率"
    ],
    "simplified_answer": "超級省電！我們的機器功率很低，就算你 24 小時開著，一個月下來的電費大概只要幾十塊錢，跟一顆燈泡差不多。所以千萬不要為了省電而關機，一直開著反而最划算，因為健康無價！",
    "professional_answer": "極低。Wetop 設備的運作功率僅約 **10-15 瓦**（視型號而定）。\n\n換算下來，24 小時連續運轉一個月的耗電量僅約 **7-10 度電**。以台灣平均電價計算，每月電費僅需銅板價。相較於其提供的全天候防護效益，其能源效率極高，非常適合長期開啟使用。",
    "answer": "極省電，24 小時開機每月電費僅銅板價。"
  },
  {
    "id": "Q15",
    "question": "傳統淨化器去除顆粒物時也把微生物去除了，為何還需要 Wetop？",
    "category": "technology",
    "tags": [
      "技術比較",
      "傳統清淨機",
      "二次污染",
      "主動式"
    ],
    "relatedQuestions": [
      "Q10",
      "Q22"
    ],
    "simplified_answer": "傳統清淨機有兩個大問題：第一，它只管空氣，不管牆壁、桌子上的細菌。\n\n第二，它只是把細菌「關」在濾網上，沒有殺死牠們，濾網反而變成細菌的「豪華監獄」，住久了還會生更多細菌！我們的機器是直接派兵出去把各個角落的細菌「就地正法」，而且沒有濾網，沒有二次污染的問題。",
    "professional_answer": "傳統濾網式清淨機有兩大局限：\n\n1. **作用範圍**：它只能處理被動吸入的空氣，對於附著在牆面、天花板、傢俱或地板上的微生物完全無效。 2. **二次污染**：被攔截在濾網上的微生物並未被殺滅，它們會在溫暖潮濕的濾網上繼續孳生，可能發展成新的污染源。\n\nWetop 的主動式淨化能彌補這兩點，做到無死角的即時抑菌，並避免二次污染風險。",
    "answer": "傳統清淨機有兩大局限：範圍有限、易造成二次污染。"
  },
  {
    "id": "Q16",
    "question": "為什麼只宣稱對二、三手菸有效？對一手菸呢？",
    "category": "effects",
    "tags": [
      "二手菸",
      "三手菸",
      "除異味",
      "表面清潔"
    ],
    "simplified_answer": "因為沒有任何一台家用機器可以跟得上香菸燃燒時噴出大量毒氣的速度，所以我們誠實地說，最好的方法還是不要在室內抽菸。我們的強項是處理「後續災難」：抽完菸後，飄在空氣中的「二手菸」和黏在沙發、牆壁上的「三手菸」，我們的機器都能主動把它們分解掉，效果比傳統的機器好非常多。",
    "professional_answer": "一手菸是正在燃燒的香菸，其瞬間產生的污染物濃度極高，包含四千多種化合物。任何家用淨化設備都難以在吸菸的當下完全處理。最佳方式仍是戒菸或在戶外通風處吸菸。\n\n我們的技術強項在於處理後續問題：主動分解飄散在空氣中的**二手菸**，以及殘留在衣物、建材表面的**三手菸**污染物。這種即時且全面的淨化能力，是傳統吸附型清淨機難以企及的。",
    "answer": "一手菸濃度太高，無法即時處理；二、三手菸是我們的強項。"
  },
  {
    "id": "Q17",
    "question": "使用時需要關窗嗎？",
    "category": "usage",
    "tags": [
      "開窗",
      "通風",
      "使用情境",
      "效率"
    ],
    "simplified_answer": "不用刻意關窗，正常通風就好。當然，如果你家外面空氣很髒（比如有工地、大馬路），關窗效果會比較好。但我們的機器是主動去分解髒污，所以就算開著窗戶，它還是會持續工作，保護你家裡的空氣。",
    "professional_answer": "不強制關窗。Wetop 的主動式淨化技術能適應通風環境。\n\n然而，若室外空氣品質極差（如霧霾、鄰近污染源），建議適度關閉門窗以減少外部污染物持續入侵，能提升室內的淨化效率。在一般情況下，保持適當通風有助於空氣對流，讓淨化因子擴散得更均勻，反而有助於整體淨化效果。",
    "answer": "不強制關窗，適度通風有助淨化因子擴散。"
  },
  {
    "id": "Q18",
    "question": "機器擺放位置有講究嗎？",
    "category": "usage",
    "tags": [
      "擺放位置",
      "安裝",
      "氣流",
      "高處"
    ],
    "simplified_answer": "有的！記得一個口訣：「放高不放低，放通風不放死角」。\n\n最好放在比較高的地方（比如櫃子上），因為我們的淨化因子比空氣重一點點，從高處吹下來效果最好。而且要放在空氣流通的地方，讓風幫忙把淨化因子帶到房間的每個角落。千萬不要塞在牆角或被東西擋住喔！",
    "professional_answer": "建議遵循以下原則以達最佳效能：\n\n1. **高度**：建議放置於**高處**（如櫃頂、層架），因為淨化因子略重於空氣，由上而下擴散覆蓋率最佳。 2. **氣流**：放置於**空氣對流良好處**（如冷氣出風口對面或風扇附近），利用氣流將淨化因子帶至空間各角落。 3. **避免遮擋**：出風口前方應保留空間，避免阻擋淨化因子釋放。",
    "answer": "建議放高處且通風良好處，效果最佳。"
  },
  {
    "id": "Q19",
    "question": "用戶要如何直觀感受到與其他空氣淨化器的差異？",
    "category": "technology",
    "tags": [
      "體驗測試",
      "異味去除",
      "表面清潔",
      "差異化"
    ],
    "relatedQuestions": [
      "Q16",
      "Q4"
    ],
    "simplified_answer": "很簡單，你可以自己做實驗！找個有味道的地方，比如廁所、鞋櫃，或者剛吃完火鍋的房間，把機器放進去，很快你就會發現味道不見了。或者，家裡如果有那種陳年菸味、霉味，用一段時間你也會發現味道明顯變淡。這就是我們跟別家最大的不同：我們不只清空氣，連牆壁、傢俱上的味道都能清。",
    "professional_answer": "我們的差異化優勢在於能**同時淨化空氣與物體表面**，並達到**即時去味與滅活微生物**的效果。用戶可透過以下方式直觀感受：\n\n- **表面污染物測試**：針對三手菸、霉味及甲醛等附著於物體表面的污染物，進行前後對比，能明顯感受其去除效能 - **異味去除測試**：將設備放置於有異味的空間（如鞋櫃、廁所），能快速感受其優異的除味能力我們的技術與產品在美國是公開販售，其安全性遵循 EPA 相關規範，這本身就是一種保障。",
    "answer": "透過表面污染物與異味去除測試，能明顯感受差異。"
  },
  {
    "id": "Q20",
    "question": "產品保固多久？",
    "category": "usage",
    "tags": [
      "保固",
      "售後",
      "維修"
    ],
    "simplified_answer": "我們提供全機一年保固。在這一年內，只要不是人為摔壞或泡水，機器有問題我們都會負責修好或換新。而且我們的機器很耐用，正常使用下可以用很久，您可以放心。",
    "professional_answer": "Wetop 提供**全機一年保固**服務（耗材如燈管除外）。\n\n在正常使用狀況下發生故障，我們提供免費維修或更換服務。詳細保固條款請參閱產品說明書或官網公告。我們致力於提供完善的售後支持，確保用戶的長期使用權益。",
    "answer": "全機一年保固（耗材除外）。"
  },
  {
    "id": "Q21",
    "question": "為什麼沒有 CADR 和 CCM 值的測試資料？",
    "category": "technology",
    "tags": [
      "CADR",
      "CCM",
      "標準不適用",
      "主動式"
    ],
    "simplified_answer": "CADR 值是給傳統「濾網式」清淨機在比的，看誰吸得快、濾得乾淨。但我們根本不是同一種東西！我們是主動派「淨化兵」出去外面分解髒污，不是靠濾網吸。拿 CADR 值來測我們，就像叫一個籃球員去考游泳一樣，標準完全不適用。所以我們不提供這個數值，因為它根本無法說明我們的真正實力。",
    "professional_answer": "CADR（潔淨空氣輸出率）與 CCM（累計淨化量）是針對「被動式」空氣清淨機（如濾網型）所設計的效能指標，其核心是評估設備透過**換氣過濾**來去除顆粒物的能力與壽命。\n\nWetop 屬於「主動式」環境淨化器，原理是釋放淨化因子來**化學分解**污染物，而非物理攔截。此作用機制無法透過 CADR 標準來衡量。因此，我們不強調此類指標，因為它無法反映我們在抑菌、去味及物體表面淨化方面的核心優勢。",
    "answer": "CADR 和 CCM 是為濾網式清淨機設計的標準，不適用於我們。"
  },
  {
    "id": "Q22",
    "question": "Wetop 產品最大的優點和缺點是什麼？",
    "category": "technology",
    "tags": [
      "優缺點",
      "防疫",
      "無形效果",
      "信任"
    ],
    "relatedQuestions": [
      "Q10",
      "Q15"
    ],
    "simplified_answer": "**優點**：最強的優點就是「殺菌防疫零死角」。它可以殺死空氣裡和黏在物體上的細菌病毒，這是別家做不到的，而且我們有科學報告和實際案例可以證明。\n\n**缺點**：最大的缺點就是「你看不到它有多厲害」。殺菌、分解甲醛都是你看不到的過程，不像濾網用髒了可以拿出來給你看。所以需要你親身體驗、相信科學，比較難像賣濾網那樣直接證明給你看。",
    "professional_answer": "**優點**：針對微生物的**即時滅活防疫**，具備無可取代的功效。是市面上少數能同時對空氣與物體表面作用，並能提出相關學術論文與實戰案例（如院內感染防治）佐證的技術。\n\n**缺點**：**即時滅活微生物的效果難以被使用者直觀證明**。不像濾網髒了可以看見，我們的效果是無形的，需要時間與信心，在市場推廣上需要更多的溝通與教育成本。",
    "answer": "優點：無可取代的即時防疫功效。缺點：效果難以直觀證明。"
  },
  {
    "id": "Q23",
    "question": "如何判斷機器是否正常運作？",
    "category": "usage",
    "tags": [
      "故障排除",
      "指示燈",
      "檢查"
    ],
    "simplified_answer": "很簡單，看兩個地方：\n\n1. **看燈**：機器上的指示燈有亮，代表有通電。\n\n2. **看光**：從出風口往裡面看（不要直視太久），如果有看到藍藍的光，代表裡面的核心燈管有在工作。\n\n只要這兩個都正常，機器就在幫您殺菌除臭囉！",
    "professional_answer": "可透過以下方式確認：\n\n1. **電源指示燈**：確認機身電源燈號是否亮起。 2. **反應腔藍光**：透過出風口或檢視窗觀察，若能看見內部透出**藍色光芒**，代表紫外線燈管正常運作中（請勿長時間直視）。\n\n若燈號亮但無藍光，可能是燈管故障；若皆無反應，請檢查電源連接或聯繫客服。",
    "answer": "檢查電源燈是否亮起，及內部是否有藍光。"
  },
  {
    "id": "Q24",
    "question": "產品有通過哪些安全認證？",
    "category": "safety",
    "tags": [
      "認證",
      "EPA",
      "CARB",
      "CE",
      "FCC"
    ],
    "relatedQuestions": [
      "Q8"
    ],
    "simplified_answer": "我們拿了很多國際級的「身分證」！包括美國環保署 (EPA) 的註冊認證、最嚴格的加州空氣資源局 (CARB) 零臭氧認證，還有歐盟的 CE 安全認證、美國 FCC 電磁波認證等等。這些都是國際上公認最難拿到的認證，證明我們的產品在安全性和品質上都是世界級的。",
    "professional_answer": "Wetop 擁有多項國際權威認證，確保產品的安全性與合規性：\n\n1. **美國 EPA 註冊**：符合美國環境保護署對殺菌設備的規範 (Est. No.\n99570-CH-1) 2. **加州 CARB 認證**：通過全球最嚴格的臭氧排放標準，證明低排放安全 3. **歐盟 CE 認證**：符合歐盟安全、健康與環保要求 4. **美國 FCC 認證**：符合電磁干擾規範 5. **第三方實驗室報告**：多項針對細菌、病毒的去除率測試報告這些認證構成了我們產品安全性的堅實基礎。",
    "answer": "擁有美國 EPA、加州 CARB、歐盟 CE 及美國 FCC 等多項權威認證。"
  },
  {
    "id": "Q25",
    "question": "家中有孕婦、嬰兒或寵物可以使用嗎？",
    "category": "safety",
    "tags": [
      "孕婦",
      "嬰兒",
      "寵物",
      "安全",
      "敏感族群"
    ],
    "relatedQuestions": [
      "Q9"
    ],
    "simplified_answer": "當然可以，而且更應該用！孕婦、寶寶和寵物的呼吸道比較敏感，抵抗力也比較弱，更容易受到細菌、髒空氣的傷害。我們的機器可以幫他們把環境弄乾淨，減少過敏和生病的機會，是保護他們最好的隱形防護罩。",
    "professional_answer": "可以，且強烈建議使用。孕婦、嬰幼兒及寵物屬於免疫力較低或呼吸道較敏感的族群，更容易受到室內空氣污染（如甲醛、細菌、黴菌）的危害。\n\nWetop 能主動淨化環境，降低這些風險因子，且經證實對人體及動物無害。為這些敏感族群創造一個低菌、低毒的潔淨生活空間，是我們產品的重要價值所在。",
    "answer": "可以，且強烈建議使用，保護敏感族群。"
  },
  {
    "id": "Q26",
    "question": "適用坪數是多少？",
    "category": "specs",
    "tags": [
      "坪數",
      "選型",
      "覆蓋範圍"
    ],
    "simplified_answer": "這要看您買的是哪一款。我們有不同大小的機器，分別適合小房間、客廳或大辦公室。一般來說，一台機器大概可以管 10 到 30 坪的空間。如果您家比較大，或者隔間比較多，建議多放幾台，或者把機器放在空氣流通的地方，效果會比較好。",
    "professional_answer": "適用坪數視具體型號而定，一般家用機型覆蓋範圍約在 **10 至 30 坪**之間。\n\n但需注意，實際有效範圍受**空間隔間**與**氣流狀況**影響較大。由於淨化因子需要藉由空氣擴散，若空間有多個封閉隔間，建議每個獨立空間配置一台，或搭配循環扇使用，以確保淨化無死角。",
    "answer": "視型號而定，一般約 10-30 坪，建議考量隔間。"
  },
  {
    "id": "Q27",
    "question": "電壓是 110V 還是 220V？",
    "category": "specs",
    "tags": [
      "電壓",
      "規格",
      "通用"
    ],
    "simplified_answer": "我們的機器是設計成「全電壓」的，也就是 110V 和 220V 都可以插，不用擔心插錯孔會燒掉。不管您是在台灣、美國還是帶去國外用，只要插頭形狀對了（或用轉接頭），都可以直接用。",
    "professional_answer": "Wetop 產品採用**全電壓設計 (100V-240V)**。\n\n這意味著它能自動適應全球大多數國家的電壓標準，無需額外的變壓器。無論是台灣的 110V 或其他地區的 220V 插座，皆可直接插電使用，提升了產品的通用性與便利性。",
    "answer": "全電壓設計 (100V-240V)，全球通用。"
  },
  {
    "id": "Q28",
    "question": "產品產地是哪裡？",
    "category": "specs",
    "tags": [
      "產地",
      "製造",
      "品質"
    ],
    "simplified_answer": "我們的核心技術源自美國，產品是在台灣製造組裝的（Made in Taiwan）。\n\n我們堅持在台灣生產，就是為了嚴格把關品質，讓大家用得安心。",
    "professional_answer": "Wetop 產品的核心技術源自美國，而整機的**製造與組裝皆在台灣完成**。\n\n我們結合了美國的先進環保科技與台灣精良的製造工藝，確保每一台出廠的設備都符合最高的品質標準。",
    "answer": "核心技術源自美國，台灣製造 (MIT)。"
  },
  {
    "id": "Q29",
    "question": "有定時功能嗎？",
    "category": "specs",
    "tags": [
      "定時",
      "功能",
      "連續使用"
    ],
    "simplified_answer": "我們故意不設計定時功能。為什麼呢？因為空氣隨時都在變髒（細菌在繁殖、你在呼吸、外面髒空氣飄進來），所以淨化是不能停的！我們希望您 24小時都開著，讓它隨時保護您，反正它很省電，不用擔心電費。",
    "professional_answer": "大多數機型**不具備定時功能**。\n\n這是基於我們的產品理念：**持續淨化**。環境中的污染物（如微生物、VOCs）是持續產生的，一旦停止淨化，污染物濃度便會回升。為了維持最佳的防護效果，我們設計產品適合 24 小時連續運轉，因此無需定時關機。",
    "answer": "無定時功能，設計為 24 小時連續運轉以維持最佳效果。"
  },
  {
    "id": "Q30",
    "question": "運轉聲音大嗎？會吵嗎？",
    "category": "specs",
    "tags": [
      "噪音",
      "靜音",
      "睡眠"
    ],
    "simplified_answer": "很安靜！我們的機器沒有大風扇，只有一個小小的散熱風扇，聲音非常小，大概跟圖書館差不多安靜。就算放在臥室睡覺開著，也幾乎聽不到聲音，不會吵到您睡覺。",
    "professional_answer": "運轉極為靜音。由於 Wetop 不依賴強力風扇進行過濾循環，僅需微型風扇輔助散熱與擴散，其運轉噪音值極低（通常低於 **30 分貝**）。\n\n這相當於圖書館的背景音量，即使在夜間睡眠時使用，也幾乎不會察覺其存在，確保您的睡眠品質不受干擾。",
    "answer": "極靜音，低於 30 分貝，不影響睡眠。"
  },
  {
    "id": "Q31",
    "question": "能淨化米酵菌酸嗎？",
    "category": "effects",
    "tags": [
      "米酵菌酸",
      "食品安全",
      "預防",
      "殺菌"
    ],
    "simplified_answer": "這個毒素一旦出現在食物裡，機器是沒辦法把它變不見的。但是，我們的機器可以先把製造這種毒素的「壞細菌」給殺光！讓家裡的環境（像是廚房桌面、砧板）保持乾淨無菌，壞細菌活不下去，自然就沒機會跑到你的食物裡製造毒素了。所以我們的功能是「預防勝於治療」，從源頭上保護您。",
    "professional_answer": "不能直接淨化已在食物中生成的米酵菌酸毒素，因為它無臭無味且耐高溫。\n\n但我們的技術在於**預防**。米酵菌酸是由「唐菖蒲伯克氏菌」在特定條件下產生，此菌是關鍵源頭。Wetop 環境淨化器能持續抑制環境表面（如桌面、廚具）的微生物孳生，有效避免該致病菌污染食物，從而根本性地降低米酵菌酸危害的發生機率。",
    "answer": "無法淨化已生成的米酵菌酸，但能預防其產生。"
  },
  {
    "id": "Q32",
    "question": "什麼是 RCI 技術？",
    "category": "technology",
    "tags": [
      "RCI",
      "技術原理",
      "NASA",
      "太空科技"
    ],
    "simplified_answer": "RCI 是一種原本用在太空船上的高科技。您可以把它想像成「太空級的空氣淨化術」。因為太空船是密閉的，空氣髒了沒辦法開窗，所以 NASA 發明了這個技術，用特殊的光和金屬，把空氣裡的髒東西直接分解掉。我們把這個太空科技帶到地球，用在您家裡。",
    "professional_answer": "RCI (Radiant Catalytic Ionization) 輻射催化離子技術，源自 **NASA**為解決太空艙密閉環境空氣品質問題所研發的技術。\n\n其原理是利用特定波長的紫外線照射稀有金屬鍍層（如鈦、銀、銅等），產生催化反應，釋放出高活性的淨化因子。Wetop 的技術便是基於此原理進行改良與優化，使其更適合應用於地面的居家與商業環境。",
    "answer": "源自 NASA 的太空空氣淨化技術，利用光催化分解污染物。"
  },
  {
    "id": "Q33",
    "question": "什麼是主動式淨化？",
    "category": "technology",
    "tags": [
      "主動式",
      "被動式",
      "技術比較",
      "擴散"
    ],
    "simplified_answer": "想像一下，傳統清淨機像是一個「守門員」，坐在那裡等球（髒空氣）飛過來才擋住。主動式淨化像是「前鋒」，主動跑出去找球（髒空氣），在半路就把球搶走或踢飛。我們的機器會放出淨化因子，主動飄到房間各個角落去消滅細菌和臭味，不用等髒空氣飄過來。",
    "professional_answer": "**主動式淨化**是指設備能將具有淨化能力的物質（如離子、氧化因子）\n**釋放**到環境中，主動尋找並分解污染物。\n\n相對地，傳統濾網清淨機屬於**被動式淨化**，必須依賴風機將空氣**吸入**機體才能進行過濾。主動式的優勢在於能處理死角、物體表面，且不受氣流循環的限制，淨化效率更全面。",
    "answer": "主動釋放淨化因子去尋找並分解污染物，而非等待吸入。"
  },
  {
    "id": "Q34",
    "question": "防疫級別是什麼意思？",
    "category": "safety",
    "tags": [
      "防疫",
      "滅活",
      "病毒",
      "標準"
    ],
    "simplified_answer": "這代表我們的機器不是只能吸灰塵，而是真的能「殺死病毒」。一般清淨機只能過濾灰塵，對病毒沒轍。我們的機器經過測試，可以破壞病毒的結構，讓病毒死掉、失去傳染力，達到像醫院那樣的防疫效果，保護您不被傳染。",
    "professional_answer": "「防疫級別」意味著該設備具備**滅活病原體**（如細菌、病毒、黴菌）的能力，而不僅僅是過濾顆粒物。\n\nWetop 產品經實驗證實，能有效破壞微生物的細胞壁或 RNA/DNA 結構，使其失去活性與感染力。這種能力使其超越了一般家電的範疇，達到能輔助降低疾病傳播風險的防疫層級。",
    "answer": "具備滅活病原體（細菌、病毒）能力，能降低感染風險。"
  },
  {
    "id": "Q35",
    "question": "為什麼說 Wetop 是空氣清淨機的升級版？",
    "category": "technology",
    "tags": [
      "升級",
      "比較",
      "全面",
      "進化"
    ],
    "simplified_answer": "因為我們解決了傳統清淨機做不到的事！傳統清淨機只能「吸灰塵」，我們不只能處理灰塵（靠沉降），還能「殺菌」、「除臭」、「分解毒氣」，而且連「物體表面」都清得乾淨。功能更強、保護更全面，所以說是升級版。",
    "professional_answer": "因為 Wetop 突破了傳統清淨機的**功能邊界**。\n\n傳統清淨機主要功能是**固體顆粒物去除**（除塵）。Wetop 在此基礎上，增加了**微生物滅活**（防疫）、**化學污染物分解**（除醛、去味）以及**物體表面淨化**等三大核心能力。從單純的「過濾」進化到全面的「環境淨化」，因此被視為空氣清淨機的下一代升級產品。",
    "answer": "突破功能邊界，新增防疫、除毒、表面淨化等核心能力。"
  },
  {
    "id": "Q36",
    "question": "什麼是環境淨化器？跟空氣清淨機有什麼不同？",
    "category": "technology",
    "tags": [
      "定義",
      "區別",
      "環境",
      "空氣"
    ],
    "simplified_answer": "名字就不一樣！「空氣」清淨機只管空氣，「環境」淨化器管的是整個「環境」。環境包括了空氣，也包括了牆壁、地板、桌子、沙發等等。我們的機器能同時把空氣和物體表面都變乾淨，範圍更廣，所以叫環境淨化器。",
    "professional_answer": "兩者定義範疇不同。\n\n**空氣清淨機 (Air Purifier)**：專注於改善**空氣**品質，處理懸浮微粒。\n\n**環境淨化器 (Environmental Purifier)**：關注整體**室內環境**的潔淨度。除了空氣，還涵蓋了**物體表面**（Surface）的淨化。因為許多污染源（如黴菌、病毒、三手菸）是附著在物體上的，唯有同時處理空氣與表面，才能達到真正的環境淨化。",
    "answer": "空氣清淨機只管空氣；環境淨化器同時淨化空氣與物體表面。"
  },
  {
    "id": "Q37",
    "question": "除臭等於防疫嗎？坊間其他除臭機器有何區別？",
    "category": "technology",
    "tags": [
      "除臭",
      "防疫",
      "臭氧機",
      "化學分解"
    ],
    "relatedQuestions": [
      "Q7",
      "Q8"
    ],
    "simplified_answer": "完全不同！很多便宜的機器是放出很濃的臭氧去「蓋住」臭味，就像噴香水一樣，臭味還在，只是你聞不到了，而且還可能產生壞東西。我們是直接把發出臭味的「壞分子」徹底分解掉，讓它消失，是真正地把臭味「殺死」，不是蓋住它。",
    "professional_answer": "除臭不等於防疫。市面上許多臭氧機是透過高壓放電產生臭氧來「掩蓋」\n\n異味，類似香水原理，且過程中可能產生二氧化氮等有害副產物。\n\nWetop 的原理是**化學分解**，是將異味分子徹底破壞，並同時滅活微生物。\n\n我們的技術產生淨化因子的過程更溫和、安全，無有害副產物，是真正從根源解決問題。",
    "answer": "除臭不等於防疫。我們是分解，別家是掩蓋。"
  },
  {
    "id": "Q38",
    "question": "Wetop 對甲醛有效嗎？",
    "category": "effects",
    "tags": [
      "甲醛",
      "裝潢",
      "致癌物",
      "分解"
    ],
    "simplified_answer": "非常有效！甲醛是裝潢最可怕的毒氣，會慢慢釋放好幾年。我們的機器可以把甲醛分解成無害的水和二氧化碳。就像派了一支拆彈部隊，持續把家裡飄出來的甲醛炸彈拆掉，保護您不會吸入致癌物。",
    "professional_answer": "有效。甲醛 (HCHO) 是一種常見的室內揮發性有機化合物 (VOC)。\n\nWetop 產生的氫氧根離子 (OH⁻) 等氧化因子，能與甲醛發生化學反應，將其氧化分解為無害的**二氧化碳 (CO₂)** 與**水 (H₂O)**。這是一種徹底的化學降解過程，而非物理吸附，因此不會有吸附飽和後再釋放的問題，特別適合處理長期釋放的裝潢甲醛污染。",
    "answer": "有效。能將甲醛氧化分解為無害的二氧化碳與水。"
  },
  {
    "id": "Q39",
    "question": "Wetop 對黴菌有效嗎？",
    "category": "effects",
    "tags": [
      "黴菌",
      "潮濕",
      "根除",
      "孢子"
    ],
    "simplified_answer": "是黴菌的剋星！黴菌最怕我們的淨化因子。我們不只能殺死飄在空中的黴菌孢子（種子），還能抑制牆壁、櫃子上黴菌的生長。很多客人用了之後發現，家裡原本容易發霉的地方，現在都不太長黴菌了。",
    "professional_answer": "極為有效。黴菌是真菌的一種，靠孢子繁殖。\n\nWetop 的淨化因子能破壞黴菌孢子的細胞壁，使其無法發芽生長。同時，對於已附著在物體表面的黴菌菌絲，持續的氧化作用也能抑制其活性與擴散。長期使用能顯著降低環境中的黴菌菌落數，從根本上解決發霉問題。",
    "answer": "極為有效。能殺滅孢子並抑制菌絲生長，解決發霉問題。"
  },
  {
    "id": "Q40",
    "question": "Wetop 對寵物異味有效嗎？",
    "category": "effects",
    "tags": [
      "寵物",
      "異味",
      "尿味",
      "體味"
    ],
    "simplified_answer": "養寵物家庭的救星！不管是狗狗的體味、貓咪的尿騷味，還是貓砂盆的味道，我們的機器都能搞定。它是直接分解臭味分子，不是用香味蓋住。朋友來家裡，再也不會一進門就聞到「寵物味」了。",
    "professional_answer": "非常有效。寵物異味主要來源於皮屑、唾液、尿液中的氨、硫化物及微生物分解產生的氣體。\n\nWetop 能迅速氧化分解這些有機異味分子，將其轉化為無味物質。同時，它還能殺滅產生異味的細菌，從源頭阻斷臭味生成。對於多寵家庭或通風不良的飼養環境，效果尤為顯著。",
    "answer": "非常有效。能分解體味、尿味，並殺滅產生異味的細菌。"
  },
  {
    "id": "Q41",
    "question": "家裡已經有空氣清淨機了，還需要再買這一台嗎？",
    "category": "technology",
    "tags": [
      "搭配使用",
      "互補",
      "全面防護",
      "過敏"
    ],
    "relatedQuestions": [
      "Q15",
      "Q22"
    ],
    "simplified_answer": "非常建議！您家的清淨機是「吸塵器」，專門吸灰塵。我們的機器是「除菌除臭專家」，專門分解細菌、病毒、臭味。特別是黏在牆壁、沙發上的菸味、霉味，只有我們能處理。兩台一起用，一個吸塵、一個殺菌，家裡才能達到真正的乾淨。",
    "professional_answer": "強烈建議搭配使用。傳統清淨機擅長**物理過濾**（去除灰塵、PM2.5），而 Wetop 擅長**化學分解**（去除異味、VOCs、滅活微生物）。\n\n兩者功能互補：清淨機負責降低空氣中的顆粒物負載，Wetop 負責處理清淨機無法解決的生物氣膠與表面污染。雙管齊下，能建構最完整的室內防護網，特別是對於過敏家庭或高風險環境。",
    "answer": "建議搭配。清淨機吸塵，我們除菌除臭，互補效果最好。"
  },
  {
    "id": "Q42",
    "question": "Wetop 的耗材費用高嗎？",
    "category": "usage",
    "tags": [
      "耗材",
      "費用",
      "省錢",
      "CP值"
    ],
    "simplified_answer": "非常低！跟別家比起來，我們簡直是「省錢一哥」。別家可能每半年就要花幾千塊買濾網，我們完全不用買濾網。唯一的耗材是燈管，但那個兩三年才換一次，平均下來一天只要幾塊錢，CP 值超級高。",
    "professional_answer": "維護成本極低。傳統清淨機每年濾網更換費用約需數千元。\n\nWetop 僅需每 2.5-3 年更換一次核心燈管，且無其他隱形耗材。若將時間拉長至 5 年或 10 年計算，Wetop 的總持有成本 (Total Cost of Ownership)遠低於傳統濾網式清淨機，是經濟實惠的長期投資。",
    "answer": "極低。無濾網費用，僅需數年更換一次燈管，長期持有成本低。"
  },
  {
    "id": "Q43",
    "question": "如何聯絡客服？",
    "category": "usage",
    "tags": [
      "客服",
      "聯絡",
      "支援"
    ],
    "simplified_answer": "找我們很方便！您可以透過官網的「聯絡我們」、Facebook 粉絲專頁私訊，或是加入我們的官方 LINE 帳號。我們有專業的客服團隊，會盡快回答您的問題，解決您的疑難雜症。",
    "professional_answer": "我們提供多元的客戶服務管道：\n\n1. **官方網站**：填寫聯絡表單 2. **社群媒體**：Facebook 粉絲專頁私訊\n3. **即時通訊**：官方 LINE 帳號 (@wetop)我們的專業客服團隊會在工作時間內即時回應您的諮詢，提供產品諮詢、售後維修及技術支援等全方位服務。",
    "answer": "透過官網、FB 粉專或官方 LINE (@wetop) 皆可聯絡。"
  },
  {
    "id": "Q44",
    "question": "產品有鑑賞期嗎？",
    "category": "usage",
    "tags": [
      "鑑賞期",
      "退換貨",
      "權益"
    ],
    "simplified_answer": "有的，依照法律規定，我們提供七天鑑賞期。不過要提醒您，鑑賞期不是「試用期」喔！如果您把機器拆封使用了，除非機器本身有問題，否則就不能退貨了。所以收到貨請先檢查外觀，確定沒問題再拆封使用。",
    "professional_answer": "依照消費者保護法規定，網購商品享有 **7 天鑑賞期**（猶豫期）之權益。\n\n請注意，鑑賞期非試用期。退貨商品必須是**全新狀態且包裝完整**（包含主機、配件、說明書、贈品等）。若商品已拆封使用（非瑕疵因素），將影響您的退貨權益。建議收到商品後先檢查外觀與配件是否齊全。",
    "answer": "有 7 天鑑賞期（非試用期），拆封使用後非瑕疵恕不退貨。"
  },
  {
    "id": "Q45",
    "question": "可以寄送海外嗎？",
    "category": "usage",
    "tags": [
      "海外",
      "運送",
      "國際"
    ],
    "simplified_answer": "可以的！我們的產品有很多國外的客人在用。不過海外運費會比較貴，而且每個國家的關稅規定不一樣，這些費用需要您自己負擔。詳細的運費和寄送方式，歡迎聯絡客服，我們會幫您查詢和安排。",
    "professional_answer": "支援海外配送服務。我們可將產品寄送至全球多數國家。\n\n需注意的是，**海外運費**及可能產生的**進口關稅**需由買家自行負擔。由於各國電壓與插座規格不同（雖我們是全電壓，但插頭形狀可能需轉接），建議下單前先與客服聯繫，確認配送細節與相關費用。",
    "answer": "支援海外配送，運費與關稅需自理，詳情請洽客服。"
  },
  {
    "id": "Q46",
    "question": "團購有優惠嗎？",
    "category": "usage",
    "tags": [
      "團購",
      "優惠",
      "大量採購"
    ],
    "simplified_answer": "當然有！如果您想揪親朋好友、鄰居同事一起買，或者公司行號要大量採購，我們都有團購優惠方案。買越多越划算！歡迎直接聯絡客服，告訴我們您需要的數量，我們會報給您最漂亮的價格。",
    "professional_answer": "提供團購與企業採購優惠方案。\n\n針對**批量購買**（如社區團購、企業辦公室配置、醫療院所採購等），我們依據採購數量提供不同級距的價格折扣與專屬服務。歡迎透過客服管道聯繫，索取專屬報價單與合作方案。",
    "answer": "有，提供團購與企業採購優惠，歡迎洽詢客服索取報價。"
  },
  {
    "id": "Q47",
    "question": "如何成為經銷商？",
    "category": "usage",
    "tags": [
      "經銷",
      "合作",
      "代理"
    ],
    "simplified_answer": "我們非常歡迎志同道合的夥伴加入！如果您認同我們的理念，覺得這個產品很棒，想一起推廣給更多人，歡迎聯絡我們。我們會跟您說明經銷的條件和支援，一起把健康帶給大家。",
    "professional_answer": "歡迎各界合作夥伴加入 Wetop 的經銷體系。\n\n我們尋找認同環保與健康理念，並具備一定市場推廣能力的合作夥伴。我們將提供完整的**產品教育訓練**、**行銷素材支持**及**售後服務體系**。有意者請將您的公司簡介與合作提案寄至我們的官方信箱，將有專人與您接洽。",
    "answer": "歡迎合作，提供完整支援，請來信洽談。"
  },
  {
    "id": "Q48",
    "question": "產品有保險嗎？",
    "category": "safety",
    "tags": [
      "保險",
      "責任險",
      "保障"
    ],
    "simplified_answer": "有的！為了讓大家用得更安心，我們的產品都有投保高額的產品責任險。\n\n雖然我們的產品很安全，幾乎不可能發生意外，但多這一層保障，就是為了讓您完全無後顧之憂。",
    "professional_answer": "已投保產品責任險。Wetop 全系列產品皆已投保**高額產品責任險**。\n\n這代表我們對產品品質與安全性的高度信心，同時也為消費者提供多一層的法律與經濟保障。在極端罕見的意外情況下，用戶的權益能得到充分的保護。",
    "answer": "有，全系列產品皆已投保高額產品責任險。"
  },
  {
    "id": "Q49",
    "question": "為什麼機器運作時會有微弱的電流聲？",
    "category": "technology",
    "tags": [
      "聲音",
      "電流聲",
      "正常現象"
    ],
    "simplified_answer": "這是正常的喔！那是我們核心零件在工作時發出的細微聲音，就像變電箱偶爾會有聲音一樣。通常要耳朵貼很近才聽得到，不會影響生活。如果聲音突然變很大，才需要聯絡我們檢查。",
    "professional_answer": "此為正常物理現象。Wetop 內部的高壓模組在驅動反應腔時，可能會產生極微弱的**高頻震盪音**（電流聲）。\n\n這屬於電子元件運作的正常特性，並非故障。該聲音通常極其微小，在一般環境背景音下難以察覺。若出現異常響亮或刺耳的噪音，才需進行檢修。",
    "answer": "屬電子元件運作的正常微弱聲音，非故障。"
  },
  {
    "id": "Q50",
    "question": "可以直接照射人體嗎？",
    "category": "safety",
    "tags": [
      "紫外線",
      "照射",
      "安全"
    ],
    "simplified_answer": "雖然我們的紫外線燈管是在機器肚子裡面，光線跑出來已經很弱了，但我們還是建議「不要」故意去盯著看或者照皮膚。就像我們不會故意去盯著太陽看一樣。正常使用放在那邊是絕對安全的，但不要好奇去拆開來照自己喔！",
    "professional_answer": "不建議直接照射。雖然 Wetop 的紫外線燈管被封裝在反應腔內部，且出風口設計有遮光結構，洩漏出的紫外線劑量極低，對人體無立即危害。\n\n但基於安全原則，**紫外線 (UV)** 仍具有能量，長期近距離直視或照射皮膚並無益處。因此，請勿自行拆卸機殼使燈管外露運作，或長時間近距離直視出風口藍光。",
    "answer": "不建議。雖有防護設計，但應避免故意直視或照射。"
  },
  {
    "id": "Q51",
    "question": "機器發熱是正常的嗎？",
    "category": "usage",
    "tags": [
      "發熱",
      "溫度",
      "散熱"
    ],
    "simplified_answer": "正常的！任何電器運作都會發熱，就像手機用久了會溫溫的一樣。我們的機器摸起來溫溫的（大概 40 幾度），代表它正在努力工作。我們的外殼是防火材質，而且有過熱保護，絕對安全，不用擔心。",
    "professional_answer": "屬正常現象。設備運作時，內部的變壓器與紫外線燈管會產生熱能，使機身表面維持在**微溫狀態**（通常約 40-45°C）。\n\n此溫度在安全範圍內，且機殼採用阻燃材質，內部亦設有**過熱斷電保護機制\n**。若機身溫度異常燙手或伴隨焦味，請立即斷電並聯繫客服。",
    "answer": "正常。機身微溫代表運作中，具備過熱保護機制。"
  }
];

// DOM Elements
const searchInput = document.getElementById('search-input');
const questionsGrid = document.getElementById('questions-grid');
const noResults = document.getElementById('no-results');
const categoryFilters = document.getElementById('category-filters');
const totalCountEl = document.getElementById('total-count');

// Modal Elements
const modalBackdrop = document.getElementById('modal-backdrop');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const modalId = document.getElementById('modal-id');
const modalCategory = document.getElementById('modal-category');
const modalQuestion = document.getElementById('modal-question');
const modalQuickAnswer = document.getElementById('modal-quick-answer');
const modalTags = document.getElementById('modal-tags');
const tabProfessional = document.getElementById('tab-professional');
const tabSimplified = document.getElementById('tab-simplified');
const contentProfessional = document.getElementById('content-professional');
const contentSimplified = document.getElementById('content-simplified');
const textProfessional = document.getElementById('text-professional');
const textSimplified = document.getElementById('text-simplified');

// State
let currentCategory = 'all';
let searchQuery = '';

// Category Mapping
const categoryMap = {
  'basics': '產品基礎認知',
  'effects': '核心功效與應用',
  'technology': '技術原理與比較',
  'safety': '安全性與認證',
  'usage': '使用與維護',
  'faq': '常見疑慮與解釋',
  'specs': '產品規格與選型'
};

const categoryColorMap = {
  'basics': 'bg-slate-50 text-slate-600',
  'effects': 'bg-orange-50 text-orange-600',
  'technology': 'bg-cyan-50 text-cyan-600',
  'safety': 'bg-green-50 text-green-600',
  'usage': 'bg-purple-50 text-purple-600',
  'faq': 'bg-yellow-50 text-yellow-600',
  'specs': 'bg-gray-50 text-gray-600'
};

// Initialize
function init() {
  updateStats();
  renderQuestions();
  setupEventListeners();
}

// Update Stats
function updateStats() {
  totalCountEl.textContent = questions.length;
  document.getElementById('count-all').textContent = questions.length;
  
  const counts = {
    'effects': 0,
    'technology': 0,
    'safety': 0
  };

  questions.forEach(q => {
    if (counts[q.category] !== undefined) {
      counts[q.category]++;
    }
  });

  document.getElementById('count-effects').textContent = counts['effects'];
  document.getElementById('count-technology').textContent = counts['technology'];
  document.getElementById('count-safety').textContent = counts['safety'];
}

// Render Questions
function renderQuestions() {
  questionsGrid.innerHTML = '';
  
  const filteredQuestions = questions.filter(q => {
    const matchesCategory = currentCategory === 'all' || q.category === currentCategory;
    const matchesSearch = searchQuery === '' || 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (filteredQuestions.length === 0) {
    noResults.classList.remove('hidden');
  } else {
    noResults.classList.add('hidden');
    filteredQuestions.forEach(q => {
      const card = createQuestionCard(q);
      questionsGrid.appendChild(card);
    });
  }
}

// Create Card HTML
function createQuestionCard(q) {
  const div = document.createElement('div');
  div.className = 'bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col h-full';
  div.onclick = () => openModal(q);

  const categoryName = categoryMap[q.category] || '其他';
  const categoryColor = categoryColorMap[q.category] || 'bg-slate-50 text-slate-600';

  div.innerHTML = `
    <div class="p-6 flex flex-col h-full">
      <div class="flex items-center justify-between mb-4">
        <span class="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">${q.id}</span>
        <span class="text-xs font-medium px-2 py-1 rounded-full ${categoryColor}">${categoryName}</span>
      </div>
      <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">${q.question}</h3>
      <p class="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">${q.answer}</p>
      <div class="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-50">
        ${q.tags.slice(0, 3).map(tag => `<span class="text-xs text-slate-400">#${tag}</span>`).join('')}
      </div>
    </div>
  `;
  return div;
}

// Event Listeners
function setupEventListeners() {
  // Search
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderQuestions();
  });

  // Category Filters
  categoryFilters.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      // Update active state
      document.querySelectorAll('#category-filters button').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
        btn.classList.add('bg-white', 'text-slate-600', 'border', 'border-slate-200');
      });
      e.target.classList.remove('bg-white', 'text-slate-600', 'border', 'border-slate-200');
      e.target.classList.add('bg-blue-600', 'text-white', 'shadow-sm');

      currentCategory = e.target.dataset.category;
      renderQuestions();
    }
  });

  // Stats Cards Filters
  document.querySelectorAll('.filter-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      const btn = document.querySelector(`button[data-category="${category}"]`);
      if (btn) btn.click();
    });
  });

  // Modal Close
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Modal Tabs
  tabProfessional.addEventListener('click', () => switchTab('professional'));
  tabSimplified.addEventListener('click', () => switchTab('simplified'));
}

// Modal Logic
function openModal(q) {
  modalId.textContent = q.id;
  modalCategory.textContent = categoryMap[q.category] || '其他';
  modalQuestion.textContent = q.question;
  modalQuickAnswer.textContent = q.answer;
  
  textProfessional.textContent = q.professional_answer;
  textSimplified.textContent = q.simplified_answer;

  modalTags.innerHTML = q.tags.map(tag => 
    `<span class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">#${tag}</span>`
  ).join('');

  // Reset to Simplified tab by default (or keep last preference if needed)
  switchTab('simplified');

  modalBackdrop.classList.remove('hidden');
  // Small delay to allow display:block to apply before opacity transition
  setTimeout(() => {
    modalBackdrop.classList.remove('opacity-0');
    modalContent.classList.remove('opacity-0', 'scale-95');
  }, 10);
  document.body.classList.add('modal-open');
}

function closeModal() {
  modalBackdrop.classList.add('opacity-0');
  modalContent.classList.add('opacity-0', 'scale-95');
  setTimeout(() => {
    modalBackdrop.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }, 300);
}

function switchTab(tab) {
  if (tab === 'professional') {
    tabProfessional.classList.add('bg-white', 'text-blue-600', 'shadow-sm');
    tabProfessional.classList.remove('text-slate-600');
    
    tabSimplified.classList.remove('bg-white', 'text-blue-600', 'shadow-sm');
    tabSimplified.classList.add('text-slate-600');

    contentProfessional.classList.remove('hidden');
    contentSimplified.classList.add('hidden');
  } else {
    tabSimplified.classList.add('bg-white', 'text-blue-600', 'shadow-sm');
    tabSimplified.classList.remove('text-slate-600');
    
    tabProfessional.classList.remove('bg-white', 'text-blue-600', 'shadow-sm');
    tabProfessional.classList.add('text-slate-600');

    contentSimplified.classList.remove('hidden');
    contentProfessional.classList.add('hidden');
  }
}

// Start
init();
