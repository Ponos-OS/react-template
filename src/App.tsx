import { Route, Routes } from "react-router";

import { Shell } from "./components/Shell";
import { LanguageLayout } from "./i18n/LanguageLayout";
import { LanguageRedirect } from "./i18n/LanguageRedirect";
import { LocalizedNavigate } from "./i18n/localized";
import { AboutPage } from "./pages/AboutPage";
import { HomePage } from "./pages/HomePage";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LanguageRedirect />} />
      <Route path="/:lang" element={<LanguageLayout />}>
        <Route element={<Shell />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<LocalizedNavigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
