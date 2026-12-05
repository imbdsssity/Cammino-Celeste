export const words = {
  en: {
    skip: "Skip to content", mainNav: "Main navigation", dayNav: "Walking days", map: "Interactive map of the recorded route",
    route: "The route", notes: "Field notes", encounters: "Encounters", close: "Close",
    heroRegion: "FRIULI VENEZIA GIULIA, ITALY", heroTitle: "Cammino Celeste", heroSubtitle: "What the Road Remembers",
    heroDescription: "Seven days on foot, from the Friulian plain to the Julian Alps. Follow a walker’s route through roadside shrines, border villages and the traces people leave behind.",
    heroCredit: "Kapela Zita, Julian Alps · Photograph by Erxi Yu", explore: "Explore the route",
    routeKicker: "The walking atlas", routeTitle: "Seven days on the road",
    routeDescription: "About 187 km from Cervignano to Camporosso. Choose a day to follow the recorded path, see the terrain and find the places along the way.",
    fullRoute: "Full route", mapCaption: "Recorded walk · simplified GPS trace", tileError: "Basemap unavailable. The recorded trail is still visible.",
    routeError: "The route data could not be loaded.", readNotes: "Read the field notes", profile: "Elevation profile", profileAlt: "Recorded elevation along this day’s route",
    notesKicker: "Observations from the walk", notesDescription: "Photographs, small observations and places to look up along the way.",
    fullChapter: "Read the full chapter", fieldPrompt: "Add a field note", notePrivacy: "Saved in this browser.", noteUnavailable: "This browser could not save your note.",
    fictionKicker: "Interactive fiction", storiesTitle: "Encounters along the way",
    storiesDescription: "Pause in three places from the walk. Each short scene draws on a related SillyTavern story and lets you choose what to ask or leave unsaid.",
    fieldStops: "Field stops", enterFiction: "Enter the fictional scene", previousDay: "Previous day", nextDay: "Next day", fieldNav: "Move between walking days", fictionLabel: "Fictional encounter", showDay: "See the day on the map",
    sourceKicker: "Read and plan", sources: "Sources",
    sourceDescription: "The atlas follows Erxi Yu’s recorded walk, including personal detours and shortcuts. Check the official Cammino Celeste site for the current itinerary, tracks and practical information.",
    officialRoute: "Official Italian itinerary", officialMaps: "Official maps, GPX and guide", olderGuide: "English guide translation · earlier edition",
    fullTravelogue: "All seven travelogue chapters", footer: "Travelogue and photographs by Erxi Yu", backTop: "Back to top ↑",
    night: "Switch to dark mode", light: "Switch to light mode"
  },
  zh: {
    skip: "跳至正文", mainNav: "主导航", dayNav: "徒步日程", map: "实走路线互动地图",
    route: "路线", notes: "田野笔记", encounters: "沿途相遇", close: "关闭",
    heroRegion: "意大利 · 弗留利－威尼斯朱利亚", heroTitle: "Cammino Celeste", heroSubtitle: "道路记得什么",
    heroDescription: "从弗留利平原走到朱利安阿尔卑斯山。沿着七天的徒步轨迹，走过路边神龛、边境村庄，以及人们留在路上的痕迹。",
    heroCredit: "朱利安阿尔卑斯山，齐塔小堂 · 俞二熙摄", explore: "探索路线",
    routeKicker: "徒步地图", routeTitle: "在路上的七天", routeDescription: "从切尔维尼亚诺到坎波罗索，约 187 公里。选择一天，查看实走路线、海拔变化和沿途地点。",
    fullRoute: "全程", mapCaption: "实走路线 · 简化 GPS 轨迹", tileError: "底图暂不可用，仍可查看实走轨迹。",
    routeError: "无法加载路线数据。", readNotes: "阅读田野笔记", profile: "海拔剖面", profileAlt: "当天实走路线的海拔变化",
    notesKicker: "沿途所见", notesDescription: "照片、一路上的观察，以及可以进一步查阅的地点。",
    fullChapter: "阅读完整游记", fieldPrompt: "写一条田野笔记", notePrivacy: "笔记保存在当前浏览器中。", noteUnavailable: "当前浏览器无法保存笔记。",
    fictionKicker: "互动小说", storiesTitle: "沿途相遇",
    storiesDescription: "在旅途中的三个地方停一停。每段短场景取材于一张相关的 SillyTavern 角色卡，由你决定问什么，又有什么暂且不说。",
    fieldStops: "沿途停留点", enterFiction: "进入虚构场景", previousDay: "前一天", nextDay: "后一天", fieldNav: "查看前后日程", fictionLabel: "虚构场景", showDay: "在地图上查看当天路线",
    sourceKicker: "延伸阅读与出行资料", sources: "资料来源",
    sourceDescription: "这张地图采用俞二熙的实走轨迹，其中包括绕行和抄近路的路段。最新行程、轨迹和实用信息请查阅 Cammino Celeste 官网。",
    officialRoute: "意大利段官方路线", officialMaps: "官方地图、GPX 与指南", olderGuide: "中文路线指南译本 · 基于较早版本",
    fullTravelogue: "七天完整游记", footer: "游记与摄影：俞二熙", backTop: "返回顶部 ↑",
    night: "切换至深色模式", light: "切换至浅色模式"
  }
};

