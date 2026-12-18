import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { SectionCard } from "./SectionCard";

const meta = {
  title: "Components/SectionCard",
  component: SectionCard,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 720 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    headingLevel: {
      control: "radio",
      options: [2, 3, 4, 5, 6],
      table: { defaultValue: { summary: "3" } },
    },
    nested: { control: "boolean" },
    collapsible: { control: "boolean" },
    defaultOpen: {
      control: "boolean",
      table: { defaultValue: { summary: "true" } },
    },
    invalid: { control: "boolean" },
    actions: { control: false },
    children: { control: false },
  },
  args: {
    title: "NACKA",
    description: "2 boendetyper",
    children: <p className="mb-0">Innehåll i sektionen.</p>,
  },
} satisfies Meta<typeof SectionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Nested: Story = {
  args: {
    children: (
      <>
        <SectionCard
          title="Äldreboende"
          headingLevel={4}
          nested
          className="mb-3"
        >
          Åtgärdskoder för äldreboende.
        </SectionCard>
        <SectionCard title="Hemsjukvård" headingLevel={4} nested>
          Åtgärdskoder för hemsjukvård.
        </SectionCard>
      </>
    ),
  },
};

export const Invalid: Story = {
  args: {
    invalid: true,
    children: (
      <p className="text-danger mb-0">Minst en åtgärdskod måste väljas.</p>
    ),
  },
};

export const Collapsible: Story = {
  args: { collapsible: true, defaultOpen: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: /NACKA/ });

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);

    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Innehåll i sektionen.")).toBeVisible();
  },
};

export const Transparent: Story = {
  args: {
    showBackground: false,
  },
};

export const TransparentCollapsible: Story = {
  args: {
    showBackground: false,
    collapsible: true,
    defaultOpen: false,
  },
};
