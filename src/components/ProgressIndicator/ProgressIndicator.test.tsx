import { render, screen } from "@testing-library/react";
import { ProgressIndicator } from "./ProgressIndicator";

describe("ProgressIndicator", () => {
  it("renders the percentage text", () => {
    render(<ProgressIndicator percentage={50} />);
    const text = screen.getByTestId("progress-text");
    expect(text.textContent).toBe("50%");
  });

  it("applies green color when percentage < 70", () => {
    render(<ProgressIndicator percentage={60} />);
    const fill = screen.getByTestId("progress-fill");
    expect(fill).toHaveStyle(`background: green`);
    expect(fill).toHaveStyle(`width: 60%`);
  });

  it("applies orange color when 70 <= percentage < 90", () => {
    render(<ProgressIndicator percentage={80} />);
    const fill = screen.getByTestId("progress-fill");
    expect(fill).toHaveStyle(`background: orange`);
    expect(fill).toHaveStyle(`width: 80%`);
  });

  it("applies red color when percentage >= 90", () => {
    render(<ProgressIndicator percentage={95} />);
    const fill = screen.getByTestId("progress-fill");
    expect(fill).toHaveStyle(`background: red`);
    expect(fill).toHaveStyle(`width: 95%`);
  });
});
