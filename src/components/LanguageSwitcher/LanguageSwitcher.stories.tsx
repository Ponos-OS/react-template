import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect } from "storybook/test";

import { LocationProbe } from "../../LocationProbe";
import { LanguageSwitcher } from "./LanguageSwitcher";

const meta = { component: LanguageSwitcher } satisfies Meta<typeof LanguageSwitcher>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SwitchesLanguage: Story = {
  parameters: { path: "/en/about?tab=team" },
  decorators: [
    (Story) => (
      <>
        <Story />
        <LocationProbe />
      </>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText("Language"), "de");

    await expect(canvas.getByTestId("location")).toHaveTextContent("/de/about?tab=team");
    await expect(canvas.getByLabelText("Sprache")).toHaveValue("de");
    await expect(localStorage.getItem("language")).toBe("de");
  },
};
