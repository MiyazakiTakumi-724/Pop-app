let MOCK_POPS = [
    { id: 15, title: "駅ナカの焼きたてクロワッサンがサクサクすぎる", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["食べ物", "パン", "駅ナカ", "朝食"], content: "改札を出てすぐのパン屋さん。\n朝8時ごろの焼きたてはバターの香りがすごくて、外がパリパリ。", address: "〇〇駅 北口改札出てすぐ（ダミー）", createdAt: "2026-12-11T13:15:00Z" },
    { id: 14, title: "ファミマの抹茶フラッペ、甘さ控えめで当たり", thumbnailUrl: "", imageCount: 1, imageUrls: [""], tags: ["食べ物", "コンビニ", "飲み物", "スイーツ"], content: "抹茶の苦味がちゃんと残っていて飲みやすい。\n氷のシャリシャリ感もちょうどいい。", address: "", createdAt: "2026-12-11T11:30:00Z" },
    { id: 13, title: "近所の商店街にあるレトロな喫茶店のナポリタン", thumbnailUrl: "", imageCount: 3, imageUrls: ["", "", ""], tags: ["食べ物", "カフェ", "ランチ"], content: "太めの麺に濃いめのケチャップが絡んで最高。\nランチセットのコーヒーも美味しい。", address: "東京都〇〇区〇〇商店街2-4-1（ダミー）", createdAt: "2026-12-11T08:00:00Z" },
    { id: 12, title: "100均のケーブルホルダー、机の上がすっきりした", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["商品", "100均", "デスク周り"], content: "", address: "", createdAt: "2026-12-10T15:20:00Z" },
    { id: 11, title: "週末に行った海辺のカフェ、夕日がきれいだった", thumbnailUrl: "", imageCount: 4, imageUrls: ["", "", "", ""], tags: ["場所", "カフェ", "海", "景色"], content: "テラス席から海が一望できる。\n16時すぎに入るとちょうど夕日の時間に合わせて座れる。", address: "神奈川県〇〇市海岸通り1-8（ダミー）", createdAt: "2026-12-09T09:10:00Z" },
    { id: 10, title: "ローソンの冷凍担々麺、専門店レベルで辛い", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["食べ物", "コンビニ", "冷凍食品"], content: "別添えの花椒を全部かけるとかなりシビれる。\n辛いもの好きならリピート確定。", address: "", createdAt: "2026-12-05T12:00:00Z" },
    { id: 9, title: "新しく買った保温マグカップ、3時間たっても熱い", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["商品", "マグカップ", "在宅ワーク"], content: "フタ付きでほこりも入らないのが便利。\n氷を入れても結露しないので夏も使えそう。", address: "", createdAt: "2026-11-28T06:45:00Z" },
    { id: 8, title: "商店街のたい焼き屋、あんこが尻尾までぎっしり", thumbnailUrl: "", imageCount: 3, imageUrls: ["", "", ""], tags: ["食べ物", "スイーツ", "和菓子"], content: "薄皮パリパリ系。\n1匹ずつ焼く天然ものなので少し待つけど、待つ価値あり。", address: "東京都〇〇区〇〇商店街1-9（ダミー）", createdAt: "2026-11-15T05:30:00Z" },
    { id: 7, title: "図書館の屋上テラス、風が気持ちよくて穴場", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["場所", "図書館", "穴場"], content: "ベンチがいくつかあって、本を持ち込んで読める。\n休日の午後でも意外と空いていた。", address: "東京都〇〇区中央図書館 屋上（ダミー）", createdAt: "2026-11-01T04:00:00Z" },
    { id: 6, title: "セブンの新作カヌレ、想像の3倍うまい", thumbnailUrl: "", imageCount: 3, imageUrls: ["", "", ""], tags: ["食べ物", "スイーツ", "コンビニ", "セブン"], content: "外側はカリッと、中はもっちり。\n買ってから時間が経つと食感が落ちるので、その日のうちに食べるのがおすすめ。", address: "", createdAt: "2026-10-24T09:48:00Z" },
    { id: 5, title: "代々木公園のイチョウ並木が見頃", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["場所", "公園", "紅葉"], content: "原宿門から入ってすぐの並木道が一面黄色。\n平日の午前中なら人も少なくて写真が撮りやすい。", address: "東京都渋谷区代々木神園町2-1", createdAt: "2026-10-24T09:00:00Z" },
    { id: 4, title: "無印の「人をダメにするソファ」2年使った感想", thumbnailUrl: "", imageCount: 2, imageUrls: ["", ""], tags: ["商品", "家具", "無印良品"], content: "最初の半年は最高。1年過ぎたあたりからビーズがへたってくる。\n補充用ビーズが別売りであるので、それ込みの買い物と思えば納得。", address: "", createdAt: "2026-10-24T07:00:00Z" },
    { id: 3, title: "駅裏にできた家系ラーメンの新店", thumbnailUrl: "", imageCount: 3, imageUrls: ["", "", ""], tags: ["食べ物", "ラーメン", "新店"], content: "スープは乳化強めでまろやか。味の濃さ・脂・麺の硬さを無料で調整できる。\n12時を過ぎると並ぶので開店直後がねらい目。", address: "東京都〇〇区〇〇1-2-3（ダミー）", createdAt: "2026-10-24T03:00:00Z" },
    { id: 2, title: "コンビニのいちごミルク3種を飲み比べた", thumbnailUrl: "", imageCount: 4, imageUrls: ["", "", "", ""], tags: ["食べ物", "コンビニ", "飲み物"], content: "甘さ控えめならローソン、果肉感ならセブン、コスパならファミマ。\n個人的な優勝はセブンでした。", address: "", createdAt: "2026-10-23T10:00:00Z" },
    { id: 1, title: "地元の秋祭りに行ってきた", thumbnailUrl: "", imageCount: 1, imageUrls: [""], tags: [], content: "屋台が去年より増えていた。\n夜の神輿は迫力があって見に行く価値あり。", address: "", createdAt: "2026-10-22T10:00:00Z" }
];

function getPops(options) {
    let tags = options.tags;
    let page = options.page;
    let size = options.size;

    // 指定したタグが全部ついているポップだけ残す
    let filtered = MOCK_POPS.filter(function (pop) {
        return tags.every(function (tag) {
            return pop.tags.includes(tag);
        });
    });

    let start = page * size
    let end = start + size
    let pageItems = filtered.slice(start, end);
    let hasNext = end < filtered.length;

    return {
        items: pageItems,
        page: page,
        size: size,
        hasNext: hasNext
    }
}

function getPopById(id) {
    let found = MOCK_POPS.find(function (pop) {
        return pop.id === id;
    });
    if (!found) {
        return null;
    }
    return found;
}