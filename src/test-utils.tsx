import type { ReactElement } from "react";

import { render } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router";

import { createI18n } from "./i18n";
import { LocationProbe } from "./LocationProbe";

export function renderAt(path: string, ui: ReactElement) {
  return render(
    <I18nextProvider i18n={createI18n()}>
      <MemoryRouter initialEntries={[path]}>
        {ui}
        <LocationProbe />
      </MemoryRouter>
    </I18nextProvider>,
  );
}
