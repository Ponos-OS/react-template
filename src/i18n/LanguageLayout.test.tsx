import { act, render, screen } from "@testing-library/react";
import { useEffect } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router";
import { describe, expect, it } from "vitest";

import { createI18n } from "./index";
import { LanguageLayout } from "./LanguageLayout";

describe("LanguageLayout", () => {
  function mount(path: string, seen: string[] = []) {
    function Page() {
      const { t, i18n } = useTranslation();
      seen.push(i18n.language);
      return <h1>{t("home.title")}</h1>;
    }
    let navigateTo: (to: string) => void = () => undefined;
    function Handle() {
      const navigate = useNavigate();
      useEffect(() => {
        navigateTo = navigate;
      }, [navigate]);
      return null;
    }
    render(
      <I18nextProvider i18n={createI18n("en")}>
        <MemoryRouter initialEntries={[path]}>
          <Handle />
          <Routes>
            <Route path="/:lang" element={<LanguageLayout />}>
              <Route index element={<Page />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </I18nextProvider>,
    );
    return { go: (to: string) => act(() => navigateTo(to)) };
  }

  it("never shows a page in another language than the URL's, not even on the first render", () => {
    const seen: string[] = [];

    mount("/de", seen);

    expect(screen.getByRole("heading")).toHaveTextContent("Willkommen");
    expect(new Set(seen)).toEqual(new Set(["de"]));
  });

  it("sets the language of the document", () => {
    mount("/de");

    expect(document.documentElement.lang).toBe("de");
  });

  it("follows the URL when it changes", () => {
    const { go } = mount("/en");
    expect(screen.getByRole("heading")).toHaveTextContent("Welcome");

    go("/de");

    expect(screen.getByRole("heading")).toHaveTextContent("Willkommen");
    expect(document.documentElement.lang).toBe("de");
  });
});
