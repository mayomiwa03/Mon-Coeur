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
