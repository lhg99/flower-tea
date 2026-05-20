"use client";

import { useState } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { theme } from "@/src/assets/styles/GlobalStyle";
import { Search, ShoppingBag, User as UserIcon, Menu, X, LogOut } from "lucide-react";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useAuthentication } from "@/src/hooks/useAuthentication";

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(253, 252, 250, 0.95);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid ${theme.colors.border};
`;

const HeaderInner = styled.nav`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    padding: 0 ${theme.spacing.lg};
  }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
`;

const Logo = styled(Link)`
  font-family: ${theme.fonts.secondary};
  font-size: ${theme.fontSizes.xl};
  font-weight: 600;
  color: ${theme.colors.primary};
  letter-spacing: -0.02em;
  text-decoration: none;
`;

const NavDesktop = styled.div`
  display: none;
  align-items: center;
  gap: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoints.md}) {
    display: flex;
  }
`;

const NavLink = styled(Link)`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.textLight};
  transition: color 0.2s ease;
  text-decoration: none;

  &:hover {
    color: ${theme.colors.text};
  }
`;

const IconButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${theme.borderRadius.full};
  color: ${theme.colors.textLight};
  background: none;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.secondaryLight};
    color: ${theme.colors.text};
  }
`;

const LinkIconButton = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${theme.borderRadius.full};
  color: ${theme.colors.textLight};
  background: none;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;

  &:hover {
    background-color: ${theme.colors.secondaryLight};
    color: ${theme.colors.text};
  }
`;

const UserMenuContainer = styled.div`
  position: relative;
`;

const UserMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 160px;
  background-color: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  box-shadow: ${theme.shadows.lg};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
  transform: translateY(${({ $isOpen }) => ($isOpen ? "0" : "-8px")});
  transition: all 0.2s ease;
  z-index: 50;
  padding: ${theme.spacing.xs} 0;
`;

const UserMenuItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text};
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;

  &:hover {
    background-color: ${theme.colors.secondaryLight};
  }
`;

const UserInfo = styled.div`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
  margin-bottom: ${theme.spacing.xs};
`;

const UserName = styled.p`
  font-size: ${theme.fontSizes.sm};
  font-weight: 600;
  color: ${theme.colors.text};
`;

const UserEmail = styled.p`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const CartButton = styled(LinkIconButton)`
  position: relative;
`;

const CartBadge = styled.span`
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background-color: ${theme.colors.primary};
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MenuButton = styled(IconButton)`
  @media (min-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const MobileMenu = styled.div<{ $isOpen: boolean }>`
  display: ${({ $isOpen }) => ($isOpen ? "block" : "none")};
  padding-bottom: ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const MobileNavLink = styled(Link)`
  display: block;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.textLight};
  border-radius: ${theme.borderRadius.md};
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.secondaryLight};
    color: ${theme.colors.text};
  }
`;

const navigation = [
  { name: "전체 상품", href: "/" },
  { name: "베스트", href: "/best" },
  { name: "신상품", href: "/new" },
  { name: "선물세트", href: "/gift" },
];

import { useCartStore } from "@/src/store/useCartStore";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  const { user } = useAuthStore();
  const { logout } = useAuthentication();
  const { items } = useCartStore();
  const navigate = useNavigate();
  
  const cartItemCount = items.length;

  const handleLogout = async () => {
    try {
      await logout();
      setUserMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <HeaderWrapper>
      <HeaderInner>
        <TopBar>
          <Logo to="/">꽃차원</Logo>

          <NavDesktop>
            {navigation.map((item) => (
              <NavLink key={item.name} to={item.href}>
                {item.name}
              </NavLink>
            ))}
          </NavDesktop>

          <IconButtons>
            <IconButton aria-label="검색">
              <Search size={20} />
            </IconButton>
            
            {user ? (
              <UserMenuContainer>
                <IconButton 
                  onClick={() => setUserMenuOpen(!userMenuOpen)} 
                  aria-label="사용자 메뉴"
                >
                  <UserIcon size={20} />
                </IconButton>
                <UserMenu $isOpen={userMenuOpen}>
                  <UserInfo>
                    <UserName>{user.displayName}</UserName>
                    <UserEmail>{user.email}</UserEmail>
                  </UserInfo>
                  <UserMenuItem as={Link} to="/profile">
                    내 프로필
                  </UserMenuItem>
                  <UserMenuItem onClick={handleLogout}>
                    <LogOut size={16} />
                    로그아웃
                  </UserMenuItem>
                </UserMenu>
              </UserMenuContainer>
            ) : (
              <LinkIconButton to="/login" aria-label="로그인">
                <UserIcon size={20} />
              </LinkIconButton>
            )}

            <CartButton to="/cart" aria-label="장바구니">
              <ShoppingBag size={20} />
              {cartItemCount > 0 && <CartBadge>{cartItemCount}</CartBadge>}
            </CartButton>
            <MenuButton
              aria-label="메뉴"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </MenuButton>
          </IconButtons>
        </TopBar>

        <MobileMenu $isOpen={mobileMenuOpen}>
          {navigation.map((item) => (
            <MobileNavLink
              key={item.name}
              to={item.href}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </MobileNavLink>
          ))}
          {user && (
            <MobileNavLink to="/" onClick={handleLogout}>
              로그아웃
            </MobileNavLink>
          )}
        </MobileMenu>
      </HeaderInner>
    </HeaderWrapper>
  );
}
