import type { Meta, StoryObj } from "@storybook/react";
import { Input, type InputProps } from "../src/components/input/Input";

const meta: Meta<InputProps> = {
  title: "Form/Input",
  component: Input,
  args: { placeholder: "Type here..." }
};
export default meta;

export const Basic: StoryObj<InputProps> = { args: {} };
export const Disabled: StoryObj<InputProps> = { args: { disabled: true, placeholder: "Disabled" } };
export const Densities: StoryObj<InputProps> = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <Input {...args} placeholder="Small" density="sm" />
      <Input {...args} placeholder="Medium" density="md" />
      <Input {...args} placeholder="Large" density="lg" />
    </div>
  )
};
