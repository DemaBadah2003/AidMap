import "dotenv/config";
import { randomUUID } from "crypto";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// ============ القيم (نفس خيارات القوائم المنسدلة في الفورم) ============
// لو القيم المخزنة عندك مختلفة عن النص الظاهر، عدّلها من هون فقط.
const TYPE = {
  GOV: "حكومي",
  PRIVATE: "خاص",
  UNRWA: "وكالة (أونروا)",
  INTL: "دولي",
};
const LEVEL = {
  KG: "روضة",
  PRIMARY: "ابتدائي",
  PREP: "اعدادي",
  SEC: "ثانوي",
};
const GENDER = { M: "ذكور", F: "إناث", MIXED: "مشترك" };
const TIMING = { AM: "صباحي", PM: "مسائي", DOUBLE: "ثنائي" };
const DAYS = {
  A: "السبت الاثنين الأربعاء",
  B: "الأحد الثلاثاء الخميس",
  DAILY: "يومي",
};

// المنطقة (location) + الموقع (region) + إحداثيات تقريبية
const AREAS: Record<string, { region: string; lat: number; lng: number }> = {
  "بيت لاهيا": { region: "شمال", lat: 31.55, lng: 34.5 },
  "جباليا": { region: "شمال", lat: 31.53, lng: 34.48 },
  "غزة - الرمال": { region: "غرب", lat: 31.52, lng: 34.44 },
  "الشجاعية": { region: "شرق", lat: 31.495, lng: 34.47 },
  "الزيتون": { region: "شرق", lat: 31.48, lng: 34.46 },
  "النصيرات": { region: "وسط", lat: 31.44, lng: 34.39 },
  "دير البلح": { region: "وسط", lat: 31.42, lng: 34.35 },
  "خان يونس": { region: "جنوب", lat: 31.345, lng: 34.305 },
  "رفح": { region: "جنوب", lat: 31.29, lng: 34.25 },
};

// الرسوم السنوية بالشيكل (حسب النوع والمرحلة) - عدّلها لو بدك
const FEES: Record<string, Record<string, number>> = {
  [TYPE.GOV]: { [LEVEL.KG]: 0, [LEVEL.PRIMARY]: 0, [LEVEL.PREP]: 0, [LEVEL.SEC]: 0 },
  [TYPE.UNRWA]: { [LEVEL.KG]: 0, [LEVEL.PRIMARY]: 0, [LEVEL.PREP]: 0, [LEVEL.SEC]: 0 },
  [TYPE.PRIVATE]: { [LEVEL.KG]: 1500, [LEVEL.PRIMARY]: 2000, [LEVEL.PREP]: 2500, [LEVEL.SEC]: 3000 },
  [TYPE.INTL]: { [LEVEL.KG]: 4000, [LEVEL.PRIMARY]: 5000, [LEVEL.PREP]: 6000, [LEVEL.SEC]: 7000 },
};

// عدد الطلاب التقريبي حسب المرحلة
const BASE_COUNT: Record<string, number> = {
  [LEVEL.KG]: 60,
  [LEVEL.PRIMARY]: 450,
  [LEVEL.PREP]: 380,
  [LEVEL.SEC]: 320,
};

type SchoolRow = [
  name: string,
  schoolType: string,
  level: string,
  gender: string,
  area: string,
  timing: string,
  days: string
];

