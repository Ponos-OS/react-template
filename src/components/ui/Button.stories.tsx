import type { Meta, StoryObj } from "@storybook/react-vite";
import type { VariantProps } from "class-variance-authority";

import { expect } from "storybook/test";

import { buttonClass } from "./classes";

type ButtonProps = VariantProps<typeof buttonClass> & { disabled?: boolean };

function Button({ variant, size, disabled }: ButtonProps) {
  return (
    <button type="button" className={buttonClass({ variant, size })} disabled={disabled}>
      {"Save changes"}
    </button>
  );
}

const meta = {
  title: "ui/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "danger", "destructive"],
    },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole("button", { name: "Save changes" });

    await expect(button).toHaveProperty("disabled", Boolean(args.disabled));
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Danger: Story = { args: { variant: "danger" } };
export const Destructive: Story = { args: { variant: "destructive" } };
export const Small: Story = { args: { variant: "primary", size: "sm" } };
export const Disabled: Story = { args: { variant: "primary", disabled: true } };
