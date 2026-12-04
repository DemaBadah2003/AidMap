import "dotenv/config";
import { PrismaClient, HospitalType } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

type DeptTemplate = {
  name: string;
  deptType: string;
  description: string;
  specialty: string; // تخصص الأطباء في هذا القسم
  doctorsCount: number;
  services: { name: string; price: number }[]; // السعر المذكور = سعر المستشفى الخاص (شيكل)
};

// ============ قوالب الأقسام حسب نوع المستشفى ============
const TEMPLATES: Record<HospitalType, DeptTemplate[]> = {
  GOVERNMENT: [
    {
      name: "قسم الطوارئ",
      deptType: "طوارئ",
      description: "استقبال الحالات الطارئة والإصابات على مدار الساعة",
      specialty: "طب الطوارئ",
      doctorsCount: 2,
      services: [
        { name: "كشف طوارئ", price: 50 },
        { name: "تضميد وخياطة جروح", price: 80 },
        { name: "إسعاف وإنعاش", price: 150 },
      ],
    },
    {
      name: "قسم الباطنة",
      deptType: "سريري",
      description: "تشخيص وعلاج أمراض الباطنة والسكري والضغط",
      specialty: "الأمراض الباطنية",
      doctorsCount: 2,
      services: [
        { name: "كشف باطنة", price: 60 },
        { name: "متابعة مرضى السكري", price: 40 },
        { name: "قياس ضغط وسكر", price: 15 },
      ],
    },
    {
      name: "قسم الجراحة العامة",
      deptType: "سريري",
      description: "العمليات الجراحية العامة والجراحة الطارئة",
      specialty: "الجراحة العامة",
      doctorsCount: 2,
      services: [
        { name: "كشف جراحة", price: 70 },
        { name: "عملية زائدة دودية", price: 1500 },
        { name: "عملية فتق", price: 1800 },
      ],
    },
    {
      name: "قسم الأطفال",
      deptType: "سريري",
      description: "رعاية صحية للأطفال وحديثي الولادة",
      specialty: "طب الأطفال",
      doctorsCount: 2,
      services: [
        { name: "كشف أطفال", price: 50 },
        { name: "تطعيمات", price: 20 },
        { name: "حضانة أطفال خدّج (يومي)", price: 400 },
      ],
    },
    {
      name: "قسم النساء والولادة",
      deptType: "سريري",
      description: "متابعة الحمل والولادة وأمراض النساء",
      specialty: "النساء والتوليد",
      doctorsCount: 2,
      services: [
        { name: "كشف نساء", price: 60 },
        { name: "متابعة حمل", price: 50 },
        { name: "ولادة طبيعية", price: 1200 },
        { name: "ولادة قيصرية", price: 2500 },
      ],
    },
    {
      name: "قسم العظام",
      deptType: "سريري",
      description: "علاج الكسور وإصابات العظام والمفاصل",
      specialty: "جراحة العظام",
      doctorsCount: 1,
      services: [
        { name: "كشف عظام", price: 60 },
        { name: "تجبيس كسر", price: 120 },
        { name: "تصوير أشعة عظام", price: 50 },
      ],
    },
  ],

  PRIVATE: [
    {
      name: "قسم الطوارئ",
      deptType: "طوارئ",
      description: "استقبال الحالات الطارئة على مدار الساعة",
      specialty: "طب الطوارئ",
      doctorsCount: 1,
      services: [
        { name: "كشف طوارئ", price: 100 },
        { name: "تضميد وخياطة جروح", price: 150 },
      ],
    },
    {
      name: "عيادات الباطنة",
      deptType: "عيادة",
      description: "عيادات متخصصة في الأمراض الباطنية والقلب",
      specialty: "الأمراض الباطنية",
      doctorsCount: 2,
      services: [
        { name: "كشف باطنة", price: 100 },
        { name: "تخطيط قلب (ECG)", price: 60 },
        { name: "كشف قلب", price: 120 },
      ],
    },
    {
      name: "عيادات الأطفال",
      deptType: "عيادة",
      description: "كشف ومتابعة صحة الأطفال",
      specialty: "طب الأطفال",
      doctorsCount: 1,
      services: [
        { name: "كشف أطفال", price: 80 },
        { name: "تطعيمات", price: 40 },
      ],
    },
    {
      name: "عيادات النساء والولادة",
      deptType: "عيادة",
      description: "متابعة الحمل والولادة وأمراض النساء",
      specialty: "النساء والتوليد",
      doctorsCount: 2,
      services: [
        { name: "كشف نساء", price: 100 },
        { name: "فحص سونار حمل", price: 80 },
        { name: "ولادة طبيعية", price: 1800 },
        { name: "ولادة قيصرية", price: 3500 },
      ],
    },
    {
      name: "قسم المختبر والأشعة",
      deptType: "مساند",
      description: "التحاليل المخبرية والتصوير الطبي",
      specialty: "الأشعة والتشخيص",
      doctorsCount: 1,
      services: [
        { name: "تحليل دم شامل (CBC)", price: 30 },
        { name: "تحليل سكر", price: 15 },
        { name: "أشعة سينية (X-Ray)", price: 60 },
        { name: "سونار بطن", price: 80 },
      ],
    },
  ],

  UNRWA: [
    {
      name: "عيادة الطب العام",
      deptType: "عيادة",
      description: "فحص عام وعلاج الأمراض الشائعة للاجئين المسجلين",
      specialty: "الطب العام",
      doctorsCount: 2,
      services: [
        { name: "كشف طب عام", price: 0 },
        { name: "صرف أدوية", price: 0 },
        { name: "متابعة أمراض مزمنة", price: 0 },
      ],
    },
    {
      name: "عيادة الأمومة والطفولة",
      deptType: "عيادة",
      description: "رعاية الحوامل وتطعيم ومتابعة الأطفال",
      specialty: "صحة الأم والطفل",
      doctorsCount: 1,
      services: [
        { name: "متابعة حمل", price: 0 },
        { name: "تطعيمات أطفال", price: 0 },
        { name: "متابعة نمو الطفل", price: 0 },
      ],
    },
    {
      name: "عيادة الأسنان",
      deptType: "عيادة",
      description: "فحص وعلاج الأسنان الأساسي",
      specialty: "طب الأسنان",
      doctorsCount: 1,
      services: [
        { name: "كشف أسنان", price: 0 },
        { name: "حشو سن", price: 0 },
        { name: "خلع سن", price: 0 },
      ],
    },
    {
      name: "المختبر",
      deptType: "مساند",
      description: "التحاليل المخبرية الأساسية",
      specialty: "التحاليل الطبية",
      doctorsCount: 1,
      services: [
        { name: "تحليل دم", price: 0 },
        { name: "تحليل بول", price: 0 },
      ],
    },
  ],
};

