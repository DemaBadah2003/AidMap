# AidMap | نظام الإغاثة

## لقطات من التطبيق

### الصفحة الرئيسية والخريطة

<p align="center">
  <img src="doc/screenshots/home.png" alt="الصفحة الرئيسية" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/home1.png" alt="الخريطة التفاعلية لجميع الخدمات" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/home11'.png" alt="خيارات تصفية عناصر الخريطة" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/home2.png" alt="مراكز الإيواء على الخريطة" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/home3.png" alt="النقاط الطبية على الخريطة" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/home4.png" alt="محطات المياه على الخريطة" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/home5.png" alt="نقاط توزيع الغذاء على الخريطة" width="100%">
</p>

### خدمات المواطنين

<p align="center">
  <img src="doc/screenshots/22.png" alt="تسجيل مستفيد" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/33.png" alt="طلب مساعدة إغاثية" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/44.png" alt="الاستعلام عن المساعدات" width="100%">
</p>

### تسجيل الدخول وإنشاء الحساب

<p align="center">
  <img src="doc/screenshots/si2.png" alt="تسجيل الدخول" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/si22.png" alt="إنشاء حساب" width="100%">
</p>

### لوحة الإدارة والخدمات

<p align="center">
  <img src="doc/screenshots/si31.png" alt="لوحة التحكم" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/si32.png" alt="فلترة المستشفيات" width="100%">
</p>

<p align="center">
  <img src="doc/screenshots/si33.png" alt="فلترة المدارس" width="100%">
</p>

منصة ويب للإغاثة في أوقات الحرب في قطاع غزة، تساعد المواطنين على الوصول السريع إلى أقرب الخدمات الأساسية على الخريطة:

- 🏠 **مراكز الإيواء**
- 🏥 **النقاط الطبية**
- 🍞 **مؤسسات توزيع المساعدات الغذائية**
- 💧 **محطات المياه**
- 🏫 **المدارس والنقاط التعليمية**

## الميزة الأساسية

عند تسجيل الدخول إلى المنصة، يستطيع المستخدم تحديد **أقرب نقطة تعليمية** إليه، لدعم استمرار التعليم للطلاب رغم ظروف الحرب.

تعمل الواجهة باللغة العربية وبدعم اتجاه الكتابة من اليمين إلى اليسار (RTL).

## المحتويات

