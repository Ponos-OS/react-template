import type { Preview } from "@storybook/react-vite";

import { I18nextProvider } from "react-i18next";
import { MemoryRouter, Route, Routes } from "react-router";

import { createI18n } from "../src/i18n";
import { LanguageLayout } from "../src/i18n/LanguageLayout";
import "../src/index.css";

const preview: Preview = {
  // Every story is rendered as the app renders a page; `parameters.path` picks its URL.
  decorators: [
    (Story, { parameters }) => (
      <I18nextProvider i18n={createI18n()}>
        <MemoryRouter initialEntries={[parameters.path ?? "/en"]}>
          <Routes>
            <Route path="/:lang" element={<LanguageLayout />}>
              <Route index element={<Story />} />
              <Route path="*" element={<Story />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </I18nextProvider>
    ),
  ],
  beforeEach: () => localStorage.clear(),
  parameters: { a11y: { test: "error" } },
};

export default preview;