const photoBase = "https://img.sszlzzz.uk/Picgo/Cammino%20Celeste/";
const photo = (file, en, zh) => ({src: photoBase + file + ".webp", label: {en, zh}});
const place = (url, en, zh) => ({url, label: {en, zh}});

export const days = [
  {
    from: "Cervignano del Friuli", to: "Cormòns", short: "Cormòns", km: 32,
    title: {en: "From the plain to Cormòns", zh: "从平原走到科尔蒙斯"},
    summary: {en: "Roadside Madonnas and farm roads give way to the hill above Borgnano and the wine town of Cormòns.", zh: "从路边的圣母像和田间小路，走到博尔尼亚诺的山丘，再进葡萄酒小镇科尔蒙斯。"},
    note: {en: "The official route begins in Aquileia. This walk joins it from Cervignano, crosses the plain through Aiello and Medea, and passes two churches in Borgnano dedicated to Santa Fosca. In Aiello, the collection of rural objects includes a classroom used by visiting schoolchildren.", zh: "官方路线从阿奎莱亚出发。这趟旅程从切尔维尼亚诺接入，经艾耶洛和梅代亚穿过平原，再经过博尔尼亚诺两座供奉圣福斯卡的教堂。在艾耶洛，收藏乡村器物的博物馆里还有一间供来访学生使用的教室。"},
    photos: [
      photo("1zPg-jxBS7jJ4A_J4-MOHGvXYekpAS-50", "Cormòns at dusk", "暮色中的科尔蒙斯"),
      photo("1Tr0NsR4P-3RaMJNVdGPmEbjUNrnp75Q-", "Roadside Madonna, Capo di Sopra", "卡波迪索普拉路口的圣母像"),
      photo("1hK4jA9reoR5x8N520nou7HZ9SFP9thm-", "A pilgrimage marker near Medea", "梅代亚附近的朝圣路标")
    ],
    places: [
      place("https://www.chiesacormons.it/content/parrocchia-di-borgnano", "Santa Fosca churches · Borgnano parish", "圣福斯卡教堂 · 博尔尼亚诺堂区"),
      place("https://www.chiesacormons.it/node/14", "Rosa Mistica · Cormòns parish", "玫瑰圣母圣所 · 科尔蒙斯堂区"),
      place("https://annuariocattolico.it/enti/39984/?kec=par-parrocchia-di-sant-adalberto-cormons", "Sant’Adalberto · Catholic directory", "圣阿达尔贝托堂 · 意大利天主教名录")
    ],
    fieldStops: [{
      id: "borgnano",
      noteKey: "note-1",
      title: {en: "Borgnano’s two Santa Fosca churches", zh: "博尔尼亚诺的两座圣福斯卡教堂"},
      introduction: {en: "After the Ara Pacis Mundi, the path descends past a small chapel on the wooded slope. In Borgnano’s main square, the parish church bears the same name. Compare the two entrances and where each building’s bell structure sits. The parish’s account of Fosca tells of Maura alongside her.", zh: "从和平祭坛往下走，先经过林坡上的一座小堂。到了博尔尼亚诺的村中广场，还有一座同名的堂区教堂。看看两处入口，再找找钟分别架在什么位置。堂区讲述福斯卡的传说时，也提到与她同行的毛拉。"},
      prompt: {en: "If you could leave the next walker one line about each church, which detail would you use to tell them apart?", zh: "如果只能为每座教堂留一句话，你会记下什么，让下一位徒步者分清两处？"},
      credit: {en: "Photographs by Erxi Yu · 27 June 2026", zh: "俞二熙摄 · 2026 年 6 月 27 日"},
      photos: [
        {
          src: "assets/borgnano-santa-fosca-hill.webp", width: 900, height: 1200,
          label: {en: "Chiesetta di Santa Fosca sul colle", zh: "山上的圣福斯卡小堂"},
          detail: {en: "Two trees frame the low porch. The bell gable rises straight from the roof.", zh: "两棵树夹着低矮的门廊，钟墙从屋脊上伸出。"},
          source: place("https://www.chiesacormons.it/content/chiesetta-di-santa-fosca-sul-colle", "Hill chapel · parish history", "山上小堂 · 堂区史料")
        },
        {
          src: "assets/borgnano-santa-fosca-parish.webp", width: 900, height: 1200,
          label: {en: "Chiesa Parrocchiale di Santa Fosca", zh: "村里的圣福斯卡堂区教堂"},
          detail: {en: "Stone steps lead up to the decorated façade. The square bell tower stands to its left.", zh: "几级石阶通向有浮饰的正立面，方形钟楼立在左侧。"},
          source: place("https://www.chiesacormons.it/content/chiesa-parrocchiale-di-santa-fosca", "Village church · parish history", "村中教堂 · 堂区史料")
        }
      ]
    }, {
      id: "cormons",
      title: {en: "Rosa Mistica from the square and the lane", zh: "从广场与街巷看玫瑰圣母圣所"},
      introduction: {en: "At the end of Day 1, look across Piazza Libertà to the twin towers of Rosa Mistica. From one of the streets nearby, the domes still give the church away, though the door and the people passing through it disappear behind the houses. Compare the two views before you help write a caption in the scene.", zh: "第一天走到科尔蒙斯，在自由广场上抬头，就能看见玫瑰圣母圣所的两座钟楼。从附近的街巷回望，圆顶依然认得出来，入口和从门前经过的人却被房屋挡住了。进场景帮人写照片说明之前，先看看这两个角度。"},
      prompt: {en: "What would you put in the caption to help someone place the photograph taken from the lane?", zh: "如果要给巷子里拍的那张照片写说明，你会写下什么，好让别人认出这是哪里？"},
      credit: {en: "Photographs by Erxi Yu · 27 June 2026", zh: "俞二熙摄 · 2026 年 6 月 27 日"},
      photos: [
        {
          src: "assets/cormons-rosa-mistica.webp", width: 840, height: 1120,
          label: {en: "Rosa Mistica from Piazza Libertà", zh: "自由广场上的玫瑰圣母圣所"},
          detail: {en: "The front door, round window and two domes can all be seen from the square.", zh: "从广场上可以同时看见正门、圆窗和两座钟楼的圆顶。"},
          source: place("https://www.chiesacormons.it/node/14", "Rosa Mistica · Cormòns parish", "玫瑰圣母圣所 · 科尔蒙斯堂区")
        },
        {
          ...photo("1zPg-jxBS7jJ4A_J4-MOHGvXYekpAS-50", "The towers between the houses", "房屋之间的两座钟楼"), width: 1600, height: 1200,
          detail: {en: "From the lane at dusk, the domes appear above the roofs and the entrance is out of sight.", zh: "傍晚从巷中望去，圆顶露在屋檐上方，入口已经看不见了。"}
        }
      ]
    }]
  },
  {
    from: "Cormòns", to: "Cividale del Friuli", short: "Cividale", km: 35,
    title: {en: "Vineyards and Castelmonte", zh: "葡萄园与卡斯泰尔蒙特"},
    summary: {en: "The Collio vineyards lead to Castelmonte’s sanctuary before the descent to Cividale.", zh: "穿过科利奥的葡萄园，登上卡斯泰尔蒙特圣所，再下行至奇维达莱。"},
    note: {en: "Roses grow beside the vines, and a weathered cycling map still advertises the Collio. Above the Natisone Valley, an iron cross stands outside the sanctuary at Castelmonte. The road then drops to Cividale.", zh: "葡萄藤旁种着玫瑰，褪色的骑行地图上仍印着科利奥的名字。纳蒂索内河谷上方，卡斯泰尔蒙特圣所外立着一座铁十字架。从这里下行便到了奇维达莱。"},
    prompt: {en: "What does a sign explain to a visitor that someone who lives here might already know?", zh: "路牌会告诉外来者什么？又有哪些事是当地人早已习惯的？"},
    photos: [
      photo("1ii5lSAwNQqAUWjh24TV1D1nzGlFxVxLz", "A wine estate in the Collio", "科利奥的葡萄酒庄"),
      photo("1tcG6EcB_tnSgrnsi4DiR9aczQFyZ2bm7", "The iron cross at Castelmonte", "卡斯泰尔蒙特的铁十字架"),
      photo("1xTPJpHtFFG-jSfWt-0SfbS2C258jvsyx", "San Pietro and San Biagio, Cividale", "奇维达莱的圣伯多禄与圣巴拉削教堂")
    ],
    places: [
      place("https://www.santuariocastelmonte.it/", "Sanctuary of Castelmonte", "卡斯泰尔蒙特圣所官网"),
      place("https://www.turismofvg.it/arte-e-cultura/cividale-e-valli-del-natisone/santuario-della-madonna-di-castelmonte", "Castelmonte · regional tourism office", "卡斯泰尔蒙特 · 弗留利旅游局")
    ],
    fieldStops: [{
      id: "castelmonte",
      title: {en: "The approach to Castelmonte", zh: "走近卡斯泰尔蒙特"},
      introduction: {en: "On the climb, the sanctuary first appears above the trees, with the bell tower rising among the roofs. At the entrance, the stone marker of the Black Madonna is close enough to photograph at arm’s length. Imagine choosing one of these views for a postcard before you sit down with Elena and Suor Margherita.", zh: "沿路上行，先是隔着树梢看见圣所，钟楼从一排屋顶间升起。到了入口，刻着黑圣母的石碑就在伸手可及的地方。等会儿你会遇见埃莱娜和玛格丽塔修女。在坐下来之前，想想你会选哪一景放在明信片上。"},
      prompt: {en: "Which view would you send to someone who has walked here before? What might they recognise?", zh: "如果收信人以前走过这条路，你会寄哪张照片？对方可能认出什么？"},
      credit: {en: "Photographs by Erxi Yu · 28 June 2026", zh: "俞二熙摄 · 2026 年 6 月 28 日"},
      photos: [
        {
          src: "assets/castelmonte-approach.webp", width: 1120, height: 840,
          label: {en: "Castelmonte from the approach", zh: "上山途中望见的卡斯泰尔蒙特"},
          detail: {en: "The bell tower and houses follow the rise of the hill above the wooded slope.", zh: "钟楼与房屋沿着林坡上方的山势排开。"},
          source: place("https://www.santuariocastelmonte.it/", "Castelmonte · sanctuary website", "卡斯泰尔蒙特 · 圣所官网")
        },
        {
          ...photo("1KhPdfCIQerCZffIDdOvO3hVwJEWPP_VE", "Stone marker of the Black Madonna", "黑圣母石碑"), width: 1200, height: 1600,
          detail: {en: "The carved figure stands beside the entrance steps, where a passing walker can stop to look.", zh: "石像立在入口台阶旁，路过的人可以停下来细看。"},
          source: place("https://www.camminoceleste.eu/camita/monumenti/monumenti_eng.php", "Cammino Celeste · route monuments", "Cammino Celeste · 朝圣路纪念碑")
        }
      ]
    }]
  },
  {
    from: "Cividale del Friuli", to: "Prossenicco", short: "Prossenicco", km: 28,
    title: {en: "A road near the border", zh: "沿着边境公路"},
    summary: {en: "Hill villages, intersecting pilgrimage signs and an unexpected dinner in Prossenicco.", zh: "山间村庄、彼此交汇的朝圣路标，还有在普罗塞尼科吃到的一顿意外晚餐。"},
    note: {en: "A shrine survives near the ruins of a former Guardia di Finanza camp. Farther on, route signs point to both the Cammino Celeste and the Cammino Mariano. The day ends in Prossenicco, where the walker finds a meal and a room.", zh: "一处意大利财政宪兵旧营地旁，神龛仍在。再往前，路牌分别指向 Cammino Celeste 和 Cammino Mariano。当天在普罗塞尼科落脚，旅人找到了一顿晚饭和一间房。"},
    prompt: {en: "What kinds of passage are remembered by a military ruin, a shrine and a route marker?", zh: "营地遗址、神龛和路标，各自记住了哪些曾经经过这里的人？"},
    photos: [
      photo("1KAycpEhgc48rhXEhJdPZUwZFPRzggw65", "War memorial in Prossenicco", "普罗塞尼科的一战纪念雕塑"),
      photo("1KAqWGY0dCTUua6ldTkPnpmh-9k1TVIm5", "Cammino Celeste plaque near Masarolis", "马萨罗利斯附近的朝圣路铭牌"),
      photo("1dBc-VFwHuVoUxvybhCDYVl_oyNafUEtJ", "Shrine near the former border camp", "旧边境营地旁的神龛")
    ],
    places: [place("https://www.turismofvg.it/it/active/itinerario-dall-antico-ponte-romano-di-montemaggiore-a-prossenicco", "Prossenicco and Montemaggiore · regional tourism office", "普罗塞尼科与蒙特马焦雷 · 弗留利旅游局")]
  },
  {
    from: "Prossenicco", to: "Ricovero Casera Nischiuarch", short: "Nischiuarch", km: 22,
    title: {en: "A night in the mountains", zh: "山中一夜"},
    summary: {en: "Above Montemaggiore, views open towards the Kanin massif before the walk reaches a mountain shelter.", zh: "越过蒙特马焦雷后，视野向卡宁山群敞开，最后抵达一间山间避难所。"},
    note: {en: "The photographs move from abandoned houses and a village bridge to the Kanin massif. In the shelter at Nischiuarch, a reception desk stands ready even when nobody is there to receive anyone.", zh: "照片从废弃的房屋和村前的小桥，一路拍到卡宁山群。尼斯丘阿尔克避难所里设有接待桌，桌后却没有人。"},
    prompt: {en: "What detail in a shelter tells you that someone expected you to arrive?", zh: "避难所里的哪个细节让你觉得，有人预料到旅人会来？"},
    photos: [
      photo("1ZF2Wqwg236KoEll_w-tFjLMJ00J5buO-", "Casera Nischiuarch shelter", "尼斯丘阿尔克山间避难所"),
      photo("1ZKaOArtCyiGxZ1DG3AJl3IPYpcrvUihF", "Montemaggiore", "蒙特马焦雷"),
      photo("15IketgNk-WRBTpLIjK3-Unc47jlPjv-w", "The Kanin massif on the Italian–Slovenian border", "意大利与斯洛文尼亚边境的卡宁山群")
    ],
    places: [place("https://www.parcoprealpigiulie.it/en/", "Julian Prealps Nature Park", "朱利安前阿尔卑斯自然公园")]
  },
  {
    from: "Ricovero Casera Nischiuarch", to: "Dogna", short: "Dogna", km: 30,
    title: {en: "Down through the valleys", zh: "沿山谷下行"},
    summary: {en: "From the shelter through Val Resia and Val Raccolana, then into Dogna.", zh: "离开避难所，经雷西亚与拉科拉纳山谷，走进多尼亚。"},
    note: {en: "Shrines and village churches recur through Val Resia. On the approach to Dogna, the old station and a suspension bridge mark different ways of crossing the same stretch of country.", zh: "雷西亚河谷一路可见神龛和村里的教堂。接近多尼亚时，旧火车站与吊桥先后出现，记录了人们穿过这片地方的不同方式。"},
    prompt: {en: "What changes when the same valley is seen from a footbridge instead of a passing train?", zh: "从步行桥上看山谷，和坐在驶过的火车上看，会看到哪些不同的东西？"},
    photos: [
      photo("17KcFhfBCv2E6XRD__S4xGn_ODdrjU97a", "The Raccolana Valley", "拉科拉纳山谷"),
      photo("15pgUSxzfcL3o5n2PXmi8QNC3_JlxwFUr", "Looking down on the blue river", "俯瞰湛蓝的河流"),
      photo("1b5TKuQxWHQfGzyhCFomTKTEbzYIOn9Xf", "Dogna’s suspension bridge", "多尼亚的吊桥")
    ],
    places: [place("https://www.parcoprealpigiulie.it/it/principale/attivita/strutture-del-parco/centro-visite-di-resia", "Val Resia · Julian Prealps Nature Park", "雷西亚河谷 · 朱利安前阿尔卑斯自然公园")]
  },
  {
    from: "Dogna", to: "Valbruna", short: "Valbruna", km: 29,
    title: {en: "Photographs on a wartime ridge", zh: "战时山脊上的旧照片"},
    summary: {en: "Old photographs, First World War fortifications and a small chapel mark the way to Valbruna.", zh: "走向瓦尔布鲁纳，途经旧照片、一战工事和一座小堂。"},
    note: {en: "Along the Dogna Valley, historic photographs are displayed where the original photographers stood. Higher up are wartime fortifications and Kapela Zita, a small chapel with a view across the mountains.", zh: "多尼亚山谷把历史照片陈列在当年的拍摄地点。往高处走，可以看见战时工事，以及面向群山的齐塔小堂。"},
    prompt: {en: "If you stood where one of the old photographs was taken, what would be outside its frame today?", zh: "如果站在拍摄旧照片的地方，今天有什么东西会留在画框之外？"},
    photos: [
      photo("1vDFiKuSchoyqP_IdDfpKwQFUweNOrW9l", "Kapela Zita", "齐塔小堂"),
      photo("1jn2i0Ohs6DO0gcUqhdJas8Qvdj5ioHKa", "A historical photograph displayed beside the road", "路边陈列的历史照片"),
      photo("18K8Q2xAxQQ4MnS8oQx_AiCcFFALlUL8E", "First World War bunkers on the mountainside", "山坡上的一战碉堡")
    ],
    places: [place("https://www.turismofvg.it/en/dogna?LangSetCMS=en", "Dogna · regional tourism office", "多尼亚 · 弗留利旅游局")]
  },
  {
    from: "Valbruna", to: "Monte Lussari → Camporosso", short: "Monte Lussari", km: 11,
    title: {en: "The sanctuary on Monte Lussari", zh: "卢萨里山上的圣所"},
    summary: {en: "A steep final ascent to the sanctuary, followed by the descent to Camporosso.", zh: "最后一段陡坡通向山顶圣所，随后下行到坎波罗索。"},
    note: {en: "This walk approaches the sanctuary along a ski run and descends towards Camporosso. On the descent, devotional images and QR-linked audio tell Bible stories to people walking past.", zh: "这趟徒步沿雪道登上圣所，再向坎波罗索下行。下山途中，路边的宗教图像和二维码音频向经过的旅人讲述《圣经》故事。"},
    prompt: {en: "Which object or inscription would you use to describe where this walk ended for you?", zh: "如果用一样物件或一段铭文来写下旅程的终点，你会选哪一个？"},
    photos: [
      photo("13orUG9gUs-KpHUq1qPfZqeg9vHoINUJD", "Monte Lussari", "卢萨里山"),
      photo("19QY4c6YdaoNMqQkA-LT0j7-X63KCFfBU", "Inside the sanctuary", "卢萨里山圣所内景"),
      photo("1vl5DBHtKLzfQ8LIJ9f4YHo7F3iZLMSYd", "The ski run from Valbruna", "从瓦尔布鲁纳上山的雪道")
    ],
    places: [place("https://www.santuariodelmontelussari.it/il-santuario/", "Sanctuary of Monte Lussari", "卢萨里山圣所官网")]
  }
];

