import styled from "styled-components";
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    min-height: 100%;
  }
`;
export default GlobalStyle;

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #fff0f3;
  padding: 24px;
  text-align: center;
`;

export const Heading = styled.h1`
  color: #e75480;
  font-size: 2rem;
  margin-bottom: 15px;
`;

export const Description = styled.p`
  color: #777;
  line-height: 1.7;
  margin-bottom: 25px;
`;

export const InputContainer = styled.div`
  display: flex;
  gap: 15px;
`;
export const PasscodeInput = styled.input`
  width: 45px;
  height: 50px;
  border: 2px solid #f3a6bb;
  border-radius: 12px;
  background: white;
  text-align: center;
  font-size: 24px;
  outline: none;
  transition: 0.2s ease;

  &:focus {
    border-color: #e75480;
    box-shadow: 0 0 0 3px rgba(231, 84, 128, 0.15);
  }
`;

export const ErrorMessage = styled.p`
  color: #e63946;
  margin-top: 20px;
  font-size: 14px;
`;
