import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { App } from "./App";
import { renderAt } from "./test-utils";

describe("App", () => {
  afterEach(() => localStorage.clear());

  const location = () => screen.getByTestId("location");

  it("moves a URL without a language under the stored one", () => {
    localStorage.setItem("language", "de");

    renderAt("/about?tab=team", <App />);

    expect(location()).toHaveTextContent("/de/about?tab=team");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Über uns");
  });

  it("navigates between pages within the language", async () => {
    const user = userEvent.setup();
    renderAt("/en", <App />);

    await user.click(screen.getByRole("link", { name: "About" }));

    expect(location()).toHaveTextContent("/en/about");
  });

  it("sends an unknown page home", () => {
    renderAt("/en/unknown", <App />);

    expect(location()).toHaveTextContent("/en");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Welcome");
  });
});
