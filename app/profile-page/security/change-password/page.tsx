'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const PASSWORD_ERROR_MESSAGE = 'كلمة المرور غير صحيحة.';

export default function ChangePasswordPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [visiblePasswords, setVisiblePasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const togglePasswordVisibility = (
    field: keyof typeof visiblePasswords,
  ) => {
    setVisiblePasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      toast.error(PASSWORD_ERROR_MESSAGE);
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error(PASSWORD_ERROR_MESSAGE);
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error(PASSWORD_ERROR_MESSAGE);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/profile-page/change-password', {
        method: 'PUT',
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }),
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || PASSWORD_ERROR_MESSAGE);
      }

      toast.success('تم تغيير كلمة السر بنجاح.');
      router.push('/profile-page');
    } catch (error) {
      console.error(error);
      toast.error(PASSWORD_ERROR_MESSAGE);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full py-10" dir="rtl">
      <div className="mx-auto w-full max-w-[800px] px-6 space-y-6">
        
        {/* العنوان */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#181c32]">
            تغيير كلمة المرور
          </h1>
          <p className="text-sm text-muted-foreground">
            تحديث كلمة مرور حسابك
          </p>
        </div>

        {/* بطاقة النموذج */}
        <form
          onSubmit={handleSave}
          className="rounded-2xl border bg-background p-5 shadow-sm"
        >
          <h3 className="mb-4 font-semibold text-right">الأمان</h3>

          <div className="space-y-4 text-sm text-right">
            {/* كلمة المرور الحالية */}
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground">
                كلمة المرور الحالية
              </label>
              <div className="relative">
                <input
                  type={visiblePasswords.currentPassword ? 'text' : 'password'}
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="أدخل كلمة المرور الحالية"
                  className="h-9 w-full rounded-md border px-3 pl-10 text-sm outline-none focus:ring-2 focus:ring-primary text-right"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('currentPassword')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={
                    visiblePasswords.currentPassword
                      ? 'إخفاء كلمة المرور الحالية'
                      : 'إظهار كلمة المرور الحالية'
                  }
                >
                  {visiblePasswords.currentPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {/* كلمة المرور الجديدة */}
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground">
                كلمة المرور الجديدة
              </label>
              <div className="relative">
                <input
                  type={visiblePasswords.newPassword ? 'text' : 'password'}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="أدخل كلمة المرور الجديدة"
                  className="h-9 w-full rounded-md border px-3 pl-10 text-sm outline-none focus:ring-2 focus:ring-primary text-right"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('newPassword')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={
                    visiblePasswords.newPassword
                      ? 'إخفاء كلمة المرور الجديدة'
                      : 'إظهار كلمة المرور الجديدة'
                  }
                >
                  {visiblePasswords.newPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {/* تأكيد كلمة المرور */}
            <div className="flex flex-col gap-1">
              <label className="text-muted-foreground">
                تأكيد كلمة المرور الجديدة
              </label>
              <div className="relative">
                <input
                  type={
                    visiblePasswords.confirmPassword ? 'text' : 'password'
                  }
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="تأكيد كلمة المرور الجديدة"
                  className="h-9 w-full rounded-md border px-3 pl-10 text-sm outline-none focus:ring-2 focus:ring-primary text-right"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('confirmPassword')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={
                    visiblePasswords.confirmPassword
                      ? 'إخفاء تأكيد كلمة المرور'
                      : 'إظهار تأكيد كلمة المرور'
                  }
                >
                  {visiblePasswords.confirmPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            {/* الأزرار */}
            <div className="flex justify-end gap-3 pt-2">
              <Link
                href="/profile-page"
                className="h-9 rounded-md border px-4 text-xs font-medium hover:bg-muted flex items-center justify-center"
              >
                إلغاء
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="h-9 rounded-md bg-primary px-4 text-xs font-medium text-white hover:opacity-90 flex items-center justify-center"
              >
                {isSubmitting ? 'جارٍ التحديث...' : 'حفظ التغييرات'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}