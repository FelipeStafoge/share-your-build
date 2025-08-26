import styled from "styled-components";
import { FlexRow } from "../../utils/utils";

export const Header = () => {
  return (
    <Container>
      <ActionsDiv>
        <FlexRow $width="100%" $justifyContent="space-between">
          <input />
          <Text>PERFIL</Text>
        </FlexRow>
      </ActionsDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: auto;
  background-color: green;
`;

const Text = styled.p`
  font-size: 15px;
`;

const ActionsDiv = styled.div`
  width: 55%;
  margin-left: auto;
  padding-bottom: 10px;
  padding-top: 10px;
`;
