/* =========================================================
   AVTOMOBILLAR MA'LUMOTLARI
   ---------------------------------------------------------
   Narx va texnik ma'lumotlarni shu yerda yangilang.
   price: so'mda raqam (masalan 285000000) yoki null —
          null bo'lsa "Narxni so'rang" ko'rsatiladi.
   trim:  komplektatsiya kaliti ("lux") yoki "" (I18N: trim.*)
   label: kartadagi yorliq (I18N: body.*)
   specs: body — I18N body.* kaliti; fuel — "petrol" | "petrol95" | "diesel" | "—";
          qolganlari — matn yoki "—" (noma'lum).
   features: I18N tag.* kalitlari.
   tagline, desc: to'rt tilda { uz, ru, en, zh }.
   image: bo'sh bo'lsa assets/cars/<id>.webp ishlatiladi.
   type:  siluet turi — suv | mpv | pickup | van | cargo
   category: passenger | pickup | commercial
   slug:  sahifa manzili — models/model.html?m=<slug>

   BATAFSIL SAHIFA (bitta shablon: models/model.html):
   page:   true — "Batafsil" tugmasi model sahifasini ochadi.
           Yo'q bo'lsa — bosh sahifadagi oyna (modal) ochiladi.
   specSet: ikonkali kartalar to'plami:
           passenger — o'rinlar, quvvat, yuk ko'tarish, dvigatel, maks. tezlik, sarf
           van       — o'rinlar, quvvat, yuk bo'limi (m³), yuk ko'tarish, dvigatel, sarf
           pickup    — o'rinlar, quvvat, kuzov o'lchami, yuk ko'tarish, yuritma, sarf
           crossover — o'rinlar, quvvat, yukxona (l), dvigatel, maks. tezlik, sarf
           Qiymati null bo'lgan karta sahifada ko'rsatilmaydi.
   keySpecs: (ixtiyoriy) aynan qaysi kartalar va qaysi tartibda — specSet o'rniga.
           Mumkin: seats, power, curbWeight (kg, yuksiz), weight (kg), fuelTank (l),
           topSpeed, fuelConsumption, engineVolume, engine, drive, groundClearance (mm),
           gears, body, payload, cargoVolume, cargoSpace, bedSize.
   specs:  qo'shimcha kalitlar (null = hali kiritilmagan, jadvalda "—"):
           power (o.k.), engineVolume (litr), topSpeed (km/soat),
           fuelConsumption (l/100 km), payload (kg — yuk ko'tarish),
           cargoVolume (litr — yukxona), cargoSpace (m³ — furgon yuk bo'limi),
           bedSize (mm — pikap kuzovi, "1520 × 1520 × 440"),
           dimensions ("4820 × 1930 × 1699"),
           drive ("4x4" / "4x2" yoki { uz, ru, en, zh }), safety, comfort.
   gallery: qo'shimcha rasmlar ro'yxati, masalan
           ["assets/cars/js8/gallery/1.webp", "assets/cars/js8/gallery/2.webp"]
           (asosiy rasm galereyaga avtomatik birinchi bo'lib qo'shiladi).
   ========================================================= */
