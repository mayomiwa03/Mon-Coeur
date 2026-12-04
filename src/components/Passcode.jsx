import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Heading,
  Description,
  InputContainer,
  PasscodeInput,
  ErrorMessage,
} from "../components/style";

const Passcode = () => {
  const [passcode, setPasscode] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);

  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const correctPasscode = "2909";

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updatedPasscode = [...passcode];
    updatedPasscode[index] = value;

    setPasscode(updatedPasscode);
    setError(false);

    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }

    if (updatedPasscode.every((digit) => digit !== "")) {
      const enteredCode = updatedPasscode.join("");

      if (enteredCode === correctPasscode) {
        navigate("/orbitPage");
      } else {
        setError(true);
        setPasscode(["", "", "", ""]);
        inputRefs.current[0].focus();
      }
    }
  };

  return (
    <Container>
      <Heading>Hey, Beautiful ❤️</Heading>

      <Description>
        There's something special waiting for you.
        <br />
        But first, enter our secret code.
        <br />
        Hint: the day we first met 👀
      </Description>

      <InputContainer>
        {passcode.map((digit, index) => (
          <PasscodeInput
            key={index}
            type="password"
            inputMode="numeric"
            maxLength="1"
            value={digit}
            ref={(el) => (inputRefs.current[index] = el)}
            onChange={(e) => handleChange(e.target.value, index)}
          />
        ))}
      </InputContainer>

      {error && (
        <ErrorMessage>
          Oops! That's not the right code. Try again ❤️
        </ErrorMessage>
      )}
    </Container>
  );
};

export default Passcode;
