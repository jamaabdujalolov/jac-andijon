/* =========================================================
   YANGILIKLAR
   ---------------------------------------------------------
   Bitta joy: bosh sahifadagi kartalar ham, yangilik sahifasi
   (news/news.html?n=<slug>) ham shu ro'yxatdan oladi.

   Yangi yangilikni ro'yxat BOSHIGA qo'shing (bosh sahifada birinchi 3 tasi chiqadi).
   slug  — sahifa manzili, lotin harflarida, bo'sh joysiz (masalan "js8-taqdimoti")
   date  — "KK.OO.YYYY" ko'rinishida (masalan "04.12.2026"), noma'lum bo'lsa "—"
   title — sarlavha, to'rt tilda { uz, ru, en, zh }
   image — asosiy rasm yo'li (masalan "assets/news/js8-taqdimoti.webp")
   excerpt — qisqa tavsif (anons), to'rt tilda; kartada va sahifa boshida chiqadi (ixtiyoriy)
   text  — to'liq matn, to'rt tilda. Bloklar orasida bo'sh qator:
             "## Sarlavha"          — bo'lim sarlavhasi
             "- band"               — ro'yxat (har qator "- " bilan)
             "| A | B" qatorlari     — jadval (birinchi qator — sarlavha)
             qolgani                — oddiy xatboshi
   gallery — qo'shimcha rasmlar ro'yxati (ixtiyoriy)

   Hozircha namuna yozuvlar — haqiqiy yangiliklar bilan almashtiring.
   ========================================================= */
const NEWS_SAMPLE_TITLE = { uz: "Yangilik sarlavhasi (to'ldiriladi)", ru: "Заголовок новости (будет добавлен)", en: "News headline (to be added)", zh: "新闻标题（待填写）" };
const NEWS_SAMPLE_TEXT = {
  uz: "Yangilik matni shu yerda bo'ladi (to'ldiriladi).\n\nMatnni data/news.js faylidagi text maydoniga yozing. Xatboshilarni bo'sh qator bilan ajrating.",
  ru: "Здесь будет текст новости (будет добавлен).\n\nТекст указывается в поле text файла data/news.js. Абзацы разделяются пустой строкой.",
  en: "The news text will appear here (to be added).\n\nWrite the text in the text field of data/news.js. Separate paragraphs with a blank line.",
  zh: "此处将显示新闻正文（待填写）。\n\n请在 data/news.js 文件的 text 字段中填写正文，段落之间用空行分隔。"
};

