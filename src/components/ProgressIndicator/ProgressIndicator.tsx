import { FC } from "react";
import styled from "styled-components";

interface ProgressIndicatorProps {
  percentage: number;
}

const ProgressContainer = styled.div`
  width: 100%;
  height: 24px;
  background-color: lightgray;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled.div<{ percentage: number }>`
  height: 100%;
  width: ${({ percentage }) => percentage}%;
  background: ${({ percentage }) => {
    if (percentage < 70) {
      return "green";
    } else if (percentage < 90) {
      return "orange";
    } else {
      return "red";
    }
  }};
  border-radius: 12px 0 0 12px;
  position: absolute;
`;

const ProgressText = styled.span`
  position: absolute;
  width: 100%;
  height: 22px;
  text-align: center;
  color: white;
  padding-top: 2px;
`;

export const ProgressIndicator: FC<ProgressIndicatorProps> = ({
  percentage,
}) => {
  return (
    <ProgressContainer>
      <ProgressFill data-testid="progress-fill" percentage={percentage} />
      <ProgressText data-testid="progress-text">{percentage}%</ProgressText>
    </ProgressContainer>
  );
};
