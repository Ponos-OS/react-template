import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect } from "storybook/test";

import { ServerErrorPage } from "./ServerErrorPage";

const meta = { component: ServerErrorPage } satisfies Meta<typeof ServerErrorPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent("500");
    await expect(canvas.getByRole("link")).toHaveAttribute("href", "/en");
  },
};
