import { Suspense } from 'react';
import PaymentCancelClient from './PaymentCancelClient';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentCancelClient />
    </Suspense>
  );
}