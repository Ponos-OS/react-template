import type { Meta, StoryObj } from "@storybook/react-vite";

import { expect } from "storybook/test";

import { Shell } from "./Shell";

const meta = {
  component: Shell,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Shell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnAboutPage: Story = {
  parameters: { path: "/en/about" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};
