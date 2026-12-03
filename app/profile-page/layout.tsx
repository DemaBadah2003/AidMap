import type { ReactNode } from 'react';
import { Demo1Layout } from '@/app/components/layouts/demo1/layout';

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return <Demo1Layout showHeaderBrand>{children}</Demo1Layout>;
}
