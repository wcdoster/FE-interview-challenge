import { FC, useMemo } from "react";
import { WidgetCard, WidgetInfo } from "../WidgetCard/WidgetCard";
import { useSelector } from "react-redux";
import { StoreState } from "../../types/state";

export const ContactWidget: FC = () => {
  const { usage } = useSelector((state: StoreState) => state);

  const info: WidgetInfo[] = useMemo(() => {
    return [
      {
        title: "Current Contacts",
        value: usage?.contacts?.current.toLocaleString() ?? "",
      },
      { title: "Limit", value: usage?.contacts?.limit.toLocaleString() ?? "" },
    ];
  }, [usage]);

  return (
    <WidgetCard
      title="Contacts"
      percent={usage?.contacts?.percentUsed ?? 0}
      info={info}
    />
  );
};
