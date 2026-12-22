window.ROUTES = [
  {
    id: "g1", cat: "国内游", tag: "西藏长线", tagColor: "",
    img: "images/p06.jpg", title: "秘境西藏 · 拉萨林芝11日",
    desc: "布达拉宫 · 雅鲁藏布大峡谷 · 鲁朗林海",
    price: 4680, origin: "拉萨", days: "11日", tourType: "跟团游",
    bookTime: "提前15天以上预定", payType: "现金、信用卡、支付宝、银联在线", code: "GL001",
    highlights: ["布达拉宫、大昭寺经典人文线路", "雅鲁藏布大峡谷与鲁朗林海自然风光", "藏式住宿与高原用车全程安排"],
    itinerary: [
      { day: "D1", title: "抵达拉萨", desc: "接机入住酒店，适应高原气候，逛八廓街，晚餐藏式风味。" },
      { day: "D2", title: "拉萨市内", desc: "参观布达拉宫、大昭寺，远眺药王山，感受藏传佛教文化。" },
      { day: "D3", title: "拉萨—林芝", desc: "沿尼洋河前往林芝，沿途观景，入住鲁朗林海一带。" },
      { day: "D4", title: "大峡谷环线", desc: "深入雅鲁藏布大峡谷，观南迦巴瓦峰，返回林芝。" }
    ]
  },
  {
    id: "g2", cat: "国内游", tag: "云南长线", tagColor: "teal",
    img: "images/p09.jpg", title: "风花雪月 · 大理洱海环游",
    desc: "洱海骑行 · 双廊古镇 · 玉龙雪山",
    price: 4080, origin: "大理", days: "8日", tourType: "跟团游",
    bookTime: "提前10天以上预定", payType: "现金、信用卡、支付宝", code: "GL002",
    highlights: ["洱海生态廊道骑行观海", "双廊、喜洲古镇人文漫游", "玉龙雪山景区冰川公园游览"],
    itinerary: [
      { day: "D1", title: "抵达大理", desc: "接站入住洱海边客栈，傍晚逛古城人民路。" },
      { day: "D2", title: "洱海环湖", desc: "环海东路骑行，途经双廊古镇、挖色观景台。" },
      { day: "D3", title: "大理—丽江", desc: "前往丽江，游束河古镇，感受纳西风情。" },
      { day: "D4", title: "玉龙雪山", desc: "乘索道上玉龙雪山，蓝月谷亲水游览。" }
    ]
  },
  {
    id: "g3", cat: "国内游", tag: "云南长线", tagColor: "teal",
    img: "images/p10.jpg", title: "苍山洱海 · 昆大丽6日游",
    desc: "崇圣寺三塔 · 大理古城 · 丽江古城",
    price: 3580, origin: "昆明", days: "6日", tourType: "跟团游",
    bookTime: "提前10天以上预定", payType: "现金、信用卡、支付宝", code: "GL003",
    highlights: ["昆明、大理、丽江三地串联", "崇圣寺三塔与洱海观景", "丽江古城夜景自由漫步"],
    itinerary: [
      { day: "D1", title: "抵达昆明", desc: "接机入住，逛翠湖与南屏街。" },
      { day: "D2", title: "昆明—大理", desc: "乘动车赴大理，游大理古城、洋人街。" },
      { day: "D3", title: "苍山洱海", desc: "登苍山俯瞰洱海，崇圣寺三塔拍照留念。" },
      { day: "D4", title: "大理—丽江", desc: "前往丽江，游丽江古城四方街。" }
    ]
  },
  {
    id: "g4", cat: "国内游", tag: "华东短线", tagColor: "purple",
    img: "images/p11.jpg", title: "水墨江南 · 古镇石桥漫步",
    desc: "小桥流水 · 白墙黛瓦 · 江南园林",
    price: 2280, origin: "苏州", days: "5日", tourType: "自由行",
    bookTime: "提前7天以上预定", payType: "信用卡、支付宝", code: "GL004",
    highlights: ["周庄、甪直水乡古镇漫步", "苏州古典园林观赏", "白墙黛瓦江南民居风光"],
    itinerary: [
      { day: "D1", title: "抵达苏州", desc: "入住古城旁酒店，逛平江路历史街区。" },
      { day: "D2", title: "苏州园林", desc: "游览拙政园、狮子林，体验苏式园林。" },
      { day: "D3", title: "水乡古镇", desc: "前往周庄，双桥泛舟，逛古巷商铺。" },
      { day: "D4", title: "江南水巷", desc: "甪直古镇漫步，感受水乡慢生活。" }
    ]
  },
  {
    id: "g5", cat: "国内游", tag: "风光休闲", tagColor: "rose",
    img: "images/p12.jpg", title: "荷塘绿意 · 湖光山色休闲游",
    desc: "荷花碧水 · 田园风光 · 慢节奏出行",
    price: 1980, origin: "杭州", days: "4日", tourType: "自由行",
    bookTime: "提前7天以上预定", payType: "信用卡、支付宝", code: "GL005",
    highlights: ["西湖环湖与荷塘赏景", "西溪湿地田园风光", "轻松休闲节奏，适合家庭出行"],
    itinerary: [
      { day: "D1", title: "抵达杭州", desc: "入住西湖边酒店，傍晚湖滨漫步。" },
      { day: "D2", title: "西湖游览", desc: "苏堤、白堤步行，游船赏湖心亭、三潭印月。" },
      { day: "D3", title: "西溪湿地", desc: "摇橹船穿行芦苇荡，观田园水鸟。" },
      { day: "D4", title: "自由活动", desc: "河坊街选购伴手礼，送站返程。" }
    ]
  },
  {
    id: "g6", cat: "国内游", tag: "文化古迹", tagColor: "purple",
    img: "images/p13.jpg", title: "红墙古寺 · 名刹人文之旅",
    desc: "古殿红墙 · 石狮殿宇 · 历史建筑",
    price: 2180, origin: "北京", days: "5日", tourType: "跟团游",
    bookTime: "提前8天以上预定", payType: "现金、信用卡、支付宝", code: "GL006",
    highlights: ["古都名刹古建筑群参观", "红墙殿宇历史人文讲解", "中轴线经典地标游览"],
    itinerary: [
      { day: "D1", title: "抵达北京", desc: "接站入住，逛前门大街。" },
      { day: "D2", title: "皇家寺院", desc: "参观红墙古寺，石狮殿宇与彩塑壁画。" },
      { day: "D3", title: "古都街巷", desc: "胡同漫步，感受老北京街巷风貌。" },
      { day: "D4", title: "文化古迹", desc: "历史建筑群与城楼观景，听讲解。" }
    ]
  },
  {
    id: "g7", cat: "国内游", tag: "文化古迹", tagColor: "purple",
    img: "images/p14.jpg", title: "长城秋色 · 古都文化巡礼",
    desc: "巍巍长城 · 名山古刹 · 层林尽染",
    price: 2480, origin: "北京", days: "5日", tourType: "跟团游",
    bookTime: "提前8天以上预定", payType: "现金、信用卡、支付宝", code: "GL007",
    highlights: ["长城敌楼登高远眺", "名山古刹秋景层林尽染", "古都文化景点串联讲解"],
    itinerary: [
      { day: "D1", title: "抵达北京", desc: "入住市区，自由活动。" },
      { day: "D2", title: "长城游览", desc: "登长城，徒步敌楼之间，俯瞰秋山。" },
      { day: "D3", title: "古刹秋景", desc: "名山古刹赏红叶，参观传统殿宇。" },
      { day: "D4", title: "古都巡礼", desc: "中轴线地标与皇家园林游览。" }
    ]
  },
  {
    id: "g8", cat: "国内游", tag: "山水观光", tagColor: "teal",
    img: "images/p15.jpg", title: "青山碧水 · 黔东南秘境之旅",
    desc: "峡谷溪流 · 梯田村寨 · 原生态风光",
    price: 2980, origin: "贵阳", days: "7日", tourType: "跟团游",
    bookTime: "提前10天以上预定", payType: "现金、信用卡、支付宝", code: "GL008",
    highlights: ["苗寨侗寨原生态村寨", "峡谷溪流与梯田观景", "少数民族风情体验"],
    itinerary: [
      { day: "D1", title: "抵达贵阳", desc: "接站入住，逛甲秀楼夜景。" },
      { day: "D2", title: "黔东南村寨", desc: "前往苗寨，观吊脚楼与民族歌舞。" },
      { day: "D3", title: "峡谷溪流", desc: "沿峡谷徒步，碧水溪流亲水游览。" },
      { day: "D4", title: "梯田风光", desc: "登观景台层层梯田，拍摄村寨全景。" }
    ]
  },
  {
    id: "g9", cat: "国内游", tag: "海岛度假", tagColor: "rose",
    img: "images/p07.jpg", title: "碧海银沙 · 海南双飞5日",
    desc: "阳光沙滩 · 椰林海岸 · 纯玩0购物",
    price: 4080, origin: "三亚", days: "5日", tourType: "跟团游",
    bookTime: "提前8天以上预定", payType: "现金、信用卡、支付宝", code: "GL009",
    highlights: ["三亚湾与亚龙湾沙滩漫步", "椰林海岸海岛风光游览", "纯玩无购物，行程轻松自在"],
    itinerary: [
      { day: "D1", title: "抵达三亚", desc: "接机入住海滨酒店，傍晚逛椰梦长廊。" },
      { day: "D2", title: "亚龙湾", desc: "细白沙滩戏水，海滨浴场自由活动。" },
      { day: "D3", title: "海岛出海", desc: "乘船前往离岛，观珊瑚与热带鱼。" },
      { day: "D4", title: "雨林景区", desc: "游览热带植物园与雨林步道。" }
    ]
  },
  {
    id: "c1", cat: "出境游", tag: "都市观光", tagColor: "purple",
    img: "images/p02.jpg", title: "现代都市 · 海滨名城漫步",
    desc: "高楼天际线 · 河流穿城 · 都市风光",
    price: 17980, origin: "欧洲", days: "8日", tourType: "跟团游",
    bookTime: "提前20天以上预定", payType: "现金、信用卡、支付宝、银联", code: "CJ001",
    highlights: ["海滨名城天际线观光", "穿城河流滨水漫步", "都市商圈与地标建筑打卡"],
    itinerary: [
      { day: "D1", title: "出发飞抵", desc: "国际航班抵达，入住海滨酒店。" },
      { day: "D2", title: "都市漫游", desc: "老城区与现代商圈步行游览。" },
      { day: "D3", title: "河畔观景", desc: "沿河滨水步道，观跨河大桥与天际线。" },
      { day: "D4", title: "近郊海湾", desc: "前往海滨湾区，观港口与游艇码头。" }
    ]
  },
  {
    id: "c2", cat: "出境游", tag: "欧洲长线", tagColor: "",
    img: "images/p03.jpg", title: "伦敦风情 · 泰晤士河畔漫步",
    desc: "经典名城 · 英伦建筑 · 河岸风光",
    price: 11999, origin: "伦敦", days: "9日", tourType: "跟团游",
    bookTime: "提前20天以上预定", payType: "现金、信用卡、支付宝、银联", code: "CJ002",
    highlights: ["泰晤士河经典沿岸风光", "英伦古典建筑与广场", "名城地标一站打卡"],
    itinerary: [
      { day: "D1", title: "飞抵伦敦", desc: "办理入境，入住市中心酒店。" },
      { day: "D2", title: "伦敦市区", desc: "游览经典地标与议会建筑群。" },
      { day: "D3", title: "泰晤士河", desc: "河畔漫步，乘船观两岸桥梁。" },
      { day: "D4", title: "老城街巷", desc: "英伦街区与广场自由参观。" }
    ]
  },
  {
    id: "c3", cat: "出境游", tag: "欧洲乡村", tagColor: "rose",
    img: "images/p04.jpg", title: "秋日欧洲 · 山间小镇风光",
    desc: "彩林坡地 · 山城村落 · 田园秋意",
    price: 29800, origin: "瑞士", days: "10日", tourType: "跟团游",
    bookTime: "提前25天以上预定", payType: "信用卡、支付宝、银联", code: "CJ003",
    highlights: ["阿尔卑斯山间小镇秋色", "彩林坡地与田园村落", "山城木屋与湖光山色"],
    itinerary: [
      { day: "D1", title: "抵达瑞士", desc: "转机入住山城小镇酒店。" },
      { day: "D2", title: "山间徒步", desc: "坡地彩林步道，俯瞰村落木屋。" },
      { day: "D3", title: "湖畔小镇", desc: "临湖小镇漫游，观雪山倒影。" },
      { day: "D4", title: "田园秋色", desc: "乡野田园与教堂钟楼拍照。" }
    ]
  },
  {
    id: "c4", cat: "出境游", tag: "欧洲山地", tagColor: "teal",
    img: "images/p05.jpg", title: "雪山河畔 · 北欧静谧之旅",
    desc: "雪峰长河 · 沿岸村落 · 清新自然",
    price: 24999, origin: "挪威", days: "9日", tourType: "跟团游",
    bookTime: "提前25天以上预定", payType: "信用卡、支付宝、银联", code: "CJ004",
    highlights: ["雪山长河壮阔自然风光", "沿岸北欧村落探访", "清新静谧的山地氛围"],
    itinerary: [
      { day: "D1", title: "抵达挪威", desc: "入住峡湾小镇，休整适应。" },
      { day: "D2", title: "雪山观景", desc: "远眺雪峰，沿河谷徒步观景。" },
      { day: "D3", title: "河畔村落", desc: "探访沿岸木屋村落，了解当地生活。" },
      { day: "D4", title: "山地湖畔", desc: "高山湖泊边休憩，拍摄自然倒影。" }
    ]
  },
  {
    id: "c5", cat: "出境游", tag: "北欧风光", tagColor: "teal",
    img: "images/p18.jpg", title: "北欧港口 · 峡湾静谧之旅",
    desc: "彩色木屋 · 港湾游船 · 北欧小镇",
    price: 24999, origin: "挪威", days: "8日", tourType: "跟团游",
    bookTime: "提前20天以上预定", payType: "信用卡、支付宝、银联", code: "CJ005",
    highlights: ["彩色木屋北欧港口", "港湾游船穿行峡湾", "滨海小镇悠闲游览"],
    itinerary: [
      { day: "D1", title: "抵达港口", desc: "入住滨海酒店，逛港口集市。" },
      { day: "D2", title: "峡湾游船", desc: "乘船进入峡湾，观两岸陡峭山壁。" },
      { day: "D3", title: "彩色木屋", desc: "北欧小镇街巷，拍彩色木屋群。" },
      { day: "D4", title: "海岸观景", desc: "临海高地俯瞰港湾与群岛。" }
    ]
  },
  {
    id: "c6", cat: "出境游", tag: "西欧水乡", tagColor: "purple",
    img: "images/p19.jpg", title: "运河小镇 · 欧洲夜色漫游",
    desc: "临水街巷 · 小船穿行 · 夜色灯火",
    price: 18699, origin: "荷兰", days: "7日", tourType: "跟团游",
    bookTime: "提前18天以上预定", payType: "信用卡、支付宝、银联", code: "CJ006",
    highlights: ["运河纵横的水乡小镇", "小船穿行临水街巷", "欧式夜色灯火氛围"],
    itinerary: [
      { day: "D1", title: "抵达荷兰", desc: "入住运河边酒店。" },
      { day: "D2", title: "运河水乡", desc: "乘船游览运河，观临水山墙民居。" },
      { day: "D3", title: "小镇街巷", desc: "步行逛老巷、咖啡馆与市集。" },
      { day: "D4", title: "夜色漫游", desc: "傍晚赏运河灯火与桥梁夜景。" }
    ]
  },
  {
    id: "c7", cat: "出境游", tag: "北欧峡湾", tagColor: "rose",
    img: "images/p21.jpg", title: "峡湾群岛 · 碧海青山巡航",
    desc: "群岛海湾 · 翠绿山岛 · 清澈海面",
    price: 31800, origin: "挪威", days: "10日", tourType: "邮轮游",
    bookTime: "提前30天以上预定", payType: "信用卡、支付宝、银联", code: "CJ007",
    highlights: ["群岛海湾碧海青山巡航", "翠绿山岛登岛游览", "邮轮岸上行程自由安排"],
    itinerary: [
      { day: "D1", title: "登船启航", desc: "办理邮轮登船，熟悉船上设施。" },
      { day: "D2", title: "群岛巡航", desc: "穿行群岛海湾，观清澈海面与山岛。" },
      { day: "D3", title: "登岛观光", desc: "靠岸登上翠绿山岛，徒步观景。" },
      { day: "D4", title: "港湾停泊", desc: "小镇港湾停留，岸上自由活动。" }
    ]
  },
  {
    id: "c8", cat: "出境游", tag: "希腊海岛", tagColor: "rose",
    img: "images/p28.jpg", title: "爱琴海畔 · 圣托里尼蓝顶小镇",
    desc: "蓝白童话 · 落日海湾 · 海岛浪漫",
    price: 33800, origin: "希腊", days: "8日", tourType: "自由行",
    bookTime: "提前20天以上预定", payType: "信用卡、支付宝、银联", code: "CJ008",
    highlights: ["蓝顶白墙爱琴海小镇", "海湾落日观景位", "海岛浪漫度假氛围"],
    itinerary: [
      { day: "D1", title: "抵达海岛", desc: "渡轮登岛，入住蓝顶小镇民宿。" },
      { day: "D2", title: "小镇漫游", desc: "逛白色街巷与蓝顶教堂，拍海景。" },
      { day: "D3", title: "海湾日落", desc: "傍晚前往悬崖观景位，看爱琴海落日。" },
      { day: "D4", title: "海岛休闲", desc: "临海露台休憩，体验海岛慢生活。" }
    ]
  }
];