- [الميزة الأساسية](#الميزة-الأساسية)
- [المميزات](#المميزات)
- [التقنيات](#التقنيات)
- [متطلبات التشغيل](#متطلبات-التشغيل)
- [التثبيت والتشغيل المحلي](#التثبيت-والتشغيل-المحلي)
- [إعداد قاعدة البيانات](#إعداد-قاعدة-البيانات)
- [متغيرات البيئة](#متغيرات-البيئة)
- [الصفحات](#الصفحات)
- [واجهات API](#واجهات-api)
- [هيكل المشروع](#هيكل-المشروع)
- [الأوامر المتاحة](#الأوامر-المتاحة)
- [ملاحظات الأمان والتطوير](#ملاحظات-الأمان-والتطوير)

## المميزات

- تسجيل الدخول وإنشاء الحساب واستعادة كلمة المرور عبر البريد الإلكتروني، مع خيار "تذكرني على هذا الجهاز" (NextAuth).
- صفحة رئيسية عامة تتيح للزائر تسجيل مستفيد وطلب مساعدة وفحص حالة الطلب بدون تسجيل دخول.
- تسجيل المستفيدين (الاسم، رقم الهاتف، عدد أفراد الأسرة، المخيم أو المنطقة).
- طلب مساعدة إغاثية (غذاء، طبي، سكن) مع الاسم الرباعي ورقم الهوية والعنوان والملاحظات الخاصة.
- صفحة "مساعداتي" للاستعلام عن حالة الطلب برقم الهوية الوطنية.
- لوحة تحكم بإحصائيات (المستفيدون، المساعدات، مراكز الإيواء، المستشفيات) وإجراءات سريعة (تسجيل مستفيد، إضافة مساعدة، توزيع المساعدات، إضافة مكان، مراكز الإيواء، المستشفيات، الطوارئ، المؤسسات).
- خريطة تفاعلية تعرض مراكز الإيواء والمستشفيات ونقاط المياه ونقاط توزيع المساعدات، مع البحث وطلب المسارات (مشي، سيارة، دراجة) عبر OSRM.
- الخدمات الطبية والصحية: عرض المستشفيات (حكومية، خاصة ووكالة) مع البحث بالاسم أو الموقع والفلترة.
- الخدمات التعليمية والطلاب: فلترة المدارس حسب المحافظة والمنطقة ونوع المدرسة والمرحلة التعليمية ونوع الطلاب والتكلفة، مع إحصاءات المدارس المتاحة والطلاب والمدارس المجانية.
- صفحة الملف الشخصي: عرض معلومات الحساب وتعديلها وتغيير كلمة المرور.
- واجهة عربية كاملة (RTL).

## التقنيات

- **Next.js 16** باستخدام App Router وReact 19.
- **TypeScript** و**Tailwind CSS 4**.
- **PostgreSQL** مع **Prisma ORM 7** وموائم `@prisma/adapter-pg`.
- **NextAuth** للمصادقة والجلسات، و`bcrypt` لتجزئة كلمات المرور.
- **MapLibre GL** للخرائط.
- **Zod** و**React Hook Form** للتحقق من النماذج.
- **Nodemailer** لإرسال رسائل البريد، و**Sonner** للإشعارات.

## متطلبات التشغيل

- Node.js 20.9 أو أحدث.
- npm.
- قاعدة بيانات PostgreSQL يمكن للتطبيق الوصول إليها.

## التثبيت والتشغيل المحلي

1. نزّل المستودع وانتقل إلى مجلده.
2. ثبّت الاعتماديات:

   ```bash
   npm ci
   ```

3. أنشئ ملف `.env` في جذر المشروع واملأ الإعدادات المطلوبة الموضحة في قسم [متغيرات البيئة](#متغيرات-البيئة).
4. جهّز قاعدة البيانات وولّد Prisma Client:

   ```bash
   npm run prisma:push
   npm run prisma:generate
   ```

5. شغّل خادم التطوير:

   ```bash
   npm run dev
   ```

   افتح [http://localhost:3000](http://localhost:3000).

لإنشاء نسخة إنتاجية وتشغيلها:

```bash
npm run build
npm run start
```

يتضمن أمر البناء توليد Prisma Client قبل بناء Next.js.

## إعداد قاعدة البيانات

مصدر مخطط قاعدة البيانات هو [`prisma/schema.prisma`](./prisma/schema.prisma)، وإعداد اتصال Prisma موجود في [`prisma.config.ts`](./prisma.config.ts). عيّن `DATABASE_URL` إلى عنوان PostgreSQL، ثم استخدم:

```bash
# مزامنة المخطط مع قاعدة بيانات التطوير
npm run prisma:push

# توليد Prisma Client
npm run prisma:generate

# فتح واجهة استعراض البيانات
npm run prisma:studio
```

توجد ملفات migrations في `prisma/migrations`. لنشر migrations موجودة على بيئة إنتاجية:

```bash
npx prisma migrate deploy
```

### بيانات التطوير الأولية

يمكن تشغيل seed المعرّف في إعداد Prisma باستخدام:

```bash
npx prisma db seed
```

**تحذير:** [`prisma/seed.js`](./prisma/seed.js) يحذف المستخدمين والأدوار الموجودة قبل إضافة بيانات اختبارية، ويتضمن حسابات اختبار بكلمات مرور ضعيفة. استخدمه على قاعدة بيانات محلية مؤقتة فقط، ولا تشغّله على بيانات إنتاجية. غيّر كلمات مرور أي حسابات اختبار قبل استخدام بيئة مشتركة.

## متغيرات البيئة

أنشئ `.env` محلياً؛ لا تضع القيم السرية في Git أو في ملفات الواجهة العامة.

| المتغير | مطلوب | الاستخدام |
| --- | --- | --- |
| `DATABASE_URL` | نعم | اتصال PostgreSQL الذي يستخدمه Prisma. |
| `NEXTAUTH_SECRET` | نعم | توقيع جلسات ورموز NextAuth. استخدم قيمة عشوائية قوية. |
| `NEXTAUTH_URL` | نعم | عنوان التطبيق، مثل `http://localhost:3000` محلياً؛ يُستخدم أيضاً في روابط استعادة كلمة المرور. |
| `SMTP_HOST` | لرسائل البريد | خادم SMTP. |
| `SMTP_PORT` | لرسائل البريد | منفذ SMTP؛ يستخدم الكود 465 افتراضياً عند عدم تحديده. |
| `SMTP_USER` | لرسائل البريد | اسم مستخدم SMTP. |
| `SMTP_PASS` | لرسائل البريد | كلمة مرور SMTP. |
| `SMTP_SENDER` | لرسائل البريد | الاسم الظاهر للمرسل. |
| `SMTP_FROM` | لرسائل البريد | عنوان البريد الذي يرسل منه التطبيق. |
| `NEXT_PUBLIC_BASE_PATH` | اختياري | بادئة المسار عند نشر التطبيق تحت مسار فرعي؛ يجب أن تتوافق مع إعداد `basePath` في Next.js. |
| `OSRM_BASE_URL` | اختياري | خادم OSRM؛ إن لم يُحدد يستخدم التطبيق `https://router.project-osrm.org`. |
| `GRAPHHOPPER_API_KEY` | اختياري | مفتاح GraphHopper عند اختيار محرك المسارات هذا. |
| `VALHALLA_BASE_URL` | اختياري | عنوان خادم Valhalla عند استخدامه. |

مثال محلي بالقيم الوهمية فقط:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/aidmap?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="استبدل-هذه-القيمة-بقيمة-عشوائية-قوية"

# إعدادات البريد مطلوبة للميزات التي ترسل بريداً، مثل استعادة كلمة المرور
SMTP_HOST=""
SMTP_PORT="465"
SMTP_USER=""
SMTP_PASS=""
SMTP_SENDER="AidMap"
SMTP_FROM=""

# إعدادات اختيارية للمسارات والنشر تحت مسار فرعي
OSRM_BASE_URL="https://router.project-osrm.org"
GRAPHHOPPER_API_KEY=""
VALHALLA_BASE_URL=""
NEXT_PUBLIC_BASE_PATH=""
```

ميزة استعادة كلمة المرور تحتاج إعداد SMTP لإرسال رابط إعادة التعيين. واجهة التسجيل الحالية تفعّل الحساب مباشرة ولا ترسل رسالة تحقق عند التسجيل.

## الصفحات

### عامة

- `/` — الصفحة الرئيسية والخدمات العامة.
- `/users/RegisterBeneficiary` — تسجيل مستفيد.
- `/users/requestAid` — تقديم طلب مساعدة.
- `/users/myAid` — متابعة طلب مساعدة.
- `/users/MapPreview` — استعراض الخريطة للأماكن المتاحة.
- `/project/projects/Medical-Services/home` — الاستعلام عن الخدمات الطبية.
- `/project/projects/education/school/query` — الاستعلام عن المدارس.

### المصادقة والحساب

- `/signin` — تسجيل الدخول.
- `/signup` — إنشاء حساب.
- `/reset-password` — طلب رابط إعادة تعيين كلمة المرور.
- `/change-password` — تعيين كلمة مرور باستخدام رابط إعادة التعيين.
- `/verify-email` — التحقق من البريد باستخدام رمز.
- `/profile-page` — الملف الشخصي.
- `/profile-page/edit` — تعديل بيانات الملف الشخصي.
- `/profile-page/security/change-password` — تغيير كلمة المرور بعد تسجيل الدخول.

### لوحة التحكم والإدارة

- `/dashboard` — لوحة التحكم.
- `/project/MapPreview` — معاينة الخريطة.
- `/project/admins/addAid` و`/project/admins/distributeAid` — إضافة المساعدات وتوزيعها.
- `/project/admins/adminBeneficiary` — إدارة المستفيدين.
- `/project/admins/addPlaces` — إضافة الأماكن.
- `/project/projects/camp/*` — المخيمات ومراكز الإيواء والمشرفون والطوارئ.
- `/project/projects/Medical-Services/*` — المستشفيات والأقسام والأطباء والعيادات.
- `/project/projects/food-water/*` — المستفيدون والمنتجات والغذاء والمياه.
- `/project/projects/institution/*` — المؤسسات والخدمات.
- `/project/projects/education/school` — إدارة المدارس.

تختلف صلاحية الوصول حسب المسار والدور. يوجّه middleware المستخدم غير المسجّل إلى `/signin` عند فتح لوحة التحكم أو مسارات المشروع المحمية، ويقيّد مجموعة من مسارات الإدارة بدور `admin`.

## واجهات API

توجد Route Handlers في `app/api`. المجموعات الأساسية:

| المسار | الغرض |
| --- | --- |
| `/api/auth/*` | تسجيل الدخول عبر NextAuth والتسجيل والتحقق وإعادة تعيين كلمة المرور. |
| `/api/profile-page/*` | جلب الملف الشخصي وتعديله وتغيير كلمة المرور. |
| `/api/project/places` و`/api/geocode` و`/api/project/route` | الأماكن والبحث الجغرافي والمسارات. |
| `/api/project/Medical-Services/*` | المستشفيات والأقسام والأطباء والخدمات والاستعلامات الطبية. |
| `/api/project/camp/*` | المخيمات والإيواء والمشرفون والطوارئ. |
| `/api/project/food-water/*` | بيانات الغذاء والمياه. |
| `/api/project/projects/*` | العناوين والمخيمات والمستفيدون والمؤسسات والمساعدات وجهات الاتصال. |
| `/api/project/admins/*` | إضافة المساعدات وتوزيعها وإدارة المستفيدين. |
| `/api/project/education/schools` | بيانات المدارس. |
| `/api/project/users/*` | تسجيل المستفيدين وطلبات المساعدة ومتابعتها. |

تستخدم معظم واجهات `/api/project/*` جلسة مصادقة؛ توجد استثناءات عامة محددة في [`middleware.ts`](./middleware.ts). قد تطبق Route Handlers تحققاً إضافياً بحسب العملية.

## هيكل المشروع

```text
app/
  (auth)/                 صفحات تسجيل الدخول والتسجيل وإعادة تعيين كلمة المرور
  (public)/               الصفحة العامة وخدمات المواطنين
  (protected)/            لوحة التحكم وصفحات إدارة المشروع
  api/                    واجهات API وRoute Handlers
  profile-page/           صفحات الملف الشخصي
  components/             مكونات الواجهة والتخطيطات
components/               مكونات مشتركة ومكونات الواجهة
config/                   إعدادات وأنواع التطبيق
hooks/                    React hooks مشتركة
lib/                      Prisma وأدوات وعميل API والمصادقة
prisma/
  migrations/             migrations قاعدة البيانات
  schema.prisma           مخطط البيانات
  seed.js                 بيانات اختبار أولية
providers/                مزودات React مثل الجلسة والإعدادات
services/                 خدمات البريد وسجل النظام
```

## الأوامر المتاحة

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل Next.js في وضع التطوير. |
| `npm run build` | توليد Prisma Client وبناء التطبيق. |
| `npm run start` | تشغيل نسخة الإنتاج بعد البناء. |
| `npm run lint` | تشغيل ESLint. |
| `npm run format` | تنسيق ملفات المشروع باستخدام Prettier؛ يكتب التغييرات على الملفات. |
| `npm run prisma:generate` | توليد Prisma Client. |
| `npm run prisma:push` | مزامنة مخطط Prisma مع قاعدة البيانات. |
| `npm run prisma:migrate` | تشغيل أمر Prisma Migrate؛ استخدم أمراً صريحاً مثل `npx prisma migrate dev` للتطوير أو `npx prisma migrate deploy` للإنتاج. |
| `npm run prisma:studio` | تشغيل Prisma Studio. |
| `npm run build:staging` | نسخ `.env.staging` إلى `.env.local` ثم بناء التطبيق؛ يتطلب وجود الملف وبيئة أوامر تدعم `cp`. |
| `npx tsc --noEmit` | فحص أنواع TypeScript دون إنشاء ملفات إخراج. |

لا يوجد حالياً سكربت `test` في `package.json`.

## ملاحظات الأمان والتطوير

- لا ترفع `.env` أو أي مفاتيح SMTP أو أسرار مصادقة إلى Git.
- لا تستخدم seed على قاعدة بيانات إنتاجية؛ فهو يحذف المستخدمين والأدوار الحالية.
- غيّر بيانات كلمات المرور الاختبارية قبل مشاركة بيئة التطوير.
- واجهة طلب استعادة كلمة المرور تعتمد على إعداد SMTP، ورابطها يعتمد على `NEXTAUTH_URL`.
- تُحفظ كلمات المرور باستخدام `bcrypt`. لا تخزن كلمات مرور نصية صريحة في قاعدة البيانات.
- عند تغيير مخطط Prisma، حدّث `prisma/schema.prisma` ثم أنشئ/طبّق migration مناسبة أو استخدم `prisma:push` في التطوير.
