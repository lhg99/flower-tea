"use client";

import { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { theme } from "@/src/assets/styles/GlobalStyle";
import { Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/src/store/useCartStore";
import { useToast } from "@/src/components/common/Toast";
import type { Product } from "@/src/types";

interface ProductCardProps {
  product: Product;
}

const Card = styled.article`
  position: relative;
`;

const ImageContainer = styled(Link)`
  display: block;
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: ${theme.borderRadius.lg};
  background-color: ${theme.colors.secondaryLight};
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const BadgeContainer = styled.div`
  position: absolute;
  top: ${theme.spacing.md};
  left: ${theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Badge = styled.span<{ $variant: "new" | "best" | "sale" }>`
  padding: 2px 8px;
  font-size: ${theme.fontSizes.xs};
  font-weight: 500;
  border-radius: ${theme.borderRadius.sm};
  color: white;

  ${({ $variant }) => {
    switch ($variant) {
      case "new":
        return `background-color: ${theme.colors.accent};`;
      case "best":
        return `background-color: ${theme.colors.primary};`;
      case "sale":
        return `background-color: ${theme.colors.error};`;
    }
  }}
`;

const WishlistButton = styled.button<{ $isActive: boolean }>`
  position: absolute;
  top: ${theme.spacing.md};
  right: ${theme.spacing.md};
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px);
  border-radius: ${theme.borderRadius.full};
  border: none;
  cursor: pointer;
  color: ${({ $isActive }) => ($isActive ? theme.colors.error : theme.colors.textMuted)};
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.colors.error};
  }

  svg {
    fill: ${({ $isActive }) => ($isActive ? "currentColor" : "none")};
  }
`;

const QuickActions = styled.div<{ $isVisible: boolean }>`
  position: absolute;
  bottom: ${theme.spacing.md};
  left: ${theme.spacing.md};
  right: ${theme.spacing.md};
  opacity: ${({ $isVisible }) => ($isVisible ? 1 : 0)};
  transform: translateY(${({ $isVisible }) => ($isVisible ? "0" : "8px")});
  transition: all 0.3s ease;
`;

const AddToCartButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  padding: 10px ${theme.spacing.md};
  background-color: ${theme.colors.text};
  color: ${theme.colors.background};
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  border-radius: ${theme.borderRadius.md};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.textLight};
  }
`;

const ProductInfo = styled.div`
  margin-top: ${theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

const CategoryLabel = styled.p`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const ProductName = styled(Link)`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.text};
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    text-decoration: underline;
  }
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const CurrentPrice = styled.span`
  font-size: ${theme.fontSizes.md};
  font-weight: 600;
  color: ${theme.colors.text};
`;

const OriginalPrice = styled.span`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.textMuted};
  text-decoration: line-through;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.textMuted};
`;

const StarIcon = styled.span`
  color: #f59e0b;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.xs};
`;

const Tag = styled.span`
  padding: 2px 6px;
  font-size: 10px;
  color: ${theme.colors.textMuted};
  background-color: ${theme.colors.secondaryLight};
  border-radius: ${theme.borderRadius.sm};
`;

export default function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCartStore();
  const { showToast } = useToast();

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ko-KR").format(price);
  };

  return (
    <Card
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <ImageContainer to={`/products/${product.id}`}>
        <ProductImage src={product.image} alt={product.name} loading="lazy" />

        <BadgeContainer>
          {product.isNew && <Badge $variant="new">NEW</Badge>}
          {product.isBestSeller && <Badge $variant="best">BEST</Badge>}
          {discountPercent > 0 && <Badge $variant="sale">{discountPercent}%</Badge>}
        </BadgeContainer>

        <WishlistButton
          $isActive={isLiked}
          onClick={(e) => {
            e.preventDefault();
            setIsLiked(!isLiked);
          }}
          aria-label={isLiked ? "찜하기 취소" : "찜하기"}
        >
          <Heart size={16} />
        </WishlistButton>

        <QuickActions $isVisible={isHovered}>
          <AddToCartButton
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
              showToast(`${product.name}이(가) 장바구니에 담겼습니다.`, 'success');
            }}
          >
            <ShoppingBag size={16} />
            장바구니 담기
          </AddToCartButton>
        </QuickActions>
      </ImageContainer>

      <ProductInfo>
        <CategoryLabel>{product.category}</CategoryLabel>

        <ProductName to={`/products/${product.id}`}>{product.name}</ProductName>

        <PriceContainer>
          <CurrentPrice>{formatPrice(product.price)}원</CurrentPrice>
          {product.originalPrice && (
            <OriginalPrice>{formatPrice(product.originalPrice)}원</OriginalPrice>
          )}
        </PriceContainer>

        {product.rating && (
          <RatingContainer>
            <StarIcon>★</StarIcon>
            <span>{product.rating}</span>
            {product.reviewCount && <span>({product.reviewCount})</span>}
          </RatingContainer>
        )}

        {product.tags && product.tags.length > 0 && (
          <TagsContainer>
            {product.tags.slice(0, 2).map((tag) => (
              <Tag key={tag}>#{tag}</Tag>
            ))}
          </TagsContainer>
        )}
      </ProductInfo>
    </Card>
  );
}
