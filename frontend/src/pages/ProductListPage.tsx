"use client";

import { useState, useMemo } from "react";
import styled from "styled-components";
import { theme } from "@/src/assets/styles/GlobalStyle";
import Header from "@/src/components/common/Header";
import ProductCard from "@/src/components/product/ProductCard";
import Button from "@/src/components/common/Button";
import { useProduct } from "@/src/hooks/useProduct";
import { SlidersHorizontal, Grid3X3, LayoutGrid, ChevronDown, Loader2 } from "lucide-react";
import type { Product, Category } from "@/src/types";

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const MainContent = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xl} ${theme.spacing.lg};
  }
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing["2xl"]};
`;

const PageTitle = styled.h1`
  font-family: ${theme.fonts.secondary};
  font-size: ${theme.fontSizes["2xl"]};
  font-weight: 600;
  color: ${theme.colors.text};
  letter-spacing: -0.02em;

  @media (min-width: ${theme.breakpoints.md}) {
    font-size: ${theme.fontSizes["3xl"]};
  }
`;

const PageDescription = styled.p`
  margin-top: ${theme.spacing.sm};
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.textLight};
`;

const CategoryTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.xl};
`;

const CategoryTab = styled.button<{ $active: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  border-radius: ${theme.borderRadius.full};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  ${({ $active }) =>
    $active
      ? `
    background-color: ${theme.colors.primary};
    color: white;
  `
      : `
    background-color: ${theme.colors.secondary};
    color: ${theme.colors.textLight};
    
    &:hover {
      background-color: ${theme.colors.secondaryLight};
      color: ${theme.colors.text};
    }
  `}
`;

const CategoryCount = styled.span`
  margin-left: 4px;
  font-size: ${theme.fontSizes.xs};
  opacity: 0.7;
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
`;

const ResultCount = styled.span`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textMuted};

  strong {
    color: ${theme.colors.text};
  }
`;

const LoadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing["3xl"]} 0;
  gap: ${theme.spacing.md};
  color: ${theme.colors.textLight};
`;

const SpinningLoader = styled(Loader2)`
  animation: spin 1s linear infinite;
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const ToolbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

const SortDropdown = styled.div`
  position: relative;
`;

const SortButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  background-color: transparent;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.colors.text};
    border-color: ${theme.colors.textMuted};
  }
`;

const SortMenu = styled.ul<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 140px;
  background-color: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  box-shadow: ${theme.shadows.lg};
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
  transform: translateY(${({ $isOpen }) => ($isOpen ? "0" : "-8px")});
  transition: all 0.2s ease;
  z-index: 50;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SortMenuItem = styled.li<{ $active: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  font-size: ${theme.fontSizes.sm};
  color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.text)};
  font-weight: ${({ $active }) => ($active ? "500" : "400")};
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${theme.colors.secondaryLight};
  }
`;

const GridToggle = styled.div`
  display: none;
  align-items: center;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  padding: 2px;

  @media (min-width: ${theme.breakpoints.md}) {
    display: flex;
  }
`;

const GridButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: ${theme.borderRadius.sm};
  border: none;
  cursor: pointer;
  color: ${({ $active }) => ($active ? theme.colors.text : theme.colors.textMuted)};
  background-color: ${({ $active }) => ($active ? theme.colors.secondary : "transparent")};
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.colors.text};
  }
`;

const ProductGrid = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${theme.spacing.md} ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.xl} ${theme.spacing.md};
  }

  @media (min-width: ${theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(${({ $columns }) => $columns}, 1fr);
  }
`;

const LoadMoreContainer = styled.div`
  margin-top: ${theme.spacing["3xl"]};
  text-align: center;
`;

const Footer = styled.footer`
  margin-top: 80px;
  border-top: 1px solid ${theme.colors.border};
  background-color: ${theme.colors.secondaryLight};
`;

const FooterInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${theme.spacing["3xl"]} ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing["3xl"]} ${theme.spacing.lg};
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoints.md}) {
    grid-template-columns: 2fr 1fr 1fr;
  }
`;

const FooterSection = styled.div``;

const FooterTitle = styled.h3`
  font-size: ${theme.fontSizes.lg};
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

const FooterSubtitle = styled.h4`
  font-size: ${theme.fontSizes.sm};
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

const FooterText = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  line-height: 1.6;
`;

const FooterList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const FooterListItem = styled.li`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
`;

const FooterLink = styled.a`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textLight};
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: ${theme.colors.text};
  }
`;

const FooterBottom = styled.div`
  margin-top: ${theme.spacing.xl};
  padding-top: ${theme.spacing.xl};
  border-top: 1px solid ${theme.colors.border};
  text-align: center;
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const categories: Category[] = [
  { id: "all", name: "전체", slug: "all", productCount: 0 },
  { id: "chrysanthemum", name: "국화차", slug: "chrysanthemum", productCount: 0 },
  { id: "rose", name: "장미꽃차", slug: "rose", productCount: 0 },
  { id: "magnolia", name: "목련꽃차", slug: "magnolia", productCount: 0 },
  { id: "marigold", name: "메리골드차", slug: "marigold", productCount: 0 },
  { id: "bellflower", name: "도라지꽃차", slug: "bellflower", productCount: 0 },
];