const CARS = [
  {
    id: "m3", slug: "jac-m3", name: "JAC M3", type: "mpv", category: "passenger", label: "minivan",
    tagline: { uz: "Katta oila uchun keng miniven", ru: "Просторный минивэн для большой семьи", en: "A spacious minivan for a big family", zh: "适合大家庭的宽敞MPV" },
    desc: {
      uz: "Keng salon, qulay o'rindiqlar va tejamkor dvigatel — oilaviy sayohatlar va kundalik yurish uchun amaliy tanlov.",
      ru: "Просторный салон, удобные сиденья и экономичный двигатель — практичный выбор для семейных поездок и каждого дня.",
      en: "A roomy cabin, comfortable seats and an economical engine — a practical choice for family trips and everyday driving.",
      zh: "宽敞的车厢、舒适的座椅和经济的发动机——家庭出行和日常驾驶的实用之选。" },
    // Naqd yoki imtiyozsiz avtokredit — 215 460 000; muddatli to'lov — 226 233 000
    price: 215460000, trim: "lux", installmentPrice: 226233000, image: "",
    page: true, specSet: "passenger",
    keySpecs: ["seats", "power", "curbWeight", "fuelTank", "topSpeed", "fuelConsumption"],
    specs: {
      // Asosiy
      body: "minivan", seats: "9", dimensions: "5115 × 1765 × 1900",
      groundClearance: 130, curbWeight: 1640, grossWeight: 2378,
      // Dvigatel
      engineVolume: "1.8", power: 134, topSpeed: "≤155", fuelConsumption: "≤8.5",
      gearbox: { uz: "5 pog'onali mexanik (5MT)", ru: "5-ступенчатая механическая (5MT)", en: "5-speed manual (5MT)", zh: "5挡手动（5MT）" },
      fuelTank: 55, fuel: "petrol", emission: "Euro 5",
      // Shassi
      brakes: { uz: "Diskli / barabanli", ru: "Дисковые / барабанные", en: "Disc / drum", zh: "盘式／鼓式" },
      steering: { uz: "Gidravlik kuchaytirgich", ru: "Гидроусилитель руля", en: "Hydraulic power steering", zh: "液压助力转向" },
      tires: "205/65 R15",
      // Interyer
      upholstery: { uz: "Mato", ru: "Ткань", en: "Fabric", zh: "织物" },
      driverSeat: { uz: "4 yo'nalishda", ru: "В 4 направлениях", en: "4-way", zh: "4向调节" },
      colors: { uz: "Oq, qora, kumush", ru: "Белый, чёрный, серебристый", en: "White, black, silver", zh: "白色、黑色、银色" }
    },
    gallery: [
      "assets/cars/m3/gallery/1.webp",
      "assets/cars/m3/gallery/2.webp",
      "assets/cars/m3/gallery/3.webp",
      "assets/cars/m3/gallery/4.webp",
      "assets/cars/m3/gallery/5.webp",
      "assets/cars/m3/gallery/6.webp",
      "assets/cars/m3/gallery/7.webp",
      "assets/cars/m3/gallery/8.webp"
    ],
    features: ["spacious", "economical", "family"]
  },
  {
    id: "m3van", slug: "jac-m3-van", name: "JAC M3 VAN", type: "cargo", category: "commercial", label: "van",
    tagline: { uz: "Ixcham yuk furgoni", ru: "Компактный грузовой фургон", en: "A compact cargo van", zh: "紧凑型厢式货车" },
    desc: {
      uz: "Shahar ichida yuk tashish va kichik biznes uchun ixcham, manevrli furgon.",
      ru: "Компактный и манёвренный фургон для перевозок по городу и малого бизнеса.",
      en: "A compact, agile van for city deliveries and small businesses.",
      zh: "紧凑灵活的厢式车，适合城市运输和小型企业。" },
    price: 209034000, trim: "", installmentPrice: 229900000, image: "",
    page: true, specSet: "van",
    keySpecs: ["seats", "power", "body", "cargoSpace", "engineVolume", "fuelTank"],
    specs: {
      // Asosiy
      body: "cargoVan", seats: "2",
      purpose: { uz: "Tijorat transporti", ru: "Коммерческий транспорт", en: "Commercial vehicle", zh: "商用车" },
      cargoSpace: "5.2", cargoDims: "2600 × 1530 × 1295",
      // Dvigatel
      engineVolume: "1.8", fuel: "petrol", power: 134, fuelTank: 55, emission: "Euro 5"
    },
    gallery: [
      "assets/cars/m3van/gallery/1.webp",
      "assets/cars/m3van/gallery/2.webp",
      "assets/cars/m3van/gallery/3.webp",
      "assets/cars/m3van/gallery/4.webp",
      "assets/cars/m3van/gallery/5.webp"
    ],
    features: ["business", "bigCargo", "agile"]
  },
  {
    id: "m4", slug: "jac-m4", name: "JAC M4", type: "mpv", category: "passenger", label: "minivan",
    tagline: { uz: "Zamonaviy va qulay miniven", ru: "Современный и удобный минивэн", en: "A modern, comfortable minivan", zh: "时尚舒适的MPV" },
    desc: {
      uz: "Oila va yo'lovchi tashish uchun keng, qulay va zamonaviy jihozlangan miniven.",
      ru: "Просторный, удобный и современно оснащённый минивэн для семьи и пассажирских перевозок.",
      en: "A spacious, comfortable and modernly equipped minivan for families and passenger transport.",
      zh: "宽敞舒适、配置现代的MPV，适合家庭和载客运营。" },
    price: 255339000, trim: "lux", installmentPrice: 286000000, image: "",
    page: true, specSet: "passenger",
    keySpecs: ["seats", "power", "curbWeight", "fuelTank", "topSpeed", "fuelConsumption"],
    specs: {
      // Asosiy
      body: "minivan", seats: "9", dimensions: "5200 × 1890 × 1970",
      groundClearance: 160, curbWeight: 1930, grossWeight: 2815,
      // Dvigatel
      engineVolume: "2.0", power: 144, topSpeed: "≤160", fuelConsumption: "≤9.5",
      gearbox: { uz: "5 pog'onali mexanik (5MT)", ru: "5-ступенчатая механическая (5MT)", en: "5-speed manual (5MT)", zh: "5挡手动（5MT）" },
      fuelTank: 80, fuel: "petrol", emission: "Euro 5",
      // Shassi
      brakes: { uz: "Diskli / diskli", ru: "Дисковые / дисковые", en: "Disc / disc", zh: "盘式／盘式" },
      steering: { uz: "Gidravlik kuchaytirgich", ru: "Гидроусилитель руля", en: "Hydraulic power steering", zh: "液压助力转向" },
      tires: "215/65 R16",
      // Interyer
      upholstery: { uz: "Mato", ru: "Ткань", en: "Fabric", zh: "织物" },
      driverSeat: { uz: "4 yo'nalishda", ru: "В 4 направлениях", en: "4-way", zh: "4向调节" },
      rearSeat: { uz: "Mustaqil sozlash bilan", ru: "С независимой регулировкой", en: "Independently adjustable", zh: "可独立调节" },
      colors: { uz: "Oq, qora, kumush", ru: "Белый, чёрный, серебристый", en: "White, black, silver", zh: "白色、黑色、银色" }
    },
    gallery: [
      "assets/cars/m4/gallery/1.webp",
      "assets/cars/m4/gallery/2.webp",
      "assets/cars/m4/gallery/3.webp",
      "assets/cars/m4/gallery/4.webp",
      "assets/cars/m4/gallery/5.webp",
      "assets/cars/m4/gallery/6.webp",
      "assets/cars/m4/gallery/7.webp"
    ],
    features: ["spacious", "comfort", "modernDesign"]
  },
  {
    id: "sunray", slug: "jac-sunray", name: "JAC SUNRAY", type: "van", category: "commercial", label: "minibus",
    tagline: { uz: "Yo'lovchi tashish uchun mikroavtobus", ru: "Микроавтобус для пассажирских перевозок", en: "A minibus for passenger transport", zh: "载客用轻型客车" },
    desc: {
      uz: "Yo'nalishli taksi, turizm va korporativ tashish uchun ishonchli, keng mikroavtobus.",
      ru: "Надёжный и просторный микроавтобус для маршрутного такси, туризма и корпоративных перевозок.",
      en: "A reliable, spacious minibus for shuttle routes, tourism and corporate transport.",
      zh: "可靠宽敞的轻型客车，适用于线路客运、旅游和企业班车。" },
    price: 416745000, trim: "", installmentPrice: 450100000, image: "",
    page: true, specSet: "passenger",
    keySpecs: ["seats", "power", "curbWeight", "fuelTank", "topSpeed", "fuelConsumption"],
    specs: {
      // Asosiy
      body: "minibus", seats: "16",
      purpose: { uz: "Tijorat transporti", ru: "Коммерческий транспорт", en: "Commercial vehicle", zh: "商用车" },
      dimensions: "5990 × 2098 × 2645",
      groundClearance: 160, curbWeight: 2800, grossWeight: 4000,
      // Dvigatel
      engineVolume: "2.0", power: 190, topSpeed: "≤120", fuelConsumption: "≤8.5",
      gearbox: { uz: "6 pog'onali mexanik (6MT)", ru: "6-ступенчатая механическая (6MT)", en: "6-speed manual (6MT)", zh: "6挡手动（6MT）" },
      fuelTank: 80, fuel: "petrol", emission: "Euro 5",
      // Shassi
      brakes: { uz: "Diskli", ru: "Дисковые", en: "Disc", zh: "盘式" },
      steering: { uz: "Gidravlik kuchaytirgich", ru: "Гидроусилитель руля", en: "Hydraulic power steering", zh: "液压助力转向" },
      tires: "215/75 R16",
      // Interyer
      upholstery: { uz: "Mato", ru: "Ткань", en: "Fabric", zh: "织物" },
      driverSeat: { uz: "6 yo'nalishda", ru: "В 6 направлениях", en: "6-way", zh: "6向调节" },
      rearSeat: { uz: "Mustaqil sozlash bilan", ru: "С независимой регулировкой", en: "Independently adjustable", zh: "可独立调节" },
      colors: { uz: "Oq, qora, kumush, kulrang", ru: "Белый, чёрный, серебристый, серый", en: "White, black, silver, grey", zh: "白色、黑色、银色、灰色" }
    },
    gallery: [
      "assets/cars/sunray/gallery/1.webp",
      "assets/cars/sunray/gallery/2.webp",
      "assets/cars/sunray/gallery/3.webp",
      "assets/cars/sunray/gallery/4.webp",
      "assets/cars/sunray/gallery/5.webp",
      "assets/cars/sunray/gallery/6.webp",
      "assets/cars/sunray/gallery/7.webp",
      "assets/cars/sunray/gallery/8.webp"
    ],
    features: ["manySeats", "highRoof", "commercial"]
  },
  {
    id: "t8", slug: "jac-t8", name: "JAC T8", type: "pickup", category: "pickup", label: "pickup",
    tagline: { uz: "Ishonchli ramali pikap", ru: "Надёжный рамный пикап", en: "A reliable body-on-frame pickup", zh: "可靠的非承载式皮卡" },
    desc: {
      uz: "Ish va dam olish uchun universal pikap: kuchli dvigatel, mustahkam rama va yuk platformasi.",
      ru: "Универсальный пикап для работы и отдыха: мощный двигатель, прочная рама и грузовая платформа.",
      en: "A versatile pickup for work and leisure: a powerful engine, a sturdy frame and a cargo bed.",
      zh: "工作休闲两相宜的多用途皮卡：强劲发动机、坚固车架和货箱。" },
    price: 330330000, trim: "", installmentPrice: 356800000, image: "",
    page: true, specSet: "pickup",
    keySpecs: ["seats", "power", "engine", "torque", "drive", "groundClearance"],
    specs: {
      // Asosiy (texnik jadvaldan; avvalgi kartada 190 o.k. / 200 mm edi — jadvaldagisi olindi)
      body: "pickup", seats: "5", modification: "T8 Full 4×4",
      dimensions: "5325 × 1880 × 1830", groundClearance: 210, wheelbase: 3090,
      // Dvigatel
      engine: "2.0L Turbo", power: 191, torque: 300,
      gearbox: { uz: "6 pog'onali mexanik", ru: "6-ступенчатая механическая", en: "6-speed manual", zh: "6挡手动" },
      fuelTank: 76, fuel: "petrol95", drive: "4×4",
      // Shassi
      brakes: { uz: "Ventilyatsiyali disk / disk", ru: "Вентилируемые дисковые / дисковые", en: "Ventilated disc / disc", zh: "通风盘式／盘式" },
      tires: "265/60 R18",
      frontSuspension: { uz: "Mustaqil, MacPherson", ru: "Независимая, MacPherson", en: "Independent, MacPherson", zh: "麦弗逊式独立悬架" },
      rearSuspension: { uz: "Ko'p richagli mustaqil", ru: "Независимая многорычажная", en: "Independent multi-link", zh: "多连杆式独立悬架" },
      // Interyer
      upholstery: { uz: "Charm (qora)", ru: "Кожа (чёрная)", en: "Leather (black)", zh: "皮革（黑色）" },
      interiorColors: { uz: "Qora", ru: "Чёрный", en: "Black", zh: "黑色" }
    },
    gallery: [
      "assets/cars/t8/gallery/1.webp",
      "assets/cars/t8/gallery/2.webp",
      "assets/cars/t8/gallery/3.webp",
      "assets/cars/t8/gallery/4.webp",
      "assets/cars/t8/gallery/5.webp",
      "assets/cars/t8/gallery/6.webp",
      "assets/cars/t8/gallery/7.webp",
      "assets/cars/t8/gallery/8.webp"
    ],
    features: ["cargoBed", "frame", "offroad"]
  },
  {
    id: "t9", slug: "jac-t9", name: "JAC T9", type: "pickup", category: "pickup", label: "pickup",
    tagline: { uz: "Premium darajadagi pikap", ru: "Пикап премиум-класса", en: "A premium pickup", zh: "高端皮卡" },
    desc: {
      uz: "Zamonaviy dizayn, boy jihozlanish va yuqori quvvat — talabchan haydovchilar uchun pikap.",
      ru: "Современный дизайн, богатое оснащение и высокая мощность — пикап для требовательных водителей.",
      en: "Modern design, rich equipment and high power — a pickup for demanding drivers.",
      zh: "时尚设计、丰富配置和强劲动力——为高要求驾驶者打造的皮卡。" },
    price: 419265000, trim: "", installmentPrice: 452800000, image: "",
    page: true, specSet: "pickup",
    keySpecs: ["seats", "power", "engine", "torque", "drive", "groundClearance"],
    specs: {
      // Asosiy
      body: "pickup", seats: "5", modification: "T9 Luxury 4×4",
      dimensions: "5330 × 1965 × 1920", groundClearance: 210, wheelbase: 2950,
      // Dvigatel
      engine: "2.0L Turbo", power: 231, torque: 380,
      gearbox: { uz: "8 pog'onali avtomat", ru: "8-ступенчатая автоматическая", en: "8-speed automatic", zh: "8挡自动" },
      fuelTank: 76, fuel: "petrol95", drive: "4×4",
      // Shassi
      brakes: { uz: "Ventilyatsiyali disk / disk", ru: "Вентилируемые дисковые / дисковые", en: "Ventilated disc / disc", zh: "通风盘式／盘式" },
      tires: "255/50 R20",
      frontSuspension: { uz: "Mustaqil, qo'sh richagli", ru: "Независимая, на двойных поперечных рычагах", en: "Independent, double wishbone", zh: "双叉臂式独立悬架" },
      rearSuspension: { uz: "Ko'p richagli mustaqil", ru: "Независимая многорычажная", en: "Independent multi-link", zh: "多连杆式独立悬架" },
      // Interyer
      upholstery: { uz: "Nappa charm (qora)", ru: "Кожа Наппа (чёрная)", en: "Nappa leather (black)", zh: "Nappa真皮（黑色）" },
      interiorColors: { uz: "Qora", ru: "Чёрный", en: "Black", zh: "黑色" }
    },
    gallery: [
      "assets/cars/t9/gallery/1.webp",
      "assets/cars/t9/gallery/2.webp",
      "assets/cars/t9/gallery/3.webp",
      "assets/cars/t9/gallery/4.webp",
      "assets/cars/t9/gallery/5.webp",
      "assets/cars/t9/gallery/6.webp",
      "assets/cars/t9/gallery/7.webp"
    ],
    features: ["premiumCabin", "highPower", "modernTech"]
  },
  {
    id: "rf8", slug: "jac-rf8", name: "JAC RF8", type: "mpv", category: "passenger", label: "premiumMinivan",
    tagline: { uz: "Biznes klass miniven", ru: "Минивэн бизнес-класса", en: "A business-class minivan", zh: "商务级MPV" },
    desc: {
      uz: "Oila va biznes uchrashuvlar uchun yuqori qulaylikdagi keng, premium miniven.",
      ru: "Просторный премиальный минивэн с высоким уровнем комфорта для семьи и деловых встреч.",
      en: "A spacious premium minivan with a high level of comfort for families and business meetings.",
      zh: "宽敞的高端MPV，舒适度高，适合家庭出行和商务接待。" },
    price: 444675000, trim: "", installmentPrice: 498000000, image: "",
    page: true, specSet: "passenger",
    keySpecs: ["seats", "power", "engine", "torque", "fuelTank", "curbWeight"],
    specs: {
      // Asosiy
      body: "minivan", seats: "7", dimensions: "5215 × 1830 × 1895",
      wheelbase: 3570, curbWeight: 2110, grossWeight: 2675,
      // Dvigatel
      engine: "2.0L Turbo", fuel: "petrol", power: 252, torque: 300,
      gearbox: { uz: "8 pog'onali avtomat", ru: "8-ступенчатая автоматическая", en: "8-speed automatic", zh: "8挡自动" },
      fuelTank: 65,
      // Shassi
      brakes: { uz: "Ventilyatsiyali diskli", ru: "Вентилируемые дисковые", en: "Ventilated disc", zh: "通风盘式" },
      tires: "225/55 R18",
      // Interyer
      upholstery: { uz: "Haqiqiy charm + perforatsiyali eko-charm", ru: "Натуральная кожа + перфорированная экокожа", en: "Genuine leather + perforated eco-leather", zh: "真皮＋打孔环保皮" },
      interiorColors: { uz: "Qora, jigarrang", ru: "Чёрный, коричневый", en: "Black, brown", zh: "黑色、棕色" }
    },
    gallery: [
      "assets/cars/rf8/gallery/1.webp",
      "assets/cars/rf8/gallery/2.webp",
      "assets/cars/rf8/gallery/3.webp",
      "assets/cars/rf8/gallery/4.webp",
      "assets/cars/rf8/gallery/5.webp",
      "assets/cars/rf8/gallery/6.webp",
      "assets/cars/rf8/gallery/7.webp",
      "assets/cars/rf8/gallery/8.webp"
    ],
    features: ["premiumComfort", "seven", "business"]
  },
  {
    id: "sunrayvan", slug: "jac-sunray-van", name: "JAC SUNRAY VAN", type: "cargo", category: "commercial", label: "cargoVan",
    tagline: { uz: "Katta hajmli yuk furgoni", ru: "Грузовой фургон большого объёма", en: "A high-capacity cargo van", zh: "大容量厢式货车" },
    desc: {
      uz: "Logistika va savdo uchun katta yuk bo'limiga ega, ishonchli yuk furgoni.",
      ru: "Надёжный грузовой фургон с большим грузовым отсеком для логистики и торговли.",
      en: "A reliable cargo van with a large cargo area for logistics and trade.",
      zh: "可靠的厢式货车，大货舱适合物流与贸易。" },
    price: 383670000, trim: "", installmentPrice: 414400000, image: "",
    page: true, specSet: "van",
    keySpecs: ["seats", "power", "body", "cargoSpace", "engineVolume", "fuelTank"],
    specs: {
      // Asosiy
      body: "cargoVan", seats: "3",
      purpose: { uz: "Yuk tashish", ru: "Грузоперевозки", en: "Cargo transport", zh: "货物运输" },
      dimensions: "5990 × 2098 × 2645", wheelbase: 3570,
      cargoSpace: "12", cargoDims: "3500 × 1830 × 1850",
      // Dvigatel
      engineVolume: "2.0", fuel: "petrol", power: 191,
      gearbox: { uz: "6 pog'onali mexanik", ru: "6-ступенчатая механическая", en: "6-speed manual", zh: "6挡手动" },
      fuelTank: 80,
      // Shassi
      brakes: { uz: "Diskli", ru: "Дисковые", en: "Disc", zh: "盘式" },
      steering: { uz: "Gidravlik kuchaytirgich", ru: "Гидроусилитель руля", en: "Hydraulic power steering", zh: "液压助力转向" },
      // Interyer
      upholstery: { uz: "Mato", ru: "Ткань", en: "Fabric", zh: "织物" },
      driverSeat: { uz: "6 yo'nalishda", ru: "В 6 направлениях", en: "6-way", zh: "6向调节" },
      colors: { uz: "Oq, qora, kumush, kulrang", ru: "Белый, чёрный, серебристый, серый", en: "White, black, silver, grey", zh: "白色、黑色、银色、灰色" }
    },
    gallery: [
      "assets/cars/sunrayvan/gallery/1.webp",
      "assets/cars/sunrayvan/gallery/2.webp",
      "assets/cars/sunrayvan/gallery/3.webp",
      "assets/cars/sunrayvan/gallery/4.webp",
      "assets/cars/sunrayvan/gallery/5.webp",
      "assets/cars/sunrayvan/gallery/6.webp",
      "assets/cars/sunrayvan/gallery/7.webp"
    ],
    features: ["bigVolume", "logistics", "reliable"]
  },
  {
    id: "js8", slug: "jac-js8", name: "JAC JS8", type: "suv", category: "passenger", label: "crossover",
    tagline: { uz: "Zamonaviy oilaviy krossover", ru: "Современный семейный кроссовер", en: "A modern family crossover", zh: "时尚家用跨界SUV" },
    desc: {
      uz: "Shahar va shahar tashqarisi uchun keng, xavfsiz va texnologik krossover.",
      ru: "Просторный, безопасный и технологичный кроссовер для города и загородных поездок.",
      en: "A spacious, safe and high-tech crossover for the city and beyond.",
      zh: "宽敞、安全、科技感十足的跨界SUV，城市内外皆宜。" },
    price: 313950000, trim: "", installmentPrice: 332800000, image: "",
    page: true, specSet: "crossover",
    keySpecs: ["seats", "power", "engineVolume", "fuelTank", "curbWeight", "groundClearance"],
    specs: {
      // Asosiy (o'rindiqlar "6-7" — egasi tasdiqlagan; texnik jadvalda 6 deb yozilgan)
      // Avvalgi kartadagi "Og'irlik 2215 kg" olib tashlandi: jadvalda yuksiz og'irlik 1675 kg
      body: "suv", seats: "6-7", dimensions: "4825 × 1870 × 1758",
      groundClearance: 160, curbWeight: 1675,
      // Dvigatel
      engineVolume: "1.5", fuel: "petrol", power: 180,
      gearbox: { uz: "Avtomat", ru: "Автоматическая", en: "Automatic", zh: "自动" },
      fuelTank: 58,
      // Shassi
      brakes: { uz: "Diskli / diskli", ru: "Дисковые / дисковые", en: "Disc / disc", zh: "盘式／盘式" }
    },
    gallery: [
      "assets/cars/js8/gallery/1.webp",
      "assets/cars/js8/gallery/2.webp",
      "assets/cars/js8/gallery/3.webp",
      "assets/cars/js8/gallery/4.webp",
      "assets/cars/js8/gallery/5.webp",
      "assets/cars/js8/gallery/6.webp",
      "assets/cars/js8/gallery/7.webp"
    ],
    features: ["multimedia", "safety", "spacious"]
  }
];

/* Rasm ko'rsatilmagan bo'lsa: assets/cars/<id>.webp ishlatiladi
   (yangi model qo'shsangiz, rasmini shu nom bilan saqlang) */
CARS.forEach(c => {
  if (!c.image) c.image = `assets/cars/${c.id}.webp`;
  if (!c.gallery) c.gallery = [];
});
