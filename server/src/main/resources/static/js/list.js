let filterTags = [];
let clearBtn = document.getElementById("clearTagBtn");
let tagInput = document.getElementById("filterTagInput");
let loadMoreBtn = document.getElementById("loadMoreBtn");
let detailModal = document.getElementById("detailModal");

let currentPage = 0;
const PAGE_SIZE = 6

clearBtn.addEventListener("click", function () {
    filterTags = [];
    renderFilterTags();
})

loadMoreBtn.addEventListener("click", function () {
    currentPage++;
    appendCards();
});

tagInput.addEventListener("keydown", function (event) {
    if (event.key !== "Enter") return;
    if (event.isComposing || event.keyCode === 229)
        return;
    let tag = normalizeTag(tagInput.value)
    if (tag === "") return;
    if (tag.length > 20) {
        alert("タグは20文字まで")
        return;
    }
    if (!filterTags.includes(tag)) {
        filterTags.push(tag);
    }
    tagInput.value = "";
    renderFilterTags();
})

function renderFilterTags() {
    let area = document.getElementById("filterTagsArea")
    area.textContent = "";
    filterTags.forEach(function (tag) {
        let btn = document.createElement("button");
        btn.textContent = "#" + tag + " ×";

        btn.addEventListener("click", function () {
            filterTags = filterTags.filter(function (t) {
                return t !== tag
            });
            renderFilterTags()
        });
        area.appendChild(btn);
    })
    clearBtn.hidden = filterTags.length === 0;
    renderCards();
}
renderFilterTags();

function renderCards() {
    let timeline = document.getElementById("timeline");
    timeline.textContent = "";
    currentPage = 0;
    appendCards();
}

function appendCards() {
    let timeline = document.getElementById("timeline");

    let result = getPops({ tags: filterTags, page: currentPage, size: PAGE_SIZE });

    // 1ページ目に1件もなければ、メッセージを出して終わる
    if (currentPage === 0 && result.items.length === 0) {
        timeline.textContent = "条件に合うポップはありません"
        loadMoreBtn.hidden = true;
        return;
    }

    result.items.forEach(function (pop) {
        // 画面に挿入
        timeline.appendChild(createCard(pop));
    });

    // 次のページがあるときだけ「もっと見る」ボタンを出す（ない時は隠す）
    loadMoreBtn.hidden = !result.hasNext;
}

// ポップ1件分のカードを作って返す
function createCard(pop) {
    let card = document.createElement("div");
    card.className = "card";

    // 画像（まだいれない）
    let thumb = document.createElement("div");
    thumb.textContent = "画像1 / " + pop.imageCount;

    // タイトル
    let title = document.createElement("h2");
    title.textContent = pop.title;

    // タグ
    let tags = document.createElement("p");
    tags.className = "text-sub";
    let shown = pop.tags.slice(0, 3).map(function (t) {
        return "#" + t;
    }).join(" ");
    if (pop.tags.length > 3) {
        shown = shown + " +" + (pop.tags.length - 3);
    }
    tags.textContent = shown;

    // 投稿日時
    let date = document.createElement("p");
    date.className = "text-sub";
    date.textContent = formatTimeAgo(pop.createdAt);

    // divに挿入
    card.appendChild(thumb);
    card.appendChild(title);
    card.appendChild(tags);
    card.appendChild(date);

    // カードを押すと詳細モーダルが開く
    card.addEventListener("click", function () {
        openDetail(pop.id);
    });

    return card;
}

// モーダルが閉じたらURLから?pop=...を消す
detailModal.addEventListener("close", function () {
    let url = new URL(location.href);
    if (url.searchParams.has("pop")) {
        url.searchParams.delete("pop");
        history.replaceState(null, "", url)
    }
})

function openDetail(id) {
    let pop = getPopById(id);
    if (!pop) return;

    // 画像（今は文字で置き換え）
    let imagesArea = document.getElementById("detailImages");
    imagesArea.textContent = "";
    pop.imageUrls.forEach(function (url, index) {
        let img = document.createElement("div");
        img.textContent = "画像 " + (index + 1) + " / " + pop.imageUrls.length;
        imagesArea.appendChild(img);
    });

    // タイトル・タグ・投稿日時
    document.getElementById("detailTitle").textContent = pop.title;
    document.getElementById("detailTags").textContent = pop.tags.map(function (t) { return "#" + t; }).join(" ");
    document.getElementById("detailDate").textContent = formatTimeAgo(pop.createdAt);

    // 住所（空なら隠す）
    let addressEl = document.getElementById("detailAddress");
    addressEl.textContent = pop.address;
    addressEl.hidden = pop.address === "";

    // 本文（空なら隠す）
    let contentEl = document.getElementById("detailContent");
    contentEl.textContent = pop.content;
    contentEl.hidden = pop.content === "";

    // URLに?pop=IDを付ける
    let url = new URL(location.href);
    if (url.searchParams.get("pop") !== String(id)) {
        url.searchParams.set("pop", id);
        history.pushState(null, "", url);
    }

    if (!detailModal.open) {
        detailModal.showModal();
    }
}

// 今のURLに合わせてモーダルを開閉する
function syncDetailFromUrl() {
    let url = new URL(location.href);
    let popId = url.searchParams.get("pop");
    if (popId) {
        openDetail(Number(popId));
    } else if (detailModal.open) {
        detailModal.close();
    }
}

// ブラウザの「戻る」「進む」が押されたときに合わせる
window.addEventListener("popstate", syncDetailFromUrl);

// ページが開いた直後にURLをチェックする
syncDetailFromUrl();

// safariなどclosedby未対応ブラウザ向けの背景クリック対応
if (!("closedBy" in HTMLDialogElement.prototype)) {
    detailModal.addEventListener("click", function (event) {
        if (event.target !== detailModal) return;
        let rect = detailModal.getBoundingClientRect();
        let isInside =
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom &&
            event.clientX >= rect.left &&
            event.clientX <= rect.right;
        if (!isInside) {
            detailModal.close();
        }
    });
}