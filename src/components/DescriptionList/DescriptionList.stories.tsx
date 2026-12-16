import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DescriptionList } from "./DescriptionList";
import { TagList } from "../TagList/TagList";

const meta = {
    title: "Components/DescriptionList",
    component: DescriptionList,
    parameters: { layout: "padded" },
    decorators: [
        Story => (
            <div style={{ maxWidth: 900 }}>
                <Story />
            </div>
        ),
    ],
    argTypes: {
        items: { control: false },
        labelWidth: { control: "text", table: { defaultValue: { summary: "14rem" } } },
        emptyText: { control: "text", table: { defaultValue: { summary: "–" } } },
    },
    args: {
        items: [
            { label: "Avtalsnummer", value: "353113" },
            { label: "Vårdgivare", value: "Folktandvården Stockholms län AB" },
            { label: "Fr.o.m.", value: "2026-12-14" },
            { label: "Anledning till ändring", value: "" },
        ],
    },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTagList: Story = {
    args: {
        items: [
            { label: "Mottagning(ar)", value: <TagList items={[{ id: 1, label: "Folktandvården Brommaplan" }, { id: 2, label: "Folktandvården Kista" }]} /> },
            { label: "Boendetyper", value: <TagList items={[]} /> },
        ],
    },
};

export const CustomLabelWidth: Story = {
    args: { labelWidth: "8rem" },
};
