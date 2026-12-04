import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import OrbitImages from "./OrbitImages";

import photo1 from "../assets/01.jpg";
import photo2 from "../assets/02.jpg";
import photo3 from "../assets/03.jpg";
import photo4 from "../assets/04.jpg";
import photo5 from "../assets/05.jpg";

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(#e63946, #e75480);
  h3 {
    font-family: "Playpen Sans", cursive;
    text-align: center;
    font-size: 14px;
    margin-bottom: 3rem;
  }
  button {
    position: relative;
    font-size: 14px;
    font-weight: 500;
    padding: 15px 70px;
    background-color: transparent;
    color: #000;
    border: 1px solid #000;
    border-radius: 10px;
    cursor: pointer;
    overflow: hidden;
    isolation: isolate;
    transition: color 0.4s ease-in-out;
  }
  button span {
    position: relative;
    z-index: 1;
  }
  button::before {
    content: "";
    position: absolute;
    inset: -1px;
    background-color: #000;
    transform: skewX(-20deg) translateX(-120%);
    z-index: -1;
    transition: transform 0.5s cubic-bezier(0.7, 0, 0.3, 1);
  }
  button:hover::before {
    transform: skewX(-20deg) translateX(0) scale(1.2);
  }
  button:hover {
    color: #e75480;
  }
`;

const Stage = styled.div`
  width: 100%;
  max-width: 1000px;
`;

export default function OrbitPage() {
  const navigate = useNavigate();

  return (
    <Page>
      <h3>A little corner of the internet, just for you 💜</h3>
      <Stage>
        <OrbitImages
          images={[photo1, photo2, photo3, photo4, photo5]}
          shape="ellipse"
          itemSize={300}
          duration={40}
        />
      </Stage>
      <button onClick={() => navigate("/Letter")}>Click Me</button>
    </Page>
  );
}
