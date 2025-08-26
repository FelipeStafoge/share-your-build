import { styled } from "styled-components";

export const FlexRow = styled.div<{ $width?: string; $height?: string, $gap?: number; $display?: string; $justifyContent?: string }>`
  display: flex;
  flex-direction: row;
  display: ${({ $display }) => $display};
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};
  gap: ${({ $gap }) => $gap}px;
  justify-content: ${({ $justifyContent }) => $justifyContent};
`;