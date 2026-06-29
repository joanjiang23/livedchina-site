(function () {
  var translations = {
    navLocalDays: "本地生活日",
    navTrips: "私人定制",
    navCrafts: "文化手作",
    navNature: "徒步自然",
    navFamilies: "亲子家庭",
    navCities: "城市地区",
    navTravelQuestions: "旅行问答",
    planMyTrip: "规划我的行程",
    langEnglish: "EN",
    langChinese: "中文"
  };

  var textMap = {
    "Experience China": "体验中国",
    "Beyond the Usual Route": "不只走常规路线",
    "Private trips, local hosts, nature walks, family days, and cultural moments — designed for travelers who want to feel how China is lived.": "私人行程、本地陪伴、自然徒步、家庭出行和文化体验，适合想更贴近中国日常生活的旅行者。",
    "Explore China Your Way": "用你的方式探索中国",
    "Choose your way in.": "选择一种更适合你的旅行方式。",
    "Local China Days": "本地生活日",
    "Markets, meals, local rhythms.": "市场、家常饭和本地生活节奏。",
    "Private Custom Trips": "私人定制旅行",
    "Flexible routes and local support.": "灵活路线和本地支持。",
    "Heritage & Craft": "文化与手作",
    "Hands-on culture and craft.": "亲手体验文化和传统手作。",
    "Hiking & Nature": "徒步与自然",
    "Soft hiking and nature routes.": "轻徒步和自然路线。",
    "Family & Kids": "亲子家庭",
    "Comfortable family travel.": "更舒服的家庭旅行。",
    "Where We Can Help": "我们可以协助的地区",
    "Local access": "本地资源",
    "Private planning": "私人规划",
    "English-friendly support": "英文友好支持",
    "Flexible experiences": "灵活体验",
    "Plan Your China Experience": "规划你的中国旅行",
    "Plan My Trip": "规划我的行程",
    "Explore Experiences": "查看体验",
    "Explore Local Days →": "查看本地生活日 →",
    "Plan My Trip →": "规划我的行程 →",
    "Craft Experiences →": "查看文化手作 →",
    "Nature Routes →": "查看自然路线 →",
    "Family Trips →": "查看家庭旅行 →",

    "A Day in Local China": "在中国过本地的一天",
    "Local rhythms, everyday moments": "本地节奏，日常时刻",
    "Half-day and full-day local life experiences built around food, markets, home-style meals, local leisure, village life, and everyday routines.": "围绕食物、市场、家常饭、本地休闲、乡村生活和日常节奏安排的半日或一日体验。",
    "Add a Local Day": "加入本地生活日",
    "Send My Trip Idea": "发送我的旅行想法",
    "Local Day Ideas": "本地生活日想法",
    "How It Works": "流程如何进行",
    "Good fit if:": "适合你，如果：",
    "You may not need this if:": "你可能不需要，如果：",
    "Want to add a local day to your China trip?": "想在中国行程里加入本地生活日？",

    "Private Custom Trips in China": "中国私人定制旅行",
    "Private China planning for travelers who want a realistic route, flexible local support, and help only where it actually matters.": "为希望路线现实、支持灵活、只在真正需要处获得帮助的旅行者提供私人中国行程规划。",
    "Send Your Trip Idea": "发送你的旅行想法",
    "Get a Free Trip Check": "获取免费行程检查",
    "How We Can Help": "我们可以如何帮你",
    "Custom Routes": "定制路线",
    "Trip Check": "行程检查",
    "Driver Support": "司机支持",
    "Local Guide Days": "本地向导日",
    "Flexible Support": "灵活支持",
    "Have a rough plan already?": "已经有大致计划了吗？",
    "Send My Trip Details": "发送我的行程信息",

    "Heritage & Craft Experiences in China": "中国文化与手作体验",
    "Hands-on cultural experiences with tea, craft, wellness traditions, artisan studios, and living heritage across China.": "围绕茶、手作、养生传统、匠人工作室和生活中的文化传承安排的体验。",
    "Ask About Craft Days": "咨询手作体验",
    "Explore Heritage Ideas": "查看文化体验想法",
    "Experience Ideas": "体验想法",
    "Tea Experience": "茶体验",
    "Incense Making": "制香体验",
    "Ceramics & Pottery": "陶瓷与陶艺",
    "Textile & Dyeing": "织物与染色",
    "Tai Chi & Martial Arts": "太极与武术",
    "Chinese Medicine Culture": "中医文化",
    "Calligraphy & Painting": "书法与绘画",
    "Paper & Printmaking": "纸艺与版画",
    "Seasonal Folk Arts": "节令民俗手作",
    "Artisan Studio Visits": "匠人工作室拜访",
    "Want to add culture or craft to your China trip?": "想在中国行程里加入文化或手作体验？",

    "Hiking & Nature Trips in China": "中国徒步与自然旅行",
    "Soft hiking, nature days, local support": "轻徒步、自然日和本地支持",
    "Soft hiking routes, village walks, mountain days, and nature-based China trips planned with realistic pacing, local support, and flexible comfort.": "轻徒步路线、村庄散步、山野一日和自然主题行程，按现实节奏、本地支持和舒适度来安排。",
    "Ask About Nature Routes": "咨询自然路线",
    "Soft Hiking Routes": "轻徒步路线",
    "Great Wall Hiking": "长城徒步",
    "Yunnan Village Walks": "云南村庄散步",
    "Zhangjiajie & Guilin Nature": "张家界与桂林自然路线",
    "Seasonal Nature Trips": "季节性自然旅行",
    "Want to add nature to your China trip?": "想在中国行程里加入自然路线？",

    "Family & Kids Trips in China": "中国亲子家庭旅行",
    "Family travel, slower pacing, easier days": "家庭旅行、慢一点的节奏、更轻松的日子",
    "Comfortable China trips for families with children, older parents, or mixed travel needs — planned with realistic pacing, easier transport, and room to rest.": "为带孩子、带长辈或需求混合的家庭安排更舒服的中国旅行，节奏现实、交通更轻松，也留出休息时间。",
    "Plan a Family Route": "规划家庭路线",
    "Ask About Family Travel": "咨询家庭旅行",
    "Family Routes": "家庭路线",
    "Kids-Friendly Days": "适合孩子的日子",
    "Older Parents Support": "长辈出行支持",
    "Theme Park Add-ons": "主题乐园搭配",
    "Comfort Planning": "舒适度规划",
    "Planning China with family?": "正在计划家庭中国行？",

    "China Travel Questions": "中国旅行问答",
    "Practical planning notes for travelers who want a smoother, less confusing China trip.": "给想把中国行程安排得更顺、更清楚的旅行者的实用规划笔记。",
    "Planning Q&A": "规划问答",
    "Get a Free Route Check": "获取免费路线检查",
    "Read more": "继续阅读",
    "Back to Travel Questions": "返回旅行问答"
  };

  var originalText = new WeakMap();

  function translateTextNodes(root, lang) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentElement;
        if (!parent || parent.closest("script, style, noscript")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      var base = originalText.get(node);
      var trimmed = base.trim();
      if (!textMap[trimmed]) {
        if (lang === "en") node.nodeValue = base;
        return;
      }
      if (lang === "zh") {
        node.nodeValue = base.replace(trimmed, textMap[trimmed]);
      } else {
        node.nodeValue = base;
      }
    });
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var key = element.getAttribute("data-i18n");
      if (!element.dataset.i18nEn) element.dataset.i18nEn = element.textContent;
      element.textContent = lang === "zh" && translations[key] ? translations[key] : element.dataset.i18nEn;
    });
    translateTextNodes(document.body, lang);
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("text-warm-50", active);
      button.classList.toggle("text-warm-50/55", !active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    localStorage.setItem("livedChinaLanguage", lang);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var saved = localStorage.getItem("livedChinaLanguage") || "en";
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-lang"));
      });
    });
    applyLanguage(saved === "zh" ? "zh" : "en");
  });
})();
