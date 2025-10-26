import { render, screen, fireEvent } from "@testing-library/react";
import { WidgetCard, WidgetInfo } from "./WidgetCard";
import { useSelector } from "react-redux";

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

describe("WidgetCard", () => {
  const mockUseSelector = useSelector as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const sampleInfo: WidgetInfo[] = [
    { title: "Limit", value: 100 },
    { title: "Remaining", value: 50 },
  ];

  it("renders title and info items", () => {
    render(<WidgetCard title="My Widget" percent={50} info={sampleInfo} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "My Widget"
    );

    sampleInfo.forEach((item) => {
      const infoItem = screen.getByTestId(`${item.title}-info`);
      expect(infoItem).toHaveTextContent(item.title);
      expect(infoItem).toHaveTextContent(item.value.toString());
    });
  });

  it("renders ProgressIndicator with correct percentage", () => {
    render(<WidgetCard title="Test" percent={65} info={[]} />);

    const progressText = screen.getByTestId("progress-text");
    expect(progressText).toHaveTextContent("65%");

    const progressFill = screen.getByTestId("progress-fill");
    expect(progressFill).toHaveStyle("width: 65%");
    expect(progressFill).toHaveStyle("background: green");
  });

  it("does not render UpgradeButton if usage < 80", () => {
    render(<WidgetCard title="Test" percent={50} info={[]} />);

    expect(screen.queryByText(/Upgrade Plan/i)).toBeNull();
  });

  it("renders UpgradeButton and triggers alert if usage >= 80 and nextTier exists", () => {
    mockUseSelector.mockReturnValue({ nextTier: { name: "Professional" } });
    window.alert = jest.fn();

    render(<WidgetCard title="Test" percent={85} info={[]} />);
    const button = screen.getByText(/Upgrade Plan/i);
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(window.alert).toHaveBeenCalledWith(
      "Upgrade to the Professional plan!"
    );
  });

  it("does not render UpgradeButton if nextTier is null", () => {
    mockUseSelector.mockReturnValue({ nextTier: null });

    render(<WidgetCard title="Test" percent={90} info={[]} />);
    expect(screen.queryByText(/Upgrade Plan/i)).toBeNull();
  });
});
