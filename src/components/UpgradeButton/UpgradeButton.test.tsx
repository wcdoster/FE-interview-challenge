import { render, screen, fireEvent } from "@testing-library/react";
import { useSelector } from "react-redux";
import { UpgradeButton } from "./UpgradeButton";

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

describe("UpgradeButton", () => {
  const mockUseSelector = useSelector as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("does not render if usage is below 80", () => {
    render(<UpgradeButton usage={50} />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("does not render if nextTier is missing", () => {
    mockUseSelector.mockReturnValue({ nextTier: null });

    render(<UpgradeButton usage={90} />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("renders button when usage >= 80 and nextTier exists", () => {
    mockUseSelector.mockReturnValue({ nextTier: { name: "Professional" } });

    render(<UpgradeButton usage={90} />);
    expect(
      screen.getByRole("button", { name: /upgrade plan/i })
    ).toBeInTheDocument();
  });

  it("shows an alert with the correct message on click", () => {
    mockUseSelector.mockReturnValue({ nextTier: { name: "Professional" } });

    window.alert = jest.fn();

    render(<UpgradeButton usage={85} />);
    fireEvent.click(screen.getByRole("button", { name: /upgrade plan/i }));

    expect(window.alert).toHaveBeenCalledWith(
      "Upgrade to the Professional plan!"
    );
  });
});
