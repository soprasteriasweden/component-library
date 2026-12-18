import * as React from "react";
import "../../assets/styles/SectionCard.style.scss";
export interface SectionCardProps {
    title: React.ReactNode;
    /** Heading level of the title. Default 3 */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** Secondary text shown below the title */
    description?: React.ReactNode;
    /** Content shown at the end of the header, for example a button */
    actions?: React.ReactNode;
    /** Lighter style for a section placed inside another section */
    nested?: boolean;
    /** Lets the user collapse and expand the content. The content stays in the DOM while collapsed */
    collapsible?: boolean;
    /** Whether a collapsible section starts expanded. Default true */
    defaultOpen?: boolean;
    /** Highlights the section as containing a problem, for example a validation error */
    invalid?: boolean;
    /** Used to build the heading id for aria-labelledby. Defaults to a generated id */
    id?: string;
    showBackground?: boolean;
    className?: string;
    children?: React.ReactNode;
}
export declare const SectionCard: React.FunctionComponent<SectionCardProps>;