const sortOptions = [
  { value: "popular", label: "인기순" },
  { value: "newest", label: "최신순" },
  { value: "price-low", label: "낮은 가격순" },
  { value: "price-high", label: "높은 가격순" },
  { value: "rating", label: "평점순" },
];

export default function ProductListPage() {
  const { products, loading, error } = useProduct();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const dynamicCategories = useMemo(() => {
    return categories.map(cat => ({
      ...cat,
      productCount: cat.id === "all"
        ? products.length
        : products.filter(p => p.name.includes(cat.name) || p.description.includes(cat.name)).length
    }));
  }, [products]);
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return [...products];

    const targetCategory = categories.find((c) => c.id === selectedCategory);
    let result = products.filter(
      (p) => p.name.includes(targetCategory?.name || "") || p.description.includes(targetCategory?.name || "")
    );

    // Simple sort logic
    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return result;
  }, [products, selectedCategory, sortBy]);
  return (
    <PageWrapper>
      <Header />

      <MainContent>
        <PageHeader>
          <PageTitle>꽃차 컬렉션</PageTitle>
          <PageDescription>자연의 향기를 담은 프리미엄 꽃차를 만나보세요</PageDescription>
        </PageHeader>

        <CategoryTabs>
          {dynamicCategories.map((category) => (
            <CategoryTab
              key={category.id}
              $active={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
              <CategoryCount>({category.productCount})</CategoryCount>
            </CategoryTab>
          ))}
        </CategoryTabs>

        <Toolbar>
          <ResultCount>
            총 <strong>{filteredProducts.length}</strong>개 상품
          </ResultCount>

          <ToolbarActions>
            <SortDropdown>
              <SortButton onClick={() => setShowSortDropdown(!showSortDropdown)}>
                <SlidersHorizontal size={16} />
                <span>{sortOptions.find((o) => o.value === sortBy)?.label}</span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: showSortDropdown ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </SortButton>
              <SortMenu $isOpen={showSortDropdown}>
                {sortOptions.map((option) => (
                  <SortMenuItem
                    key={option.value}
                    $active={sortBy === option.value}
                    onClick={() => {
                      setSortBy(option.value);
                      setShowSortDropdown(false);
                    }}
                  >
                    {option.label}
                  </SortMenuItem>
                ))}
              </SortMenu>
            </SortDropdown>

            <GridToggle>
              <GridButton $active={gridCols === 3} onClick={() => setGridCols(3)}>
                <Grid3X3 size={16} />
              </GridButton>
              <GridButton $active={gridCols === 4} onClick={() => setGridCols(4)}>
                <LayoutGrid size={16} />
              </GridButton>
            </GridToggle>
          </ToolbarActions>
        </Toolbar>

        {loading ? (
          <LoadingWrapper>
            <SpinningLoader size={40} />
            <p>상품 정보를 불러오는 중입니다...</p>
          </LoadingWrapper>
        ) : error ? (
          <LoadingWrapper>
            <p style={{ color: theme.colors.error }}>{error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>다시 시도</Button>
          </LoadingWrapper>
        ) : (
          <ProductGrid $columns={gridCols}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>
        )}

        <LoadMoreContainer>
          <Button variant="outline" size="lg">
            더 많은 상품 보기
          </Button>
        </LoadMoreContainer>
      </MainContent>

      <Footer>
        <FooterInner>
          <FooterGrid>
            <FooterSection>
              <FooterTitle>꽃차원</FooterTitle>
              <FooterText>
                자연의 아름다움을 담은 프리미엄 꽃차 전문점입니다.
                <br />
                엄선된 재료로 만든 건강한 차 한 잔의 여유를 선물합니다.
              </FooterText>
            </FooterSection>
            <FooterSection>
              <FooterSubtitle>고객센터</FooterSubtitle>
              <FooterList>
                <FooterListItem>평일 10:00 - 18:00</FooterListItem>
                <FooterListItem>점심 12:00 - 13:00</FooterListItem>
                <FooterListItem>주말/공휴일 휴무</FooterListItem>
              </FooterList>
            </FooterSection>
            <FooterSection>
              <FooterSubtitle>안내</FooterSubtitle>
              <FooterList>
                <li>
                  <FooterLink href="#">이용약관</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">개인정보처리방침</FooterLink>
                </li>
                <li>
                  <FooterLink href="#">배송안내</FooterLink>
                </li>
              </FooterList>
            </FooterSection>
          </FooterGrid>
          <FooterBottom>© 2026 꽃차원. All rights reserved.</FooterBottom>
        </FooterInner>
      </Footer>
    </PageWrapper>
  );
}
