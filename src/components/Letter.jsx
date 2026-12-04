import styled from "styled-components";
import bg from "../assets/06.png";

const LetterCont = styled.div`
  font-family: "Playpen Sans", cursive;
  min-height: 100vh;
  background-image: url(${bg});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  display: flex;
  align-items: center;
  justify-content: center;
  p {
    max-width: 90%;
    z-index: 2;
  }
`;

const Letter = () => {
  return (
    <LetterCont>
      <p>
        Some things are too beautiful to leave unsaid, and some people are too
        special to be celebrated only on ordinary days.
        <br />
        <br />
        So, I made this little space. Just a few pictures, a few words, and a
        whole lot of feelings that I sometimes struggle to put into words.
        <br />
        <br />
        I hope that whenever you visit this page, you remember just how special
        you are to me. You're my favourite person, my sweetest thought, and one
        of the most beautiful parts of my life.
        <br />
        <br />
        And if there's one thing I want you to take away from all of this, it's
        that I love you. More than these little words could ever explain.
      </p>
    </LetterCont>
  );
};

export default Letter;
