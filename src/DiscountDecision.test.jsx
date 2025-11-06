// DiscountDecision.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import DiscountDecision from "./DiscountDecision";

describe("Decision Table Tests", () => {
  const setup = (membership, total) => {
    render(<DiscountDecision />);
    fireEvent.change(screen.getByDisplayValue("None"), {
      target: { value: membership },
    });
    fireEvent.change(screen.getByRole("spinbutton"), {
      target: { value: total },
    });
    fireEvent.click(screen.getByText("Calculate"));
  };

  test("TC-DT-01: Gold member, total > 100000 → 20% + Free Shipping", () => {
    setup("gold", 150000);
    expect(screen.getByText(/20%/i)).toBeInTheDocument();
    expect(screen.getByText(/Free Shipping/i)).toBeInTheDocument();
  });

  test("TC-DT-02: Gold member, total ≤ 100000 → 20% + 10% Shipping Discount", () => {
    setup("gold", 80000);
    expect(screen.getByText(/20%/i)).toBeInTheDocument();
    expect(screen.getByText(/10% Shipping Discount/i)).toBeInTheDocument();
  });

  test("TC-DT-03: Regular member, total > 100000 → 10% + 5% Shipping Discount", () => {
    setup("regular", 150000);
    expect(screen.getByText(/10%/i)).toBeInTheDocument();
    expect(screen.getByText(/5% Shipping Discount/i)).toBeInTheDocument();
  });

  test("TC-DT-04: Regular member, total ≤ 100000 → 0% + No Shipping Discount", () => {
    setup("regular", 90000);
    expect(screen.getByText(/0%/i)).toBeInTheDocument();
    expect(screen.getByText(/No Shipping Discount/i)).toBeInTheDocument();
  });

  test("TC-DT-05: No membership → Prompt to create account", () => {
    setup("none", 50000);
    expect(screen.getByText(/0%/i)).toBeInTheDocument();
    expect(screen.getByText(/Prompt to create account/i)).toBeInTheDocument();
  });
});
