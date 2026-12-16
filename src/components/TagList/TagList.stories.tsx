import type { Meta, StoryObj } from "@storybook/react";
import { TagList } from "./TagList";

const meta = {
    title: "Components/TagList",
    component: TagList,
    argTypes: {
        items: { control: false },
        emptyText: { control: "text", table: { defaultValue: { summary: "–" } } },
    },
    args: {
        ariaLabel: "Boendetyper",
        items: [
            { id: 1, label: "Äldreboende" },
            { id: 2, label: "Hemsjukvård" },
            { id: 3, label: "LSS" },
            { id: 4, label: "LSS egen bostad" },
            { id: 5, label: "Socialpsykiatri boende" },
        ],
    },
} satisfies Meta<typeof TagList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
    args: { items: [], emptyText: "Inga boendetyper" },
};