export const stories = [
  {
    day: 1,
    fieldStop: "borgnano",
    startLabel: {en: "Start at the two churches", zh: "先看看两座教堂"},
    title: {en: "Fusca & Maura — One Life, One Glory", zh: "福斯卡与毛拉：同生同荣"},
    place: {en: "Borgnano · Day 1", zh: "博尔尼亚诺 · 第一天"},
    teaser: {en: "Two churches carry Fosca’s name. At the village church, a woman packing away chairs asks where you heard Maura’s.", zh: "两座教堂都以福斯卡命名。村里的教堂外，一位收折叠椅的女人问你是在哪儿听见毛拉这个名字的。"},
    scene: {en: "A woman is folding chairs by the stone steps of the parish church. You mention that you passed Santa Fosca on your way into the village. She glances toward the hill. “The one with the little porch?” When you ask about Maura, she rests the next chair against her knee. “Where did you hear her name?”", zh: "堂区教堂的石阶旁，一位女人正收起折叠椅。你提到进村前经过了圣福斯卡教堂，她朝山上看了一眼。“有个小门廊的那座？”你问起毛拉时，她把手里的椅子靠在膝上。“你在哪儿听过这个名字？”"},
    choices: [
      [{en: "Ask who told the story on the way up", zh: "问她以前是谁在上山路上讲这个故事"}, {en: "“My aunt. She used to stop under the trees to catch her breath. That’s about where she’d get to Maura.” The woman sets the chair down. “I could take you as far as the porch, if you want to hear how she started.”", zh: "“我姨妈。她走到树底下总要停一停，喘口气。故事也差不多讲到毛拉了。”女人放下椅子。“你要是想听她怎么开头，我可以陪你走到门廊那儿。”"}],
      [{en: "Ask what to write beside the village church", zh: "问她村里这座教堂该怎么记"}, {en: "“Write ‘the one in the square’ first. People will know where to go.” She lifts a chair off the bottom step so somebody can pass. “If you put Maura beside Fosca, leave room for who told you about her.”", zh: "“先写‘广场上那座’，人家就知道往哪儿走。”她把最下面一级台阶上的椅子搬开，给路过的人让出地方。“要是你想把毛拉写在福斯卡旁边，也留一行，记下是谁跟你讲的。”"}]
    ]
  },
  {
    day: 1,
    fieldStop: "cormons",
    startLabel: {en: "Start at Rosa Mistica", zh: "先到玫瑰圣母圣所"},
    title: {en: "The Names We Leave", zh: "留下谁的名字"},
    place: {en: "Cormòns · Day 1", zh: "科尔蒙斯 · 第一天"},
    teaser: {en: "By Rosa Mistica, a woman sorts photos for a parish display and asks you about a name pencilled on the back.", zh: "玫瑰圣母圣所旁，一位女人在整理堂区展览要用的照片。她问你怎么看其中一张背面的铅笔字。"},
    scene: {en: "By the door you saw from the square, a woman is slipping photographs into envelopes for a parish display. In one, two women carry a table through a doorway. On the back someone has written the name of the woman who lent the table. “I can tell which door that is,” the woman says. “What would you put below the picture?”", zh: "你从广场上看见的那扇门旁，有位女人正把堂区展览要用的照片装进纸袋。一张照片里，两个女人抬着桌子走过一道门。有人在背面写下了借出桌子的女人的名字。“这是哪扇门，我认得。”她问你，“你会在这张照片底下写什么？”"},
    choices: [
      [{en: "Ask who carried the table", zh: "问她抬桌子的两个人是谁"}, {en: "She turns the photograph over again. “I know the woman facing us. The one with her back turned might still be here on Sunday. I’ll show her before we put it up.”", zh: "她又把照片翻了回来。“面朝镜头的那个我认识。背对镜头的那个，说不定星期天也来。我先拿给她看看，再挂起来。”"}],
      [{en: "Ask how the caption will be used", zh: "问她这段说明会用在哪里"}, {en: "“On the wall for a week. Then the family takes the picture home.” She pulls an unmarked envelope from the stack. “I’ll put a copy in here so they can tell us what they remember.”", zh: "“在墙上挂一周，就让家里人把照片带回去。”她从一沓纸袋里抽出一个没写字的，“我在这里留一张复印件。他们想起什么，还可以来告诉我们。”"}]
    ]
  },
  {
    day: 2,
    fieldStop: "castelmonte",
    startLabel: {en: "Start on the way up to Castelmonte", zh: "从上山的路走起"},
    title: {en: "She Prays on the Mountain · Dove Lei Prega", zh: "她在山上祈祷 · Dove Lei Prega"},
    place: {en: "Castelmonte · Day 2", zh: "卡斯泰尔蒙特 · 第二天"},
    teaser: {en: "At the sanctuary, Elena has a postcard to write. Suor Margherita has a few minutes before she has to go inside.", zh: "在圣所外，埃莱娜想写一张明信片。玛格丽塔修女进门前，还有几分钟可以坐一会儿。"},
    scene: {en: "The front of Elena’s postcard shows the sanctuary from below, much as it looked on the climb. She turns it over to write on her knee, but it slips every time she reaches the last line. Suor Margherita slides a folded leaflet underneath it and sets her bag at the far end of the bench. Elena looks up. “Do you need to sit down?”", zh: "埃莱娜手里的明信片上，是从山下仰望圣所的景象，和你一路走上来时所见的差不多。她翻过卡片，搁在膝上写，写到最后一行就往下滑。玛格丽塔修女把折好的传单垫在下面，把包放到长椅另一头。埃莱娜抬起头：“你要坐坐吗？”"},
    choices: [
      [{en: "Sit down and ask about the postcard", zh: "坐下来，问问那张明信片"}, {en: "“It’s for someone who used to come up here.” Elena waits for the ink to dry. “I haven’t decided if I’ll post it.” Margherita moves her bag to make room for you.", zh: "“写给以前常上来的人。”埃莱娜等着墨水干，“还没想好要不要寄。”玛格丽塔把包挪开，给你留了个位置。"}],
      [{en: "Sit with them for a moment", zh: "陪她们坐一会儿"}, {en: "Margherita moves her bag. By the time she stands to return inside, Elena has written the last line. She keeps the card face down under her hand.", zh: "玛格丽塔挪开了包。等她起身回去时，埃莱娜已经写完了最后一行。她把明信片翻过去，留在自己的手掌下面。"}]
    ]
  }
];

export const sources = [
  ["officialRoute", "https://www.camminoceleste.eu/camita/camita_eng.php"],
  ["officialMaps", "https://www.camminoceleste.eu/materiale/materiale_eng.php"],
  ["olderGuide", {en: "https://docs.google.com/document/d/1DNcG5xW-XJKGuGvNCKuWUKzAhqBEfdGT/edit?usp=drive_link", zh: "https://docs.google.com/document/d/1ZemN97d8vEcX1A4Ap3ekY64e0r6GBB-_/edit?usp=drive_link"}],
  ["fullTravelogue", {en: "https://www.erxiyu.com/travel/", zh: "https://www.erxiyu.com/zh/travel/"}]
];
