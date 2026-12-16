import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { TabView } from "./TabView";

const tabs = [
    { id: "info", label: "Avtalsuppgifter", content: <p>Information om avtalet.</p> },
    { id: "codes", label: "Åtgärdskoder", badge: 3, content: <p>Valda åtgärdskoder.</p> },
    { id: "history", label: "Historik", content: <p>Ändringar i avtalet.</p> },
];

const meta = {
    title: "Components/TabView",
    component: TabView,
    parameters: { layout: "padded" },
    argTypes: {
        activeTabId: { control: false },
        keepMounted: { control: "boolean", table: { defaultValue: { summary: "true" } } },
        tabs: { control: false },
    },
    args: { tabs, ariaLabel: "Avtal" },
} satisfies Meta<typeof TabView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("tab", { name: /Åtgärdskoder/ }));

        await expect(canvas.getByRole("tab", { name: /Åtgärdskoder/ })).toHaveAttribute("aria-selected", "true");
        await expect(canvas.getByText("Valda åtgärdskoder.")).toBeVisible();
        await expect(canvas.getByText("Information om avtalet.")).not.toBeVisible();
    },
};

export const InvalidAndDisabledTabs: Story = {
    args: {
        tabs: [
            { id: "nacka", label: "NACKA", invalid: true, content: <p>Minst en åtgärdskod måste väljas.</p> },
            { id: "botkyrka", label: "BOTKYRKA", content: <p>Alla boendetyper har åtgärdskoder.</p> },
            { id: "lidingo", label: "LIDINGÖ", disabled: true, content: null },
        ],
    },
};

export const Controlled: Story = {
    render: args => {
        const [activeTabId, setActiveTabId] = React.useState("codes");

        return <TabView {...args} activeTabId={activeTabId} onTabChange={setActiveTabId} />;
    },
};
