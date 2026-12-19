# SEO content TODO

Things the site cannot fill in by itself. Each item says where to put the answer.
Nothing here was guessed: blanks stay hidden or neutral on the site until you fill them.

## 1. Real EGP price ranges for the cost guides (5.4)

The six cost guides were written with blanks such as `[EGP ___ – ___]`. The build
(`scripts/build-articles.mjs`) never shows a blank: it prints "quoted per project" /
"حسب المتطلبات (اطلب عرض سعر)" in price cells and neutral wording in sentences.
To publish real numbers, replace the blank **in the Markdown source** (path and line below),
then run `node scripts/build-articles.mjs`.

**FAQ answers:** every FAQ question in all 150 articles has a written answer (800 of 800).
What looked like "questions with no answer" on the live site was the accordion: only the open
answer was in the HTML. Collapsed answers are now in the page (hidden until opened), and any
FAQ item with an empty answer is dropped from the page and from FAQPage markup automatically.

### 01-website-design-cost (EN): /blog/website-design-cost-egypt

Source: `content/articles/batch-01/01-website-design-cost.en.md`

- "Website Design Cost in Egypt (2027): What You Will Actually Pay", line 22: **Website design cost in Egypt depends on scope, not on a fixed price list: the number of pages, template versus custom design, one language or two, the features you need and who writes the content. A simple company site
- Table "How much does a website cost in Egypt in 2027?", row "Single landing page", column "Price range": `[EGP ___ – ___]` (line 38)
- Table "How much does a website cost in Egypt in 2027?", row "Single landing page", column "Typical timeline": `[___ days]` (line 38)
- Table "How much does a website cost in Egypt in 2027?", row "Company website (5–10 pages)", column "Price range": `[EGP ___ – ___]` (line 39)
- Table "How much does a website cost in Egypt in 2027?", row "Company website (5–10 pages)", column "Typical timeline": `[___ weeks]` (line 39)
- Table "How much does a website cost in Egypt in 2027?", row "Bilingual custom-design site", column "Price range": `[EGP ___ – ___]` (line 40)
- Table "How much does a website cost in Egypt in 2027?", row "Bilingual custom-design site", column "Typical timeline": `[___ weeks]` (line 40)
- Table "How much does a website cost in Egypt in 2027?", row "Site with custom features", column "Price range": `[EGP ___ – ___]` (line 41)
- Table "How much does a website cost in Egypt in 2027?", row "Site with custom features", column "Typical timeline": `[___ weeks]` (line 41)
- "What are the yearly costs after launch?", line 72: - **Hosting:** [EGP ___ – ___ per year] depending on type. Many hosts bill in USD, so the EGP cost moves with the exchange rate.
- "What are the yearly costs after launch?", line 74: - **Maintenance:** [from EGP ___ per month], especially for WordPress sites that need regular plugin updates.

- FAQ: every question has an answer.

### 01-website-design-cost (AR): /ar/blog/اسعار-تصميم-المواقع-مصر

Source: `content/articles/batch-01/01-website-design-cost.ar.md`