const NEWS = [
  {
    slug: "dekabr-aksiyasi-jac-m3",
    date: "—", // TODO: e'lon qilingan sana, masalan "01.12.2026"
    image: "assets/cars/m3.webp",
    title: {
      uz: "JAC M3 endi 10 773 000 so'mga arzonroq!",
      ru: "JAC M3 теперь дешевле на 10 773 000 сумов!",
      en: "The JAC M3 is now 10 773 000 UZS cheaper!",
      zh: "JAC M3 立减 10 773 000 苏姆！"
    },
    excerpt: {
      uz: "1–31-dekabr kunlari JAC M3 avtomobilini 100% naqd to'lov bilan maxsus chegirmali narxda xarid qiling. Yangi narx 215 460 000 so'm.",
      ru: "С 1 по 31 декабря покупайте JAC M3 по специальной цене со скидкой при 100% оплате наличными. Новая цена — 215 460 000 сумов.",
      en: "From December 1 to 31, buy the JAC M3 at a special discounted price with 100% cash payment. The new price is 215 460 000 UZS.",
      zh: "12月1日至31日，100%现金全款购买 JAC M3 即可享受特别优惠价。新价格为 215 460 000 苏姆。"
    },
    text: {
      uz: `Yil yakunlanmoqda. Yangi yilni yangi avtomobil bilan kutib olish uchun ham ayni vaqt! JAC MOTORS Andijon dekabr oyi uchun maxsus aksiyani e'lon qiladi. Endi JAC M3 avtomobilini ancha qulay narxda xarid qilishingiz mumkin.

## Aksiya shartlari

Aksiya avtomobilni 100% naqd to'lov asosida xarid qilganlarga amal qiladi:

| | Narx
| Avvalgi narx | 226 233 000 so'm
| Aksiya narxi | 215 460 000 so'm
| Sizning foydangiz | 10 773 000 so'm

📅 Aksiya muddati: 2026-yil 1-dekabrdan 31-dekabrgacha

## Nega aynan hozir?

Qariyb 11 million so'mlik chegirma oilangiz uchun yaxshi tejamdir. Bu mablag'ni qo'shimcha jihozlarga, sug'urtaga yoki yangi yil bayramiga sarflashingiz mumkin. Taklif faqat dekabr oyi oxirigacha amal qiladi, shuning uchun qaroringizni kechiktirmang.

## Qanday xarid qilish mumkin?

JAC MOTORS Andijon avtosalonimizga tashrif buyuring. Mutaxassislarimiz avtomobil bilan batafsil tanishtirib, xarid jarayonida yordam berishadi.`,
      ru: `Год подходит к концу — самое время встретить Новый год на новом автомобиле! JAC MOTORS Андижан объявляет специальную акцию на декабрь. Теперь JAC M3 можно купить по гораздо более выгодной цене.

## Условия акции

Акция действует при покупке автомобиля со 100% оплатой наличными:

| | Цена
| Прежняя цена | 226 233 000 сум
| Цена по акции | 215 460 000 сум
| Ваша выгода | 10 773 000 сум

📅 Срок акции: с 1 по 31 декабря 2026 года

## Почему именно сейчас?

Скидка почти в 11 миллионов сумов — хорошая экономия для вашей семьи. Эти средства можно потратить на дополнительное оборудование, страховку или празднование Нового года. Предложение действует только до конца декабря, поэтому не откладывайте решение.

## Как купить?

Приходите в наш автосалон JAC MOTORS Андижан. Наши специалисты подробно познакомят вас с автомобилем и помогут с покупкой.`,
      en: `The year is coming to an end — the perfect time to welcome the New Year in a new car! JAC MOTORS Andijan announces a special offer for December. You can now buy the JAC M3 at a much better price.

## Offer terms

The offer applies to purchases paid 100% in cash:

| | Price
| Previous price | 226 233 000 UZS
| Offer price | 215 460 000 UZS
| You save | 10 773 000 UZS

📅 Offer period: December 1–31, 2026

## Why now?

A discount of almost 11 million UZS is a real saving for your family. You can spend it on extra equipment, insurance or New Year celebrations. The offer is valid only until the end of December, so don't put off your decision.

## How to buy

Visit our JAC MOTORS Andijan showroom. Our specialists will introduce you to the car in detail and help you with the purchase.`,
      zh: `年末将至，正是开着新车迎接新年的好时机！JAC MOTORS 安集延推出十二月特别优惠活动。现在您可以以更优惠的价格购买 JAC M3。

## 活动条件

本活动适用于100%现金全款购车的客户：

| | 价格
| 原价 | 226 233 000 苏姆
| 活动价 | 215 460 000 苏姆
| 为您节省 | 10 773 000 苏姆

📅 活动时间：2026年12月1日至12月31日

## 为什么现在购买？

近1100万苏姆的优惠能为您的家庭节省一笔可观的开支。这笔钱可以用于加装配件、购买保险或欢度新年。优惠仅在十二月底前有效，请不要犹豫。

## 如何购买？

欢迎莅临 JAC MOTORS 安集延展厅。我们的专业顾问将为您详细介绍车辆，并协助您完成购车流程。`
    },
    gallery: []
  },
  {
    slug: "jac-sunray-30-oy-foizsiz",
    date: "—", // TODO: e'lon qilingan sana
    image: "assets/cars/sunray.webp",
    title: {
      uz: "JAC SUNRAY 30 oyga foizsiz muddatli to'lovda!",
      ru: "JAC SUNRAY в рассрочку на 30 месяцев без процентов!",
      en: "JAC SUNRAY on a 30-month interest-free installment plan!",
      zh: "JAC SUNRAY 30个月零利率分期付款！"
    },
    excerpt: {
      uz: "Boshlang'ich to'lovi atigi 30%. Qolgan summa hech qanday foizlarsiz 30 oyga teng bo'lib beriladi. JAC SUNRAY'ni hoziroq qulay shartlarda xarid qiling!",
      ru: "Первоначальный взнос — всего 30%. Оставшаяся сумма делится на 30 равных месяцев без каких-либо процентов. Покупайте JAC SUNRAY на выгодных условиях уже сейчас!",
      en: "A down payment of just 30%. The remaining amount is split into equal payments over 30 months with no interest. Buy the JAC SUNRAY on convenient terms today!",
      zh: "首付仅需30%，余款分30个月等额支付，无任何利息。立即以优惠条件购买 JAC SUNRAY！"
    },
    text: {
      uz: `JAC MOTORS Andijon mijozlari uchun yaxshi yangilik bor! Ishlab chiqaruvchi zavod JAC SUNRAY avtomobili uchun maxsus taklif e'lon qildi. Endi bu avtomobilni katta summani birdaniga to'lamasdan, o'zingizga qulay tarzda xarid qilishingiz mumkin.

## Taklif shartlari

✅ Boshlang'ich to'lov: avtomobil narxining 30%
✅ Muddat: 30 oy
✅ Foiz stavkasi: 0%, hech qanday ustama yo'q
✅ Qolgan 70% har oy teng qismlarda to'lanadi

Ya'ni siz avtomobilning o'z narxini to'laysiz, ortiqcha bir so'm ham emas. Qolgan summa 30 oyga bo'lib beriladi, oylik to'lov esa oilaviy byudjetingizga og'irlik qilmaydi.

## JAC SUNRAY kimlar uchun?

JAC SUNRAY keng salon va katta yuk sig'imi talab qilinadigan ishlar uchun qulay. Tadbirkorlar, yo'lovchi tashish va yuk yetkazib berish bilan shug'ullanuvchilar, shuningdek katta oilalar uchun ishonchli tanlovdir. Foizsiz muddatli to'lov esa avtomobilni ishga qo'yib, to'lovlarni uning daromadidan qoplash imkonini beradi.

## Qanday xarid qilish mumkin?

JAC MOTORS Andijon avtosaloniga tashrif buyuring yoki bizga qo'ng'iroq qiling. Mutaxassislarimiz taklif shartlarini batafsil tushuntirib, oylik to'lov miqdorini hisoblab berishadi va hujjatlarni rasmiylashtirishda yordam ko'rsatishadi.

🚐 JAC SUNRAY: bugun 30%, qolgani 30 oyga foizsiz!`,
      ru: `Хорошая новость для клиентов JAC MOTORS Андижан! Завод-производитель объявил специальное предложение на автомобиль JAC SUNRAY. Теперь его можно купить удобным для вас способом, не выплачивая крупную сумму сразу.

## Условия предложения

✅ Первоначальный взнос: 30% от стоимости автомобиля
✅ Срок: 30 месяцев
✅ Процентная ставка: 0%, без каких-либо наценок
✅ Оставшиеся 70% выплачиваются ежемесячно равными частями

То есть вы платите только стоимость автомобиля — ни сумом больше. Оставшаяся сумма делится на 30 месяцев, а ежемесячный платёж не станет нагрузкой для семейного бюджета.

## Кому подойдёт JAC SUNRAY?

JAC SUNRAY удобен для работы, где нужны просторный салон и большая вместимость. Это надёжный выбор для предпринимателей, тех, кто занимается пассажирскими перевозками и доставкой грузов, а также для больших семей. А беспроцентная рассрочка позволяет сразу пустить автомобиль в работу и покрывать платежи из его дохода.

## Как купить?

Приходите в автосалон JAC MOTORS Андижан или позвоните нам. Наши специалисты подробно объяснят условия предложения, рассчитают ежемесячный платёж и помогут с оформлением документов.

🚐 JAC SUNRAY: сегодня 30%, остальное — на 30 месяцев без процентов!`,
      en: `Good news for JAC MOTORS Andijan customers! The manufacturer has announced a special offer on the JAC SUNRAY. You can now buy it in a way that suits you, without paying a large sum all at once.

## Offer terms

✅ Down payment: 30% of the vehicle price
✅ Term: 30 months
✅ Interest rate: 0%, no markup of any kind
✅ The remaining 70% is paid in equal monthly installments

In other words, you pay only the price of the vehicle — not a single soum more. The remaining amount is spread over 30 months, and the monthly payment won't strain your family budget.

## Who is the JAC SUNRAY for?

The JAC SUNRAY is well suited to work that needs a spacious cabin and a large capacity. It is a reliable choice for entrepreneurs, passenger transport and delivery businesses, as well as large families. And the interest-free installment plan lets you put the vehicle to work right away and cover the payments from its income.

## How to buy

Visit the JAC MOTORS Andijan showroom or give us a call. Our specialists will explain the offer terms in detail, calculate your monthly payment and help you with the paperwork.

🚐 JAC SUNRAY: 30% today, the rest over 30 months interest-free!`,
      zh: `JAC MOTORS 安集延的客户们，好消息来了！厂家针对 JAC SUNRAY 推出特别优惠。现在您无需一次性支付大笔款项，即可按自己方便的方式购车。

## 优惠条件

✅ 首付：车价的30%
✅ 期限：30个月
✅ 利率：0%，无任何加价
✅ 余下70%按月等额支付

也就是说，您只需支付车辆本身的价格，一分不多。余款分30个月支付，月供不会给家庭预算带来压力。

## JAC SUNRAY 适合谁？

JAC SUNRAY 车厢宽敞、载量大，适合各类工作需求。它是创业者、客运及货物配送从业者以及大家庭的可靠之选。零利率分期还能让车辆立即投入运营，用其收入来支付月供。

## 如何购买？

欢迎莅临 JAC MOTORS 安集延展厅或致电我们。我们的专业顾问将详细说明优惠条件，为您计算月供金额，并协助办理相关手续。

🚐 JAC SUNRAY：今天付30%，余款30个月零利率！`
    },
    gallery: []
  },
  {
    slug: "jac-js8-30-oy-foizsiz",
    date: "—", // TODO: e'lon qilingan sana
    image: "assets/cars/js8.webp",
    title: {
      uz: "JAC JS8 endi yanada qulay: 30% boshlang'ich to'lov, qolgani 30 oyga foizsiz!",
      ru: "JAC JS8 стал ещё доступнее: взнос 30%, остальное — на 30 месяцев без процентов!",
      en: "The JAC JS8 is now even easier to own: 30% down, the rest over 30 months interest-free!",
      zh: "JAC JS8 购车更轻松：首付30%，余款30个月零利率！"
    },
    excerpt: {
      uz: "Zavodning maxsus taklifi bilan JAC JS8 krossoverini atigi 30% boshlang'ich to'lov bilan xarid qiling. Qolgan summani hech qanday foizlarsiz 30 oy davomida to'laysiz.",
      ru: "Благодаря специальному предложению завода кроссовер JAC JS8 можно купить с первоначальным взносом всего 30%. Оставшуюся сумму вы выплачиваете в течение 30 месяцев без каких-либо процентов.",
      en: "With the manufacturer's special offer, buy the JAC JS8 crossover with a down payment of just 30%. You pay the remaining amount over 30 months with no interest.",
      zh: "借助厂家特别优惠，首付仅需30%即可购买 JAC JS8 跨界SUV，余款在30个月内支付，无任何利息。"
    },
    text: {
      uz: `Zamonaviy, keng va qulay krossoverni orzu qilasizmi? Endi bu orzuni amalga oshirish ancha oson! Ishlab chiqaruvchi zavod JAC JS8 avtomobili uchun maxsus taklif taqdim etdi, JAC MOTORS Andijon esa uni sizga yetkazishdan mamnun.

## Taklif shartlari

✅ Boshlang'ich to'lov: avtomobil narxining atigi 30%
✅ To'lov muddati: 30 oy
✅ Foiz stavkasi: 0%
✅ Qolgan 70% har oy teng qismlarda to'lanadi

Bu taklifning eng katta afzalligi shundaki, siz avtomobil uchun uning o'z narxidan ortiq to'lamaysiz. Hech qanday ustama yoki yashirin foizlar yo'q. Faqat avtomobil narxi, qulay qismlarga bo'lingan holda.

## Nega JAC JS8?

JAC JS8 zamonaviy dizayn, keng salon va yuqori qulaylikni o'zida mujassam etgan krossover. Shahar ko'chalarida ham, uzoq safarlarda ham o'zini ishonchli tutadi. Oilaviy sayohatlar va kundalik qatnovlar uchun bir xilda mos keladi. Endi esa uni egallash uchun katta mablag' to'plashni kutish shart emas.

## Qanday xarid qilish mumkin?

JAC MOTORS Andijon avtosaloniga tashrif buyuring. JAC JS8 bilan yaqindan tanishing, test-drayvdan o'ting va mutaxassislarimiz bilan birga sizga mos to'lov jadvalini hisoblang. Hujjatlarni rasmiylashtirishda ham to'liq yordam beramiz.

🚙 JAC JS8: orzuingizdagi krossover, 30 oyga foizsiz!`,
      ru: `Мечтаете о современном, просторном и комфортном кроссовере? Теперь осуществить эту мечту гораздо проще! Завод-производитель представил специальное предложение на автомобиль JAC JS8, и JAC MOTORS Андижан рад предложить его вам.

## Условия предложения

✅ Первоначальный взнос: всего 30% от стоимости автомобиля
✅ Срок выплаты: 30 месяцев
✅ Процентная ставка: 0%
✅ Оставшиеся 70% выплачиваются ежемесячно равными частями

Главное преимущество этого предложения в том, что вы не переплачиваете за автомобиль сверх его стоимости. Никаких наценок и скрытых процентов — только цена автомобиля, разделённая на удобные части.

## Почему JAC JS8?

JAC JS8 — кроссовер, сочетающий современный дизайн, просторный салон и высокий комфорт. Он уверенно чувствует себя и на городских улицах, и в дальних поездках. Одинаково подходит для семейных путешествий и ежедневных поездок. И теперь не нужно ждать, пока накопится крупная сумма.

## Как купить?

Приходите в автосалон JAC MOTORS Андижан. Познакомьтесь с JAC JS8 поближе, пройдите тест-драйв и вместе с нашими специалистами рассчитайте подходящий вам график платежей. Мы также полностью поможем с оформлением документов.

🚙 JAC JS8: кроссовер вашей мечты — на 30 месяцев без процентов!`,
      en: `Dreaming of a modern, spacious and comfortable crossover? Now that dream is much easier to make real! The manufacturer has introduced a special offer on the JAC JS8, and JAC MOTORS Andijan is happy to bring it to you.

## Offer terms

✅ Down payment: just 30% of the vehicle price
✅ Payment term: 30 months
✅ Interest rate: 0%
✅ The remaining 70% is paid in equal monthly installments

The biggest advantage of this offer is that you pay no more than the price of the car itself. No markups or hidden interest — just the price of the car, split into convenient installments.

## Why the JAC JS8?

The JAC JS8 is a crossover that combines modern design, a spacious cabin and a high level of comfort. It feels confident both on city streets and on long trips, and suits family journeys and daily commutes alike. And now you don't have to wait until you've saved up a large sum.

## How to buy

Visit the JAC MOTORS Andijan showroom. Get to know the JAC JS8 up close, take a test drive and work out a payment schedule that suits you together with our specialists. We will also fully help you with the paperwork.

🚙 JAC JS8: the crossover of your dreams, 30 months interest-free!`,
      zh: `您是否梦想拥有一辆时尚、宽敞、舒适的跨界SUV？现在实现这个梦想容易多了！厂家针对 JAC JS8 推出特别优惠，JAC MOTORS 安集延很高兴将它带给您。

## 优惠条件

✅ 首付：仅需车价的30%
✅ 还款期限：30个月
✅ 利率：0%
✅ 余下70%按月等额支付

此优惠最大的优势在于，您无需支付超出车价的任何费用。没有加价，也没有隐藏利息——只有车价本身，分成方便的几期支付。

## 为什么选择 JAC JS8？

JAC JS8 是一款集时尚设计、宽敞车厢与高舒适性于一身的跨界SUV。无论是城市街道还是长途旅行，它都表现可靠，家庭出游和日常通勤同样适用。现在，您无需再等到攒够一大笔钱。

## 如何购买？

欢迎莅临 JAC MOTORS 安集延展厅。近距离了解 JAC JS8，参加试驾，并与我们的专业顾问一起制定适合您的还款计划。我们还将全程协助您办理相关手续。

🚙 JAC JS8：梦想中的跨界SUV，30个月零利率！`
    },
    gallery: []
  }
];
