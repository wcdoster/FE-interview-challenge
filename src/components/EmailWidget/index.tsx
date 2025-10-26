import { FC, useMemo } from "react";
import { useSelector } from "react-redux";
import { StoreState } from "../../types/state";
import { WidgetCard, WidgetInfo } from "../WidgetCard/WidgetCard";
import { formatDate } from "../../utils/dateUtil";

export const EmailWidget: FC = () => {
  const { usage } = useSelector((state: StoreState) => state);

  const info: WidgetInfo[] = useMemo(() => {
    return [
      {
        title: "Limit",
        value: usage?.emailSends?.limit.toLocaleString() ?? "",
      },
      {
        title: "Remaining",
        value: usage?.emailSends?.remaining.toLocaleString() ?? "",
      },
      {
        title: "Resets on",
        value: formatDate(usage?.emailSends?.resetDate ?? ""),
      },
    ];
  }, [usage]);

  return (
    <WidgetCard
      title="Email Sends"
      percent={usage?.emailSends?.percentUsed ?? 0}
      info={info}
    />
  );
};
