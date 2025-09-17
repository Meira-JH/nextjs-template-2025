import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import ExampleClientCounter from "./index";

describe("ExampleClientCounter", () => {
  it("should render the question text", () => {
    render(<ExampleClientCounter />);
    expect(screen.getByText("Quantas curtidas nosso app merece?")).toBeInTheDocument();
  });

  it("should render the initial count", () => {
    render(<ExampleClientCounter />);
    expect(screen.getByText("Curtidas: 0")).toBeInTheDocument();
  });

  it("should render both buttons", () => {
    render(<ExampleClientCounter />);
    expect(screen.getByRole("button", { name: "-" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "+" })).toBeInTheDocument();
  });
});
