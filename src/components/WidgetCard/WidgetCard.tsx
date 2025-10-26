import { FC } from "react";
import styled from "styled-components";
import { ProgressIndicator } from "../ProgressIndicator/ProgressIndicator";
import { UpgradeButton } from "../UpgradeButton/UpgradeButton";

const WidgetCardComponent = styled.div`
  background: white;
  border: 1px solid lightgray;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 320px;
`;

const Title = styled.h2`
  font-size: 1.2rem;
  margin: 0;
`;

const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 8px;
`;

const InfoItem = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px dashed lightgray;
  padding-bottom: 4px;
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
`;

export interface WidgetInfo {
  title: string;
  value: number | string;
}

interface WidgetCardProps {
  title: string;
  percent: number;
  info: WidgetInfo[];
}

export const WidgetCard: FC<WidgetCardProps> = ({ title, percent, info }) => {
  return (
    <WidgetCardComponent>
      <Title>{title}</Title>
      <InfoList>
        {info.map((x) => (
          <InfoItem data-testid={`${x.title}-info`} key={x.title}>
            <span>{x.title}</span>
            <span>{x.value}</span>
          </InfoItem>
        ))}
      </InfoList>
      <ProgressIndicator percentage={percent} />
      <Footer>
        <UpgradeButton usage={percent} />
      </Footer>
    </WidgetCardComponent>
  );
};