- "أسعار تصميم المواقع في مصر 2027: دليل التكلفة الكامل", line 23: **أسعار تصميم المواقع في مصر لا تُحسب بسعر ثابت، بل تتحدد بعدد الصفحات، ونوع التصميم (قالب جاهز أو تصميم خاص)، واللغات، والخصائص البرمجية، ومن يكتب المحتوى. موقع تعريفي بسيط لشركة صغيرة يبدأ من [السعر يبدأ من ___ جنيه]، 
- Table "كام سعر عمل موقع في مصر 2027؟", row "صفحة هبوط واحدة", column "النطاق السعري التقريبي": `[من ___ إلى ___ جنيه]` (line 39)
- Table "كام سعر عمل موقع في مصر 2027؟", row "صفحة هبوط واحدة", column "المدة المعتادة": `[___ أيام]` (line 39)
- Table "كام سعر عمل موقع في مصر 2027؟", row "موقع تعريفي لشركة (5–10 صفحات)", column "النطاق السعري التقريبي": `[من ___ إلى ___ جنيه]` (line 40)
- Table "كام سعر عمل موقع في مصر 2027؟", row "موقع تعريفي لشركة (5–10 صفحات)", column "المدة المعتادة": `[___ أسابيع]` (line 40)
- Table "كام سعر عمل موقع في مصر 2027؟", row "موقع شركة ثنائي اللغة بتصميم خاص", column "النطاق السعري التقريبي": `[من ___ إلى ___ جنيه]` (line 41)
- Table "كام سعر عمل موقع في مصر 2027؟", row "موقع شركة ثنائي اللغة بتصميم خاص", column "المدة المعتادة": `[___ أسابيع]` (line 41)
- Table "كام سعر عمل موقع في مصر 2027؟", row "موقع بخصائص برمجية (حجز، بوابة عملاء، فلترة)", column "النطاق السعري التقريبي": `[من ___ إلى ___ جنيه]` (line 42)
- Table "كام سعر عمل موقع في مصر 2027؟", row "موقع بخصائص برمجية (حجز، بوابة عملاء، فلترة)", column "المدة المعتادة": `[___ أسابيع]` (line 42)
- "ما التكاليف السنوية بعد تصميم الموقع؟", line 75: - **الاستضافة:** [من ___ إلى ___ جنيه سنويًا] حسب نوعها (مشتركة، سحابية، VPS). كثير من الاستضافات تُسعّر بالدولار، فالسعر بالجنيه يتغير مع سعر الصرف.
- "ما التكاليف السنوية بعد تصميم الموقع؟", line 77: - **الصيانة والتحديثات:** [من ___ جنيه شهريًا]، خصوصًا لمواقع ووردبريس التي تحتاج تحديث الإضافات بانتظام.
- "كم يستغرق تصميم الموقع؟", line 106: موقع تعريفي بسيط يحتاج عادة [___ أسابيع] من استلام المحتوى، والمواقع الأكبر أطول. أهم ما يحدد المدة هو سرعة الموافقات وجاهزية المحتوى، وليس سرعة البرمجة فقط. فصّلنا المراحل في [كم يستغرق تصميم موقع شركة](/ar/blog/مدة-تصم

- FAQ: every question has an answer.

### 09-ecommerce-cost (EN): /blog/ecommerce-website-cost-egypt

Source: `content/articles/batch-01/09-ecommerce-cost.en.md`

- "E-commerce Website Cost in Egypt (2027): Build Cost and Running Cost", line 22: **An online store in Egypt has two costs: a one-time build (design, platform setup, product upload, payment and shipping integration) and a monthly running cost (platform or hosting, payment fees, shipping, returns and a
- Table "How much does an online store cost in Egypt?", row "Starter (up to ~50 products)", column "Build cost": `[EGP ___ – ___]` (line 36)
- Table "How much does an online store cost in Egypt?", row "Starter (up to ~50 products)", column "Approx. monthly running": `[from EGP ___]` (line 36)
- Table "How much does an online store cost in Egypt?", row "Mid-size (hundreds of products, filters)", column "Build cost": `[EGP ___ – ___]` (line 37)
- Table "How much does an online store cost in Egypt?", row "Mid-size (hundreds of products, filters)", column "Approx. monthly running": `[from EGP ___]` (line 37)
- Table "How much does an online store cost in Egypt?", row "Custom (ERP/warehouse link, app)", column "Build cost": `[EGP ___ – ___]` (line 38)
- Table "How much does an online store cost in Egypt?", row "Custom (ERP/warehouse link, app)", column "Approx. monthly running": `[from EGP ___]` (line 38)
- "What are the monthly costs of running a store?", line 65: 1. **Platform or hosting:** [EGP ___ per month].
- "What are the monthly costs of running a store?", line 70: 6. **Maintenance:** [EGP ___ per month].

- FAQ: every question has an answer.

### 09-ecommerce-cost (AR): /ar/blog/تكلفة-متجر-الكتروني-مصر

Source: `content/articles/batch-01/09-ecommerce-cost.ar.md`

- "تكلفة عمل متجر الكتروني في مصر 2027", line 23: **تكلفة عمل متجر الكتروني في مصر تتكون من جزأين: تكلفة البناء مرة واحدة (التصميم، وإعداد المنصة، ورفع المنتجات، وربط الدفع والشحن)، وتكلفة التشغيل الشهرية (اشتراك المنصة أو الاستضافة، وعمولات الدفع، والشحن، والإعلانات). 
- Table "كم تكلفة عمل متجر الكتروني في مصر 2027؟", row "متجر بداية (حتى ~50 منتج)", column "تكلفة البناء": `[من ___ إلى ___ جنيه]` (line 39)
- Table "كم تكلفة عمل متجر الكتروني في مصر 2027؟", row "متجر بداية (حتى ~50 منتج)", column "مصاريف شهرية تقريبية": `[من ___ جنيه]` (line 39)
- Table "كم تكلفة عمل متجر الكتروني في مصر 2027؟", row "متجر متوسط (مئات المنتجات وفلاتر)", column "تكلفة البناء": `[من ___ إلى ___ جنيه]` (line 40)
- Table "كم تكلفة عمل متجر الكتروني في مصر 2027؟", row "متجر متوسط (مئات المنتجات وفلاتر)", column "مصاريف شهرية تقريبية": `[من ___ جنيه]` (line 40)
- Table "كم تكلفة عمل متجر الكتروني في مصر 2027؟", row "متجر مخصص (ربط بمخزن أو ERP، تطبيق)", column "تكلفة البناء": `[من ___ إلى ___ جنيه]` (line 41)
- Table "كم تكلفة عمل متجر الكتروني في مصر 2027؟", row "متجر مخصص (ربط بمخزن أو ERP، تطبيق)", column "مصاريف شهرية تقريبية": `[من ___ جنيه]` (line 41)
- "ما المصاريف الشهرية للمتجر الإلكتروني؟", line 72: 1. **اشتراك المنصة أو الاستضافة:** [___ جنيه شهريًا].
- "ما المصاريف الشهرية للمتجر الإلكتروني؟", line 77: 6. **الصيانة والتحديثات:** [___ جنيه شهريًا].
- "كم يستغرق إطلاق متجر إلكتروني؟", line 108: متجر بداية على منصة جاهزة يمكن إطلاقه في [___ أسابيع] إذا كانت بيانات المنتجات والصور جاهزة. أغلب التأخير يأتي من تجهيز المنتجات وتفعيل حساب بوابة الدفع، لأن تفعيله يحتاج أوراق النشاط التجاري. لو تبدأ من الصفر، اتبع [خطة

- FAQ: every question has an answer.

### 16-seo-cost (EN): /blog/seo-services-cost-egypt

Source: `content/articles/batch-01/16-seo-cost.en.md`

- "SEO Services Cost in Egypt (2027): What You Pay and What You Get", line 22: **SEO in Egypt is usually sold as a monthly retainer starting from [STARTING PRICE: EGP ___ per month]. The price depends on site size, how competitive your keywords are, how many pages and articles are produced each mon
- Table "How much does SEO cost per month in Egypt?", row "Local SEO", column "Monthly price": `[EGP ___ – ___]` (line 36)
- Table "How much does SEO cost per month in Egypt?", row "Company website SEO", column "Monthly price": `[EGP ___ – ___]` (line 37)
- Table "How much does SEO cost per month in Egypt?", row "E-commerce SEO", column "Monthly price": `[EGP ___ – ___]` (line 38)
- Table "How much does SEO cost per month in Egypt?", row "Competitive or bilingual", column "Monthly price": `[EGP ___ – ___]` (line 39)
- "How much does SEO cost per month in Egypt?", line 41: One-off services such as a **technical SEO audit** or **keyword research** before a new site launches are priced from [EGP ___].

- FAQ: every question has an answer.

### 16-seo-cost (AR): /ar/blog/اسعار-السيو-مصر

Source: `content/articles/batch-01/16-seo-cost.ar.md`

- "أسعار السيو في مصر 2027: ماذا تدفع وماذا تستلم؟", line 23: **أسعار السيو في مصر تُدفع غالبًا كاشتراك شهري، وتبدأ من [السعر يبدأ من ___ جنيه شهريًا]، ويتحدد السعر بحجم الموقع، وصعوبة المنافسة على الكلمات المستهدفة، وعدد المقالات والصفحات المطلوبة شهريًا، وهل يشمل السيو المحلي وال
- Table "كم سعر السيو الشهري في مصر؟", row "سيو محلي", column "السعر الشهري": `[من ___ إلى ___ جنيه]` (line 39)
- Table "كم سعر السيو الشهري في مصر؟", row "سيو لموقع شركة", column "السعر الشهري": `[من ___ إلى ___ جنيه]` (line 40)
- Table "كم سعر السيو الشهري في مصر؟", row "سيو متجر إلكتروني", column "السعر الشهري": `[من ___ إلى ___ جنيه]` (line 41)
- Table "كم سعر السيو الشهري في مصر؟", row "سيو تنافسي أو ثنائي اللغة", column "السعر الشهري": `[من ___ إلى ___ جنيه]` (line 42)
- "كم سعر السيو الشهري في مصر؟", line 44: وهناك أيضًا خدمات لمرة واحدة مثل **فحص سيو تقني** أو **بحث كلمات مفتاحية** قبل بناء موقع جديد، بسعر [من ___ جنيه].

- FAQ: every question has an answer.

### 28-facebook-ads-cost (EN): /blog/facebook-ads-cost-egypt

Source: `content/articles/batch-01/28-facebook-ads-cost.en.md`

- Table "Management fees", row "Fixed monthly fee", column "How it works": `[EGP ___ per month] regardless of spend` (line 71)
- Table "Management fees", row "Percentage of spend", column "How it works": `[___% of ad spend]` (line 72)
- "Creative", line 77: Audiences tire of the same ad, so you need fresh designs and videos regularly. Budget for [___ designs and ___ videos] per month.

- FAQ: every question has an answer.

### 28-facebook-ads-cost (AR): /ar/blog/تكلفة-اعلانات-فيسبوك-مصر

Source: `content/articles/batch-01/28-facebook-ads-cost.ar.md`

- Table "رسوم إدارة الحملات", row "رسوم شهرية ثابتة", column "كيف يعمل": `[___ جنيه شهريًا] بغض النظر عن الميزانية` (line 74)
- Table "رسوم إدارة الحملات", row "نسبة من الميزانية", column "كيف يعمل": `[___% من ميزانية الإعلان]` (line 75)
- "الإبداع (التصميم والفيديو)", line 80: الإعلانات تحتاج تصميمات وفيديوهات جديدة كل فترة، لأن الجمهور يمل من نفس الإعلان. احسب تكلفة إنتاج [___ تصميمات و___ فيديو] شهريًا ضمن الميزانية.

- FAQ: every question has an answer.

### 42-app-development-cost (EN): /blog/app-development-cost-egypt

Source: `content/articles/batch-01/42-app-development-cost.en.md`

- "App Development Cost in Egypt (2027): What Drives the Price", line 21: **App development cost in Egypt depends on the number of screens and features, whether you need Android and iOS, and how complex the backend and admin panel are. A simple MVP starts from [STARTING PRICE: EGP ___]. On top
- Table "How much does an app cost in Egypt?", row "Simple MVP", column "Cost range": `[EGP ___ – ___]` (line 35)
- Table "How much does an app cost in Egypt?", row "Simple MVP", column "Typical timeline": `[___ weeks]` (line 35)
- Table "How much does an app cost in Egypt?", row "E-commerce app", column "Cost range": `[EGP ___ – ___]` (line 36)
- Table "How much does an app cost in Egypt?", row "E-commerce app", column "Typical timeline": `[___ months]` (line 36)
- Table "How much does an app cost in Egypt?", row "Multi-role app", column "Cost range": `[EGP ___ – ___]` (line 37)
- Table "How much does an app cost in Egypt?", row "Multi-role app", column "Typical timeline": `[___ months]` (line 37)
- Table "How much does an app cost in Egypt?", row "Complex platform", column "Cost range": `[EGP ___ – ___]` (line 38)
- Table "How much does an app cost in Egypt?", row "Complex platform", column "Typical timeline": `[___ months]` (line 38)
- Table "What does an app cost after launch?", row "Server and hosting", column "Approx. cost": `[EGP ___ per month], growing with users` (line 69)
- Table "What does an app cost after launch?", row "Required updates", column "Approx. cost": `[EGP ___ per year]` (line 71)
- Table "What does an app cost after launch?", row "Maintenance and fixes", column "Approx. cost": `[EGP ___ per month]` (line 72)
- "How Webwork does it", line 98: 6. **Post-launch support** for [___ months], then an optional maintenance contract.

- FAQ: every question has an answer.

### 42-app-development-cost (AR): /ar/blog/تكلفة-برمجة-تطبيق-مصر

Source: `content/articles/batch-01/42-app-development-cost.ar.md`

- "تكلفة برمجة تطبيق موبايل في مصر 2027", line 22: **تكلفة برمجة تطبيق موبايل في مصر تتحدد بعدد الشاشات والخصائص، وهل التطبيق لأندرويد وآيفون معًا، ومدى تعقيد لوحة التحكم والسيرفر خلفه. تطبيق بسيط (MVP) يبدأ من [السعر يبدأ من ___ جنيه]، ويُضاف إليه رسوم المتاجر (99 دولار
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "تطبيق بسيط (MVP)", column "نطاق التكلفة": `[من ___ إلى ___ جنيه]` (line 38)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "تطبيق بسيط (MVP)", column "المدة التقريبية": `[___ أسابيع]` (line 38)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "تطبيق متجر إلكتروني", column "نطاق التكلفة": `[من ___ إلى ___ جنيه]` (line 39)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "تطبيق متجر إلكتروني", column "المدة التقريبية": `[___ أشهر]` (line 39)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "تطبيق بأكثر من نوع مستخدم", column "نطاق التكلفة": `[من ___ إلى ___ جنيه]` (line 40)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "تطبيق بأكثر من نوع مستخدم", column "المدة التقريبية": `[___ أشهر]` (line 40)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "منصة معقدة", column "نطاق التكلفة": `[من ___ إلى ___ جنيه]` (line 41)
- Table "كم تكلفة عمل تطبيق في مصر 2027؟", row "منصة معقدة", column "المدة التقريبية": `[___ أشهر]` (line 41)
- Table "ما التكاليف بعد إطلاق التطبيق؟", row "السيرفر والاستضافة", column "التكلفة التقريبية": `[___ جنيه شهريًا] تزيد مع عدد المستخدمين` (line 74)
- Table "ما التكاليف بعد إطلاق التطبيق؟", row "التحديثات الإلزامية", column "التكلفة التقريبية": `[___ جنيه سنويًا]` (line 76)
- Table "ما التكاليف بعد إطلاق التطبيق؟", row "الصيانة والإصلاحات", column "التكلفة التقريبية": `[___ جنيه شهريًا]` (line 77)
- "كيف تعمل ويب وورك؟", line 119: 6. **دعم بعد الإطلاق** لمدة [___ شهر] ثم عقد صيانة اختياري.

- FAQ: every question has an answer.

### 46-logo-branding-cost (EN): /blog/logo-branding-cost-egypt

Source: `content/articles/batch-03/46-logo-branding-cost.en.md`

- Table "How much does brand identity cost in Egypt?", row "Logo only", column "Indicative range": `[PRICE FROM ___ EGP]` (line 45)
- Table "How much does brand identity cost in Egypt?", row "Core identity", column "Indicative range": `[PRICE FROM ___ EGP]` (line 46)
- Table "How much does brand identity cost in Egypt?", row "Full identity", column "Indicative range": `[PRICE FROM ___ EGP]` (line 47)
- Table "How much does brand identity cost in Egypt?", row "Rebrand for an existing company", column "Indicative range": `[PRICE FROM ___ EGP]` (line 48)
- "How long does brand identity design take?", line 113: It depends on scope and how quickly you approve concepts. A logo alone is much faster than a full identity with guidelines and print. What stretches it most is multiple decision makers and an unclear direction at the sta

- FAQ "How long does brand identity design take?": answer has a blank: `It depends on scope and how quickly you approve concepts. A logo alone is much faster than a full identity with guidelines and print. What stretches it most is multiple decision makers and an unclear `

### 46-logo-branding-cost (AR): /ar/blog/تكلفة-تصميم-هوية-بصرية

Source: `content/articles/batch-03/46-logo-branding-cost.ar.md`

- Table "كم تكلف الهوية البصرية في مصر؟", row "لوجو فقط", column "النطاق التقريبي": `[السعر يبدأ من ___ جنيه]` (line 45)
- Table "كم تكلف الهوية البصرية في مصر؟", row "هوية أساسية", column "النطاق التقريبي": `[السعر يبدأ من ___ جنيه]` (line 46)
- Table "كم تكلف الهوية البصرية في مصر؟", row "هوية كاملة", column "النطاق التقريبي": `[السعر يبدأ من ___ جنيه]` (line 47)
- Table "كم تكلف الهوية البصرية في مصر؟", row "إعادة هوية لشركة قائمة", column "النطاق التقريبي": `[السعر يبدأ من ___ جنيه]` (line 48)
- "كم يستغرق تصميم الهوية البصرية؟", line 140: يعتمد على النطاق وسرعة اعتمادك للمقترحات. تصميم لوجو فقط أسرع بكثير من هوية كاملة بدليل براند ومطبوعات. أكثر ما يطيل المدة هو تعدد أصحاب القرار وعدم وضوح الاتجاه من البداية. اطلب جدولًا بالمراحل: البحث، المقترحات، التعدي

- FAQ "كم يستغرق تصميم الهوية البصرية؟": answer has a blank: `يعتمد على النطاق وسرعة اعتمادك للمقترحات. تصميم لوجو فقط أسرع بكثير من هوية كاملة بدليل براند ومطبوعات. أكثر ما يطيل المدة هو تعدد أصحاب القرار وعدم وضوح الاتجاه من البداية. اطلب جدولًا بالمراحل: البح`

Also used in other articles: `content/articles/batch-07/30-small-business-marketing-budget-egypt.*.md`
(budget blanks) follows the same rule.

## 2. Arabic landing pages vs. Arabic service pages (6)

Nothing was merged or deleted. All 12 URLs are indexable and self-canonical today.

| Landing URL | Title | H1 | Main keyword | Overlapping service page | Service page title | Service page H1 |
|---|---|---|---|---|---|---|
| /ar/تصميم-مواقع-القاهرة | تصميم مواقع في القاهرة \| شركة تصميم مواقع \| ويب وورك | تصميم مواقع في القاهرة لشركتك: سريعة، ثنائية اللغة، وجاهزة لجوجل | تصميم مواقع القاهرة | /ar/services/web-design | خدمات تصميم وتطوير مواقع الويب الاحترافية \| ويب وورك | خدمات تصميم وتطوير المواقع الاحترافية لتنمية أعمالك |
| /ar/تصميم-متجر-الكتروني | تصميم متجر إلكتروني في مصر \| شوبيفاي وووكومرس \| ويب وورك | تصميم متجر إلكتروني في مصر: من اختيار المنصة حتى أول طلب | تصميم متجر الكتروني | /ar/services/web-design (partly: no dedicated e-commerce service page) | خدمات تصميم وتطوير مواقع الويب الاحترافية \| ويب وورك | خدمات تصميم وتطوير المواقع الاحترافية لتنمية أعمالك |
| /ar/خدمات-سيو | خدمات سيو في مصر \| تحسين محركات البحث \| ويب وورك | خدمات سيو في مصر: ظهور أعلى في جوجل وفي إجابات الذكاء الاصطناعي | خدمات سيو | /ar/services/seo-optimization | خدمات تحسين محركات البحث SEO في مصر \| ويب وورك | خدمات تحسين محركات البحث المتقدمة لتصدر نتائج جوجل |
| /ar/ادارة-اعلانات-فيسبوك-جوجل | إدارة إعلانات فيسبوك وجوجل في مصر \| ويب وورك | إدارة إعلانات فيسبوك وجوجل: حملات تُقاس بالعملاء وليس بالإعجابات | ادارة اعلانات فيسبوك جوجل | /ar/services/media-buying | شراء المساحات الإعلانية والتسويق عبر محركات البحث (SEM) \| ويب وورك | الحملات الإعلانية المدفوعة وشراء المساحات الإعلانية المستهدفة |
| /ar/تصميم-تطبيقات | تصميم تطبيقات الموبايل في مصر \| iOS وأندرويد \| ويب وورك | تصميم تطبيقات الموبايل في مصر: من الفكرة حتى النشر على المتاجر | تصميم تطبيقات | /ar/services/mobile-apps | برمجة وتطوير تطبيقات الهواتف المخصصة \| ويب وورك | تطوير تطبيقات الهواتف الذكية بخبرة احترافية |
| /ar/تصميم-هوية-بصرية | تصميم هوية بصرية ولوجو في مصر \| ويب وورك | تصميم هوية بصرية متكاملة: لوجو وألوان وخطوط ودليل استخدام | تصميم هوية بصرية | /ar/services/branding | تصميم الهوية البصرية والتجارية الإبداعية \| ويب وورك | خدمات بناء العلامات التجارية الإبداعية وتصميم الهوية المؤسسية |

Main keyword = the landing slug, which is the query it was written for. The overlap is
strongest for سيو (both pages target "خدمات سيو / تحسين محركات البحث في مصر") and for
تصميم مواقع. The e-commerce landing has no direct Arabic service counterpart.
Options per pair: keep both with different intents (landing = local/commercial query,
service page = broad service overview, link landing -> service and back), or pick one and
301 the other (that changes a URL, so it needs your decision).

## 3. Authors (5.2)

Posts now show an author, a published date, a "Last updated" date and a bio box.
Only one author exists: **Webwork Team** (fallback). File: `src/data/authors.ts`.

- [ ] Real names of the people who write / review articles
- [ ] Role / job title for each (EN and AR)
- [ ] Two or three sentence bio for each (EN and AR)
- [ ] Square photo for each (at least 400x400), saved under `public/authors/`
- [ ] LinkedIn URL for each
- [ ] Which articles each person wrote: add `author: <slug>` to the front matter

## 4. Blog cover images (5.3)

Every post's og:image is its own hero image. But articles 1–50 (EN and AR) share 19 stock
photos, so several posts have the same hero/og:image (e.g. the laptop-with-charts photo is on
the website-cost, SEO-cost and marketing-budget guides). Their alt text now describes the photo.
- [ ] Decide whether to commission unique covers for articles 1–50 (campaign 2 and 3 articles
      already have their own illustrated covers made by `scripts/build-covers.mjs`).

## 5. Business details for the structured data (7)

File: `src/lib/business.ts`. Empty values are left out of the JSON-LD until filled.

- [ ] Street address and postal code (`address.street`, `address.postalCode`)
- [ ] Office geo coordinates (`geo`)
- [ ] Opening hours (`openingHours`)
- [ ] Social profile URLs for `sameAs` (Facebook, Instagram, LinkedIn, Behance, X …);
      these also fill the footer social icons
- [ ] Price range, if you want one shown (`priceRange`)

## 6. Accounts and listings (7)

- [ ] Google Business Profile: create or claim, same name / address / phone as the site
- [ ] Google Search Console: verify https://webwork-eg.com, submit https://webwork-eg.com/sitemap.xml
- [ ] Bing Webmaster Tools: verify (can import from Search Console), submit the sitemap
- [ ] Directory listings: Clutch, DesignRush, GoodFirms
- [ ] Credit links from client sites ("Designed by Webwork" in the footer of sites we built)

## 7. Translation pairs (3.1)

`content/articles/translation-pairs.md` lists the 50 confirmed EN ↔ AR pairs (generated).
No uncertain matches were found: articles 51–100 were written as different topics per language.
- [ ] If any single-language article should get a translation, write it and add both slugs to
      both files' front matter; hreflang follows automatically.
