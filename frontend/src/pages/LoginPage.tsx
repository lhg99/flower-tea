import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import { theme } from '@/src/assets/styles/GlobalStyle';
import { useAuthentication } from '@/src/hooks/useAuthentication';
import Button from '@/src/components/common/Button';
import Header from '@/src/components/common/Header';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const MainContent = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing['2xl']} ${theme.spacing.md};
`;

const FormCard = styled.div`
  width: 100%;
  max-width: 400px;
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.lg};
`;

const Title = styled.h1`
  font-family: ${theme.fonts.secondary};
  font-size: ${theme.fontSizes['2xl']};
  color: ${theme.colors.text};
  text-align: center;
  margin-bottom: ${theme.spacing.sm};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

const Label = styled.label`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.text};
`;

const Input = styled.input`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.fontSizes.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: ${theme.colors.primary};
  }
`;

const ErrorMessage = styled.p`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.error};
  margin-top: ${theme.spacing.xs};
`;

const LinkText = styled.p`
  margin-top: ${theme.spacing.xl};
  font-size: ${theme.fontSizes.sm};
  text-align: center;
  color: ${theme.colors.textLight};

  a {
    color: ${theme.colors.primary};
    font-weight: 500;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuthentication();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login({ email, password });
      navigate('/');
    } catch (err: any) {
      setError('이메일 또는 비밀번호를 확인해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper>
      <Header />
      <MainContent>
        <FormCard>
          <Title>반가워요!</Title>
          <Subtitle>꽃차원에 로그인하고 향긋한 차를 만나보세요.</Subtitle>
          
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="email">아이디</Label>
              <Input
                id="email"
                type="email"
                placeholder="아이디(이메일)를 입력하세요"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormGroup>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <Button 
              type="submit" 
              variant="primary" 
              size="lg" 
              style={{ marginTop: theme.spacing.md }}
              disabled={isLoading}
            >
              {isLoading ? '로그인 중...' : '로그인'}
            </Button>
          </Form>

          <LinkText>
            계정이 없으신가요? <Link to="/signup">회원가입</Link>
          </LinkText>
        </FormCard>
      </MainContent>
    </PageWrapper>
  );
};

export default LoginPage;
