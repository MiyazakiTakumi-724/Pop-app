let MOCK_POPS = [
    { id: 15, title: "駅ナカの焼きたてクロワッサンがサクサクすぎる", thumbnailUrl: "", imageCount: 2, tags: ["食べ物", "パン", "駅ナカ", "朝食"], createdAt: "2026-12-11T13:15:00Z" },
    { id: 14, title: "ファミマの抹茶フラッペ、甘さ控えめで当たり", thumbnailUrl: "", imageCount: 1, tags: ["食べ物", "コンビニ", "飲み物", "スイーツ"], createdAt: "2026-12-11T11:30:00Z" },
    { id: 13, title: "近所の商店街にあるレトロな喫茶店のナポリタン", thumbnailUrl: "", imageCount: 3, tags: ["食べ物", "カフェ", "ランチ"], createdAt: "2026-12-11T08:00:00Z" },
    { id: 12, title: "100均のケーブルホルダー、机の上がすっきりした", thumbnailUrl: "", imageCount: 2, tags: ["商品", "100均", "デスク周り"], createdAt: "2026-12-10T15:20:00Z" },
    { id: 11, title: "週末に行った海辺のカフェ、夕日がきれいだった", thumbnailUrl: "", imageCount: 4, tags: ["場所", "カフェ", "海", "景色"], createdAt: "2026-12-09T09:10:00Z" },
    { id: 10, title: "ローソンの冷凍担々麺、専門店レベルで辛い", thumbnailUrl: "", imageCount: 2, tags: ["食べ物", "コンビニ", "冷凍食品"], createdAt: "2026-12-05T12:00:00Z" },
    { id: 9, title: "新しく買った保温マグカップ、3時間たっても熱い", thumbnailUrl: "", imageCount: 2, tags: ["商品", "マグカップ", "在宅ワーク"], createdAt: "2026-11-28T06:45:00Z" },
    { id: 8, title: "商店街のたい焼き屋、あんこが尻尾までぎっしり", thumbnailUrl: "", imageCount: 3, tags: ["食べ物", "スイーツ", "和菓子"], createdAt: "2026-11-15T05:30:00Z" },
    { id: 7, title: "図書館の屋上テラス、風が気持ちよくて穴場", thumbnailUrl: "", imageCount: 2, tags: ["場所", "図書館", "穴場"], createdAt: "2026-11-01T04:00:00Z" },
    { id: 6, title: "セブンの新作カヌレ、想像の3倍うまい", thumbnailUrl: "", imageCount: 3, tags: ["食べ物", "スイーツ", "コンビニ", "セブン"], createdAt: "2026-10-24T09:48:00Z" },
    { id: 5, title: "代々木公園のイチョウ並木が見頃", thumbnailUrl: "", imageCount: 2, tags: ["場所", "公園", "紅葉"], createdAt: "2026-10-24T09:00:00Z" },
    { id: 4, title: "無印の「人をダメにするソファ」2年使った感想", thumbnailUrl: "", imageCount: 2, tags: ["商品", "家具", "無印良品"], createdAt: "2026-10-24T07:00:00Z" },
    { id: 3, title: "駅裏にできた家系ラーメンの新店", thumbnailUrl: "", imageCount: 3, tags: ["食べ物", "ラーメン", "新店"], createdAt: "2026-10-24T03:00:00Z" },
    { id: 2, title: "コンビニのいちごミルク3種を飲み比べた", thumbnailUrl: "", imageCount: 4, tags: ["食べ物", "コンビニ", "飲み物"], createdAt: "2026-10-23T10:00:00Z" },
    { id: 1, title: "地元の秋祭りに行ってきた", thumbnailUrl: "", imageCount: 1, tags: [], createdAt: "2026-10-22T10:00:00Z" }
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