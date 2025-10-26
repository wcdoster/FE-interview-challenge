import { FC } from "react";
import { useSelector } from "react-redux";
import { StoreState } from "../../types/state";
import styled from "styled-components";

interface UpgradeButtonProps {
  usage: number;
}

const Button = styled.button`
  background-color: white;
  color: blue;
  border: 1px solid blue;
  border-radius: 6px;
  cursor: pointer;
  height: 32px;
`;

export const UpgradeButton: FC<UpgradeButtonProps> = ({ usage }) => {
  const account = useSelector((state: StoreState) => state.account);
  if (usage < 80 || !account?.nextTier) {
    return null;
  }

  const handleButtonClick = () => {
    alert(`Upgrade to the ${account?.nextTier.name} plan!`);
  };

  return (
    <>
      <Button onClick={handleButtonClick}>Upgrade Plan</Button>
    </>
  );
};
