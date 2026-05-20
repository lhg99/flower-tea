import React, { useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { theme } from '@/src/assets/styles/GlobalStyle';
import { CheckCircle, XCircle, Home, ShoppingBag } from 'lucide-react';
import Button from '@/src/components/common/Button';
import Header from '@/src/components/common/Header';
import { useCartStore } from '@/src/store/useCartStore';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const MainContent = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing['3xl']} ${theme.spacing.md};
`;

const ResultCard = styled.div`
  width: 100%;
  max-width: 500px;
  padding: ${theme.spacing['2xl']};
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.lg};
  text-align: center;
`;

const IconWrapper = styled.div<{ $success: boolean }>`
  color: ${({ $success }) => ($success ? '#22c55e' : theme.colors.error)};
  margin-bottom: ${theme.spacing.xl};
`;

const Title = styled.h1`
  font-family: ${theme.fonts.secondary};
  font-size: ${theme.fontSizes['2xl']};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

const Description = styled.p`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.textLight};
  line-height: 1.6;
  margin-bottom: ${theme.spacing['2xl']};
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    flex-direction: row;
    justify-content: center;
  }
`;

interface PaymentResultPageProps {
  status: 'success' | 'fail' | 'cancel';
}

const PaymentResultPage: React.FC<PaymentResultPageProps> = ({ status }) => {
  const { clearCart } = useCartStore();

  useEffect(() => {
    if (status === 'success') {
      clearCart();
    }
  }, [status, clearCart]);

  const content = {
    success: {
      icon: <CheckCircle size={64} strokeWidth={1.5} />,
      title: '결제가 완료되었습니다!',
      description: '주문하신 꽃차가 곧 배송될 예정입니다.\n향긋한 차와 함께 따뜻한 시간 보내시길 바랍니다.',
      buttonText: '주문 내역 보기',
      buttonLink: '/profile',
    },
    fail: {
      icon: <XCircle size={64} strokeWidth={1.5} />,
      title: '결제에 실패했습니다.',
      description: '결제 과정 중 오류가 발생했습니다.\n잠시 후 다시 시도해 주세요.',
      buttonText: '장바구니로 돌아가기',
      buttonLink: '/cart',
    },
    cancel: {
      icon: <XCircle size={64} strokeWidth={1.5} />,
      title: '결제가 취소되었습니다.',
      description: '결제를 취소하셨습니다.\n필요하신 상품이 있다면 언제든 다시 찾아주세요.',
      buttonText: '쇼핑 계속하기',
      buttonLink: '/',
    },
  }[status];

  return (
    <PageWrapper>
      <Header />
      <MainContent>
        <ResultCard>
          <IconWrapper $success={status === 'success'}>{content.icon}</IconWrapper>
          <Title>{content.title}</Title>
          <Description>{content.description}</Description>
          <ButtonGroup>
            <Button as={Link} to={content.buttonLink} variant="primary">
              {content.buttonText}
            </Button>
            <Button as={Link} to="/" variant="outline">
              홈으로 이동
            </Button>
          </ButtonGroup>
        </ResultCard>
      </MainContent>
    </PageWrapper>
  );
};

export default PaymentResultPage;
