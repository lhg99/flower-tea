import React from 'react';
import styled from 'styled-components';
import { theme } from '@/src/assets/styles/GlobalStyle';
import { useAuthStore } from '@/src/store/useAuthStore';
import { User, Package, Settings, LogOut, ChevronRight } from 'lucide-react';
import { useAuthentication } from '@/src/hooks/useAuthentication';
import { useNavigate, Link } from 'react-router-dom';
import Button from '@/src/components/common/Button';
import Header from '@/src/components/common/Header';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const MainContent = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing['2xl']};
  padding: ${theme.spacing.xl};
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.sm};
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: ${theme.borderRadius.full};
  background-color: ${theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.primary};
`;

const UserInfo = styled.div`
  flex: 1;
`;

const UserName = styled.h1`
  font-size: ${theme.fontSizes.xl};
  font-weight: 600;
  color: ${theme.colors.text};
`;

const UserEmail = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textMuted};
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const MenuItem = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.lg};
  background-color: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;

  &:hover {
    border-color: ${theme.colors.primary};
    box-shadow: ${theme.shadows.md};
  }
`;

const MenuIcon = styled.div`
  color: ${theme.colors.textLight};
`;

const MenuText = styled.div`
  flex: 1;
`;

const MenuTitle = styled.p`
  font-size: ${theme.fontSizes.md};
  font-weight: 500;
  color: ${theme.colors.text};
`;

const MenuDesc = styled.p`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const { logout } = useAuthentication();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const menuItems = [
    { title: '주문 내역', desc: '주문하신 상품의 배송 상태를 확인하세요', icon: <Package size={24} /> },
    { title: '내 정보 수정', desc: '비밀번호 및 회원 정보를 변경합니다', icon: <Settings size={24} /> },
    { title: '찜한 상품', desc: '관심 상품 목록을 확인하세요', icon: <User size={24} /> },
  ];

  return (
    <PageWrapper>
      <Header />
      <MainContent>
        <ProfileHeader>
          <Avatar>
            <User size={40} />
          </Avatar>
          <UserInfo>
            <UserName>{user.displayName || '회원님'}</UserName>
            <UserEmail>{user.email}</UserEmail>
          </UserInfo>
          <Button variant="outline" size="sm" onClick={handleLogout}>로그아웃</Button>
        </ProfileHeader>

        <h2 style={{ marginBottom: theme.spacing.lg, fontSize: theme.fontSizes.lg }}>계정 관리</h2>
        <MenuGrid>
          {menuItems.map((item, idx) => (
            <MenuItem key={idx}>
              <MenuIcon>{item.icon}</MenuIcon>
              <MenuText>
                <MenuTitle>{item.title}</MenuTitle>
                <MenuDesc>{item.desc}</MenuDesc>
              </MenuText>
              <ChevronRight size={18} color={theme.colors.textMuted} />
            </MenuItem>
          ))}
          <MenuItem onClick={handleLogout}>
            <MenuIcon><LogOut size={24} /></MenuIcon>
            <MenuText>
              <MenuTitle>로그아웃</MenuTitle>
              <MenuDesc>현재 기기에서 로그아웃합니다</MenuDesc>
            </MenuText>
            <ChevronRight size={18} color={theme.colors.textMuted} />
          </MenuItem>
        </MenuGrid>
      </MainContent>
    </PageWrapper>
  );
};

export default ProfilePage;
