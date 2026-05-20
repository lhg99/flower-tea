import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Product } from '../types';

export const useProduct = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get<Product[]>('/products');
      setProducts(response.data);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching products:', err);
      setError('상품 정보를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, error, refetch: fetchProducts };
};
