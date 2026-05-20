import { useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuthStore();
  const { items, getTotalPrice } = useCartStore();

  const initiatePayment = async () => {
    if (!user) {
      setError('로그인이 필요합니다.');
      return;
    }

    if (items.length === 0) {
      setError('장바구니가 비어 있습니다.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post('/payment/ready', {});

      // Backend returns PaymentReadyResponse with nextRedirectPcUrl
      const { nextRedirectPcUrl } = response.data;
      
      if (nextRedirectPcUrl) {
        window.location.href = nextRedirectPcUrl;
      } else {
        throw new Error('Payment URL not found');
      }
    } catch (err: any) {
      console.error('Payment error:', err);
      setError('결제 준비 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return { initiatePayment, loading, error };
};
