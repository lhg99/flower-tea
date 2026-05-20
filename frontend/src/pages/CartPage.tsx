import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { theme } from '@/src/assets/styles/GlobalStyle';
import { useCartStore } from '@/src/store/useCartStore';
import { usePayment } from '@/src/hooks/usePayment';
import { Trash2, Plus, Minus, ShoppingBag, AlertCircle } from 'lucide-react';
import Button from '@/src/components/common/Button';
import Header from '@/src/components/common/Header';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const MainContent = styled.main`
  max-width: 1000px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const Title = styled.h1`
  font-family: ${theme.fonts.secondary};
  font-size: ${theme.fontSizes['2xl']};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xl};
`;

const CartLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 2fr 1fr;
  }
`;

const CartItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const CartItemRow = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
  align-items: center;

  @media (min-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 100px 1fr auto auto;
    gap: ${theme.spacing.lg};
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    width: 100px;
    height: 100px;
  }
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ItemName = styled(Link)`
  font-size: ${theme.fontSizes.md};
  font-weight: 600;
  color: ${theme.colors.text};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const ItemCategory = styled.span`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const ItemPrice = styled.span`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.text};
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  padding: 4px;
`;

const QtyButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${theme.colors.textLight};

  &:hover {
    color: ${theme.colors.primary};
  }
`;

const QtyValue = styled.span`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  min-width: 20px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${theme.colors.textMuted};
  padding: 8px;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.error};
  }
`;

const SummaryCard = styled.div`
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.md};
  height: fit-content;
  position: sticky;
  top: 80px;
`;

const SummaryTitle = styled.h2`
  font-size: ${theme.fontSizes.lg};
  font-weight: 600;
  margin-bottom: ${theme.spacing.lg};
  color: ${theme.colors.text};
`;

const SummaryRow = styled.div<{ $bold?: boolean }>`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
  font-size: ${({ $bold }) => ($bold ? theme.fontSizes.md : theme.fontSizes.sm)};
  font-weight: ${({ $bold }) => ($bold ? '600' : '400')};
  color: ${({ $bold }) => ($bold ? theme.colors.text : theme.colors.textLight)};
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${theme.colors.border};
  margin: ${theme.spacing.lg} 0;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: ${theme.spacing['3xl']} 0;
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
`;

const EmptyIcon = styled.div`
  color: ${theme.colors.textMuted};
  margin-bottom: ${theme.spacing.lg};
`;

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ko-KR').format(price);
};

const CartPage: React.FC = () => {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore();
  const { initiatePayment, loading: isPaymentLoading, error: paymentError } = usePayment();
  
  const subtotal = getTotalPrice();
  const shipping = subtotal > 50000 ? 0 : subtotal === 0 ? 0 : 3000;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <PageWrapper>
        <Header />
        <MainContent>
          <Title>장바구니</Title>
          <EmptyCart>
            <EmptyIcon>
              <ShoppingBag size={64} strokeWidth={1} />
            </EmptyIcon>
            <h2 style={{ marginBottom: theme.spacing.md }}>장바구니가 비어 있습니다.</h2>
            <p style={{ color: theme.colors.textMuted, marginBottom: theme.spacing.xl }}>
              향긋한 꽃차를 장바구니에 담아보세요!
            </p>
            <Button as={Link} to="/" variant="primary">
              상품 보러 가기
            </Button>
          </EmptyCart>
        </MainContent>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Header />
      <MainContent>
        <Title>장바구니 ({items.length})</Title>
        <CartLayout>
          <CartItemsContainer>
            {items.map((item) => (
              <CartItemRow key={item.product.id}>
                <ItemImage src={item.product.image} alt={item.product.name} />
                <ItemInfo>
                  <ItemCategory>{item.product.category}</ItemCategory>
                  <ItemName to={`/products/${item.product.id}`}>{item.product.name}</ItemName>
                  <ItemPrice>{formatPrice(item.product.price)}원</ItemPrice>
                </ItemInfo>
                <QuantityControl>
                  <QtyButton onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                    <Minus size={14} />
                  </QtyButton>
                  <QtyValue>{item.quantity}</QtyValue>
                  <QtyButton onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                    <Plus size={14} />
                  </QtyButton>
                </QuantityControl>
                <RemoveButton onClick={() => removeItem(item.product.id)}>
                  <Trash2 size={20} />
                </RemoveButton>
              </CartItemRow>
            ))}
          </CartItemsContainer>

          <SummaryCard>
            <SummaryTitle>주문 요약</SummaryTitle>
            <SummaryRow>
              <span>상품 금액</span>
              <span>{formatPrice(subtotal)}원</span>
            </SummaryRow>
            <SummaryRow>
              <span>배송비</span>
              <span>{shipping === 0 ? '무료' : `${formatPrice(shipping)}원`}</span>
            </SummaryRow>
            <p style={{ fontSize: '11px', color: theme.colors.textMuted, marginTop: '-12px' }}>
              50,000원 이상 구매 시 무료 배송
            </p>
            <Divider />
            <SummaryRow $bold>
              <span>총 결제 금액</span>
              <span style={{ color: theme.colors.primary, fontSize: theme.fontSizes.lg }}>
                {formatPrice(total)}원
              </span>
            </SummaryRow>

            {paymentError && (
              <p style={{ color: theme.colors.error, fontSize: '12px', marginTop: theme.spacing.md, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={14} />
                {paymentError}
              </p>
            )}

            <Button 
              variant="primary" 
              size="lg" 
              fullWidth 
              style={{ marginTop: theme.spacing.xl }}
              onClick={initiatePayment}
              disabled={isPaymentLoading}
            >
              {isPaymentLoading ? '결제 준비 중...' : '결제하기'}
            </Button>
            <Button 
              as={Link} 
              to="/" 
              variant="outline" 
              fullWidth 
              style={{ marginTop: theme.spacing.sm }}
            >
              쇼핑 계속하기
            </Button>
          </SummaryCard>
        </CartLayout>
      </MainContent>
    </PageWrapper>
  );
};

export default CartPage;