// ============ أسماء أطباء تجريبية (وهمية) ============
const DOCTOR_NAMES = [
  "د. أحمد الشوا", "د. محمود أبو سمرة", "د. خالد النجار", "د. يوسف العجلة",
  "د. سامي الحلبي", "د. إبراهيم البُطش", "د. عمر الأغا", "د. هاني القدرة",
  "د. ماجد أبو جياب", "د. رامي الدحدوح", "د. نادر الكحلوت", "د. بسام المصري",
  "د. وائل صيام", "د. فادي العطار", "د. ياسر حمد", "د. طارق شحادة",
  "د. سمر الغول", "د. هدى أبو شعبان", "د. لينا الخطيب", "د. ريم النمر",
  "د. أمل البرغوثي", "د. منى أبو عمرة", "د. دعاء الفرا", "د. نور الزعانين",
  "د. إيمان عوض", "د. شيرين الهندي", "د. رنا حجازي", "د. هبة سكيك",
];

const SCHEDULES = [
  "السبت - الخميس: 8:00 ص - 2:00 م",
  "السبت - الأربعاء: 9:00 ص - 3:00 م",
  "الأحد - الخميس: 10:00 ص - 4:00 م",
  "مناوبات: يوم عمل / يومين راحة (24 ساعة)",
  "السبت - الخميس: 2:00 م - 8:00 م",
];

let nameCounter = 0;
let phoneCounter = 1000;

const nextDoctorName = () => DOCTOR_NAMES[nameCounter++ % DOCTOR_NAMES.length];
const nextPhone = () => `059${String(8000000 + phoneCounter++).slice(0, 7)}`;
const scheduleFor = (i: number) => SCHEDULES[i % SCHEDULES.length];

async function main() {
  const hospitals = await prisma.hospital.findMany();
  console.log(`تم العثور على ${hospitals.length} مستشفى`);

  for (const hospital of hospitals) {
    // تخطي المستشفى لو عنده أقسام (عشان ما يتكرر لو شغلت السكربت مرتين)
    const existing = await prisma.department.count({
      where: { hospitalId: hospital.id },
    });
    if (existing > 0) {
      console.log(`⏭️  تخطي ${hospital.name} (فيه أقسام أصلاً)`);
      continue;
    }

    const templates = TEMPLATES[hospital.type];
    const isPrivate = hospital.type === "PRIVATE";

    for (const t of templates) {
      const department = await prisma.department.create({
        data: {
          name: t.name,
          deptType: t.deptType,
          description: t.description,
          hospitalId: hospital.id,
        },
      });

      // الخدمات
      await prisma.service.createMany({
        data: t.services.map((s) => ({
          name: s.name,
          // الخاص: السعر كامل | حكومي: نص السعر تقريباً | الأونروا: مجاني
          price:
            hospital.type === "UNRWA"
              ? 0
              : isPrivate
              ? s.price
              : Math.round(s.price / 2),
          isAvailable: true,
          departmentId: department.id,
        })),
      });

      // الأطباء
      for (let i = 0; i < t.doctorsCount; i++) {
        await prisma.doctor.create({
          data: {
            name: nextDoctorName(),
            phone: nextPhone(),
            specialty: t.specialty,
            description: `أخصائي ${t.specialty} في ${hospital.name}`,
            workSchedule: scheduleFor(i + nameCounter),
            hospitalId: hospital.id,
            departmentId: department.id,
          },
        });
      }
    }

    console.log(`✅ ${hospital.name}: ${templates.length} أقسام`);
  }

  console.log("تمت إضافة الأقسام والخدمات والأطباء 🎉");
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