// ============ قائمة المدارس ============
const SCHOOLS: SchoolRow[] = [
  // ---- حكومي ----
  ["مدرسة بيت لاهيا الابتدائية للبنين", TYPE.GOV, LEVEL.PRIMARY, GENDER.M, "بيت لاهيا", TIMING.AM, DAYS.DAILY],
  ["مدرسة جباليا الإعدادية للبنات", TYPE.GOV, LEVEL.PREP, GENDER.F, "جباليا", TIMING.AM, DAYS.DAILY],
  ["مدرسة الرمال الثانوية للبنين", TYPE.GOV, LEVEL.SEC, GENDER.M, "غزة - الرمال", TIMING.AM, DAYS.A],
  ["مدرسة الشجاعية الثانوية للبنات", TYPE.GOV, LEVEL.SEC, GENDER.F, "الشجاعية", TIMING.PM, DAYS.B],
  ["مدرسة النصيرات الابتدائية المشتركة", TYPE.GOV, LEVEL.PRIMARY, GENDER.MIXED, "النصيرات", TIMING.DOUBLE, DAYS.DAILY],
  ["مدرسة خان يونس الإعدادية للبنين", TYPE.GOV, LEVEL.PREP, GENDER.M, "خان يونس", TIMING.PM, DAYS.A],
  ["روضة رفح الحكومية", TYPE.GOV, LEVEL.KG, GENDER.MIXED, "رفح", TIMING.AM, DAYS.B],

  // ---- وكالة (أونروا) ----
  ["مدرسة ذكور جباليا الابتدائية (أونروا)", TYPE.UNRWA, LEVEL.PRIMARY, GENDER.M, "جباليا", TIMING.DOUBLE, DAYS.DAILY],
  ["مدرسة إناث الزيتون الابتدائية (أونروا)", TYPE.UNRWA, LEVEL.PRIMARY, GENDER.F, "الزيتون", TIMING.AM, DAYS.DAILY],
  ["مدرسة ذكور النصيرات الإعدادية (أونروا)", TYPE.UNRWA, LEVEL.PREP, GENDER.M, "النصيرات", TIMING.PM, DAYS.A],
  ["مدرسة إناث خان يونس الإعدادية (أونروا)", TYPE.UNRWA, LEVEL.PREP, GENDER.F, "خان يونس", TIMING.DOUBLE, DAYS.B],
  ["مدرسة دير البلح الابتدائية المشتركة (أونروا)", TYPE.UNRWA, LEVEL.PRIMARY, GENDER.MIXED, "دير البلح", TIMING.AM, DAYS.DAILY],
  ["مدرسة رفح الإعدادية للبنين (أونروا)", TYPE.UNRWA, LEVEL.PREP, GENDER.M, "رفح", TIMING.PM, DAYS.DAILY],

  // ---- خاص ----
  ["روضة البراعم النموذجية", TYPE.PRIVATE, LEVEL.KG, GENDER.MIXED, "غزة - الرمال", TIMING.AM, DAYS.DAILY],
  ["روضة الأمل الخاصة", TYPE.PRIVATE, LEVEL.KG, GENDER.MIXED, "خان يونس", TIMING.AM, DAYS.DAILY],
  ["مدرسة الأمل الأهلية", TYPE.PRIVATE, LEVEL.PRIMARY, GENDER.MIXED, "غزة - الرمال", TIMING.AM, DAYS.DAILY],
  ["مدرسة النور الخاصة للبنات", TYPE.PRIVATE, LEVEL.PREP, GENDER.F, "غزة - الرمال", TIMING.AM, DAYS.DAILY],
  ["مدرسة الفرسان الخاصة للبنين", TYPE.PRIVATE, LEVEL.SEC, GENDER.M, "جباليا", TIMING.PM, DAYS.A],
  ["مدرسة المستقبل الخاصة", TYPE.PRIVATE, LEVEL.SEC, GENDER.MIXED, "الزيتون", TIMING.DOUBLE, DAYS.B],

  // ---- دولي ----
  ["روضة الرواد الدولية", TYPE.INTL, LEVEL.KG, GENDER.MIXED, "غزة - الرمال", TIMING.AM, DAYS.DAILY],
  ["مدرسة الرواد الدولية - الابتدائية", TYPE.INTL, LEVEL.PRIMARY, GENDER.MIXED, "غزة - الرمال", TIMING.AM, DAYS.DAILY],
  ["مدرسة الرواد الدولية - الإعدادية", TYPE.INTL, LEVEL.PREP, GENDER.MIXED, "غزة - الرمال", TIMING.AM, DAYS.DAILY],
  ["مدرسة الرواد الدولية - الثانوية", TYPE.INTL, LEVEL.SEC, GENDER.MIXED, "النصيرات", TIMING.AM, DAYS.DAILY],
];

async function main() {
  let added = 0;

  for (let i = 0; i < SCHOOLS.length; i++) {
    const [name, schoolType, level, gender, area, timing, days] = SCHOOLS[i];

    // منع التكرار
    const exists = await prisma.school.findFirst({ where: { name } });
    if (exists) {
      console.log(`⏭️  تخطي ${name} (موجودة أصلاً)`);
      continue;
    }

    const a = AREAS[area];
    if (!a) throw new Error(`منطقة غير معرّفة: ${area}`);

    await prisma.school.create({
      data: {
        id: randomUUID(), // جدول School ما عنده default للـ id
        name,
        schoolType,
        level,
        gender,
        location: area,
        region: a.region,
        timing,
        studyDays: days,
        fees: FEES[schoolType][level],
        totalCount: BASE_COUNT[level] + ((i * 37) % 150),
        // انحراف بسيط عشان ما تتراكب النقاط على الخريطة
        latitude: Number((a.lat + (i % 5) * 0.002).toFixed(6)),
        longitude: Number((a.lng + (i % 4) * 0.002).toFixed(6)),
      },
    });

    added++;
    console.log(`✅ ${name}`);
  }

  console.log(`تمت إضافة ${added} مدرسة 🎉`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });