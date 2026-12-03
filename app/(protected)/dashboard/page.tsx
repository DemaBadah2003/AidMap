'use client';

import { useSettings } from '@/providers/settings-provider';
import { ScreenLoader } from '@/components/common/screen-loader';
import { Demo1LightSidebarPage } from '../components/demo1';
import { Demo3Page } from '../components/demo3';
import { Demo4Page } from '../components/demo4';
import { Demo5Page } from '../components/demo5';

export default function Page() {
  const { settings } = useSettings();

  console.log('Current layout setting:', settings);

  // ✅ أثناء تحميل الإعدادات
  if (!settings) {
    return <ScreenLoader />;
  }

  switch (settings.layout) {
    case 'demo1':
      return <Demo1LightSidebarPage />;

    case 'demo3':
      return <Demo3Page />;

    case 'demo4':
      return <Demo4Page />;

    case 'demo5':
      return <Demo5Page />;

    case 'demo6':
      return <Demo4Page />;

    case 'demo8':
      return <Demo4Page />;

    case 'demo10':
      return <Demo3Page />;

    default:
      // ✅ لو القيمة غير متوقعة
      return <Demo1LightSidebarPage />;
    // أو:
    // return (
    //   <div style={{ padding: 24 }}>
    //     Unknown layout: {settings.layout}
    //   </div>
    // );
  }
}
