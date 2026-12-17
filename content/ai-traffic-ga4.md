# قياس الزيارات الجاية من أدوات الذكاء الاصطناعي (GA4)

الهدف: نعرف كام زيارة جاية من ChatGPT وPerplexity وGemini وClaude وCopilot وغيرهم، وبتدخل على أنهي صفحات، وبتعمل تواصل (واتساب / تليفون / فورم) ولا لأ. ده المقياس العملي لنتيجة شغل الـ GEO.

## اللي الموقع بيعمله لوحده (مضاف في الكود)

- لما الزائر ييجي من أداة ذكاء اصطناعي (من الـ referrer أو `utm_source`، زي `utm_source=chatgpt.com` اللي ChatGPT بيضيفه للروابط)، الموقع يبعت حدث **`ai_referral`** مرة واحدة في الجلسة، ومعاه:
  - `ai_source`: اسم الأداة (chatgpt, perplexity, gemini, claude, copilot, deepseek, meta_ai, you, grok, mistral)
  - `landing_page`: أول صفحة دخل عليها
- في Microsoft Clarity بيتسجل نفس الحدث ومعاه tag اسمه `ai_source`، فتقدر تفلتر تسجيلات الجلسات دي.
- الكود في `src/lib/analytics.ts` (قائمة `AI_SOURCES`). لو ظهرت أداة جديدة، ضيف الدومين بتاعها هناك.

> الحدث بيشتغل بس لو `GA4_ID` (و/أو `CLARITY_ID`) متظبط في إعدادات السيرفر.

## إعداد GA4 (مرة واحدة، من لوحة GA4)

### 1. تسجيل الـ custom dimensions
Admin ← Data display ← Custom definitions ← Create custom dimension:

| Dimension name | Scope | Event parameter |
|---|---|---|
| AI source | Event | `ai_source` |
| AI landing page | Event | `landing_page` |

### 2. مجموعة قنوات مخصصة (Custom channel group)
Admin ← Data display ← Channel groups ← Create new channel group، وضيف قناة اسمها **AI assistants** **فوق** قناة Referral (الترتيب مهم):

- Condition: **Source** ← matches regex:

```
.*(chatgpt\.com|chat\.openai\.com|openai\.com|perplexity\.ai|gemini\.google\.com|bard\.google\.com|claude\.ai|copilot\.microsoft\.com|copilot\.cloud\.microsoft|chat\.deepseek\.com|meta\.ai|you\.com|grok\.com|chat\.mistral\.ai).*
```

دي بتشتغل على البيانات القديمة كمان، لأنها بتعتمد على الـ source اللي GA4 بيسجله أصلًا.

### 3. تقرير جاهز (Exploration)
Explore ← Free form:
- Rows: `Session custom channel group` (المجموعة اللي عملتها) ثم `Session source`
- Columns: لا شيء
- Values: Sessions, Engaged sessions, Key events
- Filter: Session custom channel group = AI assistants

وتقرير تاني للصفحات:
- Rows: `AI landing page` (الـ dimension من الخطوة 1)
- Values: Event count (Event name = `ai_referral`)

### 4. التحويلات
لو `whatsapp_click` و`phone_click` و`form_submit` متعلّمين Key events، هتشوف في نفس التقرير كام تواصل جه من زيارات الذكاء الاصطناعي.

## متابعة شهرية (5 دقايق)

1. افتح التقرير وقارن عدد الجلسات بالشهر اللي فات.
2. شوف أكتر صفحات الناس بتدخلها من الذكاء الاصطناعي، وحدّث المقالات دي الأول.
3. اسأل ChatGPT وGemini وPerplexity نفس الأسئلة كل شهر (مثلًا: «أفضل شركة تصميم مواقع في القاهرة»، «شركة سيو في مصر»، «best web design company in Cairo») وسجّل هل ويب وورك ظهرت ولا لأ.

ملحوظة: جزء من زيارات الذكاء الاصطناعي بييجي من غير referrer (التطبيقات أو النسخ واللصق) فبيظهر كـ Direct. الأرقام دي حد أدنى، مش الرقم الكامل.
