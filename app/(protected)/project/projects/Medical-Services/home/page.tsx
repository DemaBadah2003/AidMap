'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  Landmark,
  Layers,
  Loader2,
  MapPin,
  Search,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const API = '/api/project/Medical-Services/hospitals';
const DETAILS_URL = '/project/projects/Medical-Services/hospitals';
const LOCATIONS = ['شمال', 'جنوب', 'شرق', 'غرب', 'وسط'];

type Hospital = {
  id: string;
  hospitalType: string;
  hospitalName: string;
  region: string;
  phone: string;
};
type Department = {
  id: string;
  name: string;
  deptType: string;
  status: string;
};
type Service = {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  departmentName: string;
};
type Doctor = {
  id: string;
  name: string;
  specialty: string;
  workSchedule: string;
  departmentId: string | null;
};

const selectClass =
  'h-14 w-full rounded-2xl border bg-background px-4 text-start text-sm shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50';

async function getJSON(url: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function StatCard({
  title,
  value,
  icon: Icon,
  className,
}: {
  title: string;
  value: number;
  icon: any;
  className: string;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-2xl p-6 text-white shadow-md ${className}`}
    >
      <div className="text-start">
        <p className="text-sm opacity-90">{title}</p>
        <p className="mt-1 text-3xl font-bold">{value}</p>
      </div>
      <Icon className="h-9 w-9 opacity-90" />
    </div>
  );
}

export default function MedicalHomePage() {
  const router = useRouter();

  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState('');
  const [location, setLocation] = useState('');
  const [hospitalId, setHospitalId] = useState('');

  const [departments, setDepartments] = useState<Department[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    (async () => {
      const data = await getJSON(API);
      setHospitals(Array.isArray(data?.hospitals) ? data.hospitals : []);
      setLoading(false);
    })();
  }, []);

  // المستشفيات حسب الموقع + البحث
  const hospitalOptions = useMemo(() => {
    const text = q.trim().toLowerCase();
    return hospitals.filter((h) => {
      const matchLocation = !location || h.region === location;
      const matchQ =
        !text ||
        h.hospitalName?.toLowerCase().includes(text) ||
        h.region?.toLowerCase().includes(text);
      return matchLocation && matchQ;
    });
  }, [hospitals, location, q]);

  const selected = useMemo(
    () => hospitals.find((h) => h.id === hospitalId) || null,
    [hospitals, hospitalId],
  );

  // جلب تفاصيل المستشفى المختار
  useEffect(() => {
    if (!hospitalId) {
      setDepartments([]);
      setServices([]);
      setDoctors([]);
      return;
    }
    let cancelled = false;
    setLoadingDetails(true);
    (async () => {
      const [d, s, doc] = await Promise.all([
        getJSON(`${API}/${hospitalId}/departments`),
        getJSON(`${API}/${hospitalId}/service`),
        getJSON(`${API}/${hospitalId}/doctors`),
      ]);
      if (cancelled) return;
      setDepartments(d || []);
      setServices(s || []);
      setDoctors(doc || []);
      setLoadingDetails(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [hospitalId]);

  const onLocationChange = (v: string) => {
    setLocation(v);
    setHospitalId('');
  };

  const clearFilters = () => {
    setQ('');
    setLocation('');
    setHospitalId('');
  };

  const stats = useMemo(
    () => ({
      total: hospitalOptions.length,
      government: hospitalOptions.filter((h) => h.hospitalType === 'حكومية')
        .length,
      other: hospitalOptions.filter((h) => h.hospitalType !== 'حكومية').length,
    }),
    [hospitalOptions],
  );

  const deptName = (id: string | null) =>
    departments.find((d) => d.id === id)?.name || '—';

  return (
    <div className="w-full space-y-6 px-4 py-6" dir="rtl">
      {/* العنوان */}
      <div className="flex items-start justify-between gap-4">
        <div className="text-start">
          <h1 className="text-3xl font-bold text-blue-700">
            نظام فلترة المستشفيات
          </h1>
          <p className="mt-1 text-sm text-blue-600">
            عرض البيانات للمواطنين والإدارة
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.back()}
          className="gap-2 rounded-lg"
        >
          رجوع <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* الإحصائيات */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          title="المستشفيات المتاحة"
          value={stats.total}
          icon={Building2}
          className="bg-blue-600"
        />
        <StatCard
          title="مستشفيات حكومية"
          value={stats.government}
          icon={Landmark}
          className="bg-emerald-600"
        />
        <StatCard
          title="خاص ووكالة"
          value={stats.other}
          icon={Stethoscope}
          className="bg-purple-600"
        />
      </div>

      {/* الفلاتر */}
      <Card className="rounded-3xl border shadow-md">
        <CardContent className="space-y-4 p-6">
          <div className="relative">
            <Search className="absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث باسم المستشفى أو الموقع..."
              className="h-12 rounded-2xl pe-11"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* 1) الموقع */}
            <select
              className={selectClass}
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
            >
              <option value="">كل المواقع</option>
              {LOCATIONS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>

            {/* 2) المستشفى */}
            <select
              className={selectClass}
              value={hospitalId}
              onChange={(e) => setHospitalId(e.target.value)}
              disabled={!location}
            >
              <option value="">اختر المستشفى</option>
              {hospitalOptions.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.hospitalName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="rounded-xl"
            >
              مسح الفلاتر
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* النتائج */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : !selected ? (
        hospitalOptions.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed py-20 text-center text-sm text-muted-foreground">
            لا توجد مستشفيات تطابق معايير البحث الحالية
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hospitalOptions.map((h) => (
              <Card
                key={h.id}
                onClick={() => {
                  setLocation(h.region);
                  setHospitalId(h.id);
                }}
                className="cursor-pointer rounded-xl border shadow-sm transition-colors hover:bg-muted/30"
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-start">
                    <p className="font-bold">{h.hospitalName}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {h.region} •{' '}
                      {h.hospitalType}
                    </p>
                  </div>
                  <ChevronLeft className="h-4 w-4 text-muted-foreground" />
                </CardContent>
              </Card>
            ))}
          </div>
        )
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">
              {selected.hospitalName}
              <span className="mr-2 text-sm font-normal text-muted-foreground">
                ({selected.region})
              </span>
            </h2>
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg"
              onClick={() => router.push(`${DETAILS_URL}/${selected.id}`)}
            >
              فتح صفحة المستشفى
            </Button>
          </div>

          {loadingDetails ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* الأقسام */}
              <Card className="rounded-2xl border shadow-sm">
                <CardContent className="space-y-3 p-5">
                  <p className="flex items-center gap-2 font-bold text-emerald-700">
                    <Layers className="h-5 w-5" /> الأقسام ({departments.length}
                    )
                  </p>
                  {departments.length === 0 ? (
                    <p className="text-sm italic text-muted-foreground">
                      لا توجد أقسام
                    </p>
                  ) : (
                    <ul className="max-h-80 space-y-2 overflow-y-auto">
                      {departments.map((d) => (
                        <li
                          key={d.id}
                          className="rounded-lg border p-3 text-sm"
                        >
                          <p className="font-semibold">{d.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {d.deptType} • {d.status}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>

              {/* الخدمات */}
              <Card className="rounded-2xl border shadow-sm">
                <CardContent className="space-y-3 p-5">
                  <p className="flex items-center gap-2 font-bold text-purple-700">
                    <Stethoscope className="h-5 w-5" /> الخدمات (
                    {services.length})
                  </p>
                  {services.length === 0 ? (
                    <p className="text-sm italic text-muted-foreground">
                      لا توجد خدمات
                    </p>
                  ) : (
                    <ul className="max-h-80 space-y-2 overflow-y-auto">
                      {services.map((s) => (
                        <li
                          key={s.id}
                          className="flex items-center justify-between rounded-lg border p-3 text-sm"
                        >
                          <div>
                            <p className="font-semibold">{s.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {s.departmentName}
                            </p>
                          </div>
                          <div className="text-end">
                            <p className="font-bold text-blue-600">
                              {s.price} ₪
                            </p>
                            <p
                              className={`text-[11px] ${
                                s.isAvailable
                                  ? 'text-green-600'
                                  : 'text-red-500'
                              }`}
                            >
                              {s.isAvailable ? 'متوفرة' : 'غير متوفرة'}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>

              {/* الأطباء */}
              <Card className="rounded-2xl border shadow-sm">
                <CardContent className="space-y-3 p-5">
                  <p className="flex items-center gap-2 font-bold text-blue-700">
                    <UserRound className="h-5 w-5" /> الأطباء ({doctors.length})
                  </p>
                  {doctors.length === 0 ? (
                    <p className="text-sm italic text-muted-foreground">
                      لا يوجد أطباء
                    </p>
                  ) : (
                    <ul className="max-h-80 space-y-2 overflow-y-auto">
                      {doctors.map((doc) => (
                        <li
                          key={doc.id}
                          className="rounded-lg border p-3 text-sm"
                        >
                          <p className="font-semibold">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.specialty} • {deptName(doc.departmentId)}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {doc.workSchedule}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
