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

const SignUpPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { signUp } = useAuthentication();

  const validatePassword = (pass: string) => {
    if (pass.length < 6 || pass.length > 18) return false;
    
    const hasLetter = /[a-zA-Z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    
    return hasLetter && hasNumber && hasSpecial;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validatePassword(password)) {
      setError('비밀번호는 6~18자이며, 영문, 숫자, 특수문자를 모두 포함해야 합니다.');
      return;
    }

    if (password !== confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    setIsLoading(true);

    try {
      await signUp({ email, password, displayName });
      navigate('/');
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setError('이미 사용 중인 이메일입니다.');
      } else {
        setError('회원가입 중 오류가 발생했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper>
      <Header />
      <MainContent>
        <FormCard>
          <Title>처음 뵙겠습니다!</Title>
          <Subtitle>꽃차원의 회원이 되어 특별한 혜택을 누려보세요.</Subtitle>
          
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="displayName">이름</Label>
              <Input
                id="displayName"
                type="text"
                placeholder="실명을 입력해주세요"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email">아이디</Label>
              <Input
                id="email"
                type="email"
                placeholder="아이디로 사용할 이메일을 입력하세요"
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
                placeholder="6~18자의 영문, 숫자, 특수문자 필수 조합"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                maxLength={18}
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="confirmPassword">비밀번호 확인</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="비밀번호를 다시 입력하세요"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                maxLength={18}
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
              {isLoading ? '가입 중...' : '회원가입'}
            </Button>
          </Form>

          <LinkText>
            이미 계정이 있으신가요? <Link to="/login">로그인</Link>
          </LinkText>
        </FormCard>
      </MainContent>
    </PageWrapper>
  );
};

export default SignUpPage;
