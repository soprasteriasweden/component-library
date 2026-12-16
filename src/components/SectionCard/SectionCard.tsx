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
    className?: string;
    children?: React.ReactNode;
}

export const SectionCard: React.FunctionComponent<SectionCardProps> = ({
    title,
    headingLevel = 3,
    description,
    actions,
    nested = false,
    collapsible = false,
    defaultOpen = true,
    invalid = false,
    id,
    className,
    children,
}) => {
    const generatedId = React.useId();
    const baseId = id ?? generatedId;
    const headingId = `${baseId}-heading`;
    const bodyId = `${baseId}-body`;
    const [isOpen, setIsOpen] = React.useState<boolean>(defaultOpen);

    const HeadingTag = `h${headingLevel}` as keyof React.JSX.IntrinsicElements;
    const isExpanded = !collapsible || isOpen;

    const classNames = [
        "section-card",
        nested ? "section-card--nested" : "",
        invalid ? "section-card--invalid" : "",
        className ?? "",
    ].filter(Boolean).join(" ");

    return (
        <section className={classNames} aria-labelledby={headingId}>
            <header className="section-card__header">
                <div className="section-card__heading">
                    <HeadingTag id={headingId} className="section-card__title">
                        {collapsible ? (
                            <button
                                type="button"
                                className="section-card__toggle"
                                aria-expanded={isExpanded}
                                aria-controls={bodyId}
                                onClick={() => setIsOpen(open => !open)}
                            >
                                <span className={`section-card__chevron${isExpanded ? " section-card__chevron--open" : ""}`} aria-hidden="true" />
                                {title}
                            </button>
                        ) : title}
                    </HeadingTag>
                    {description && <p className="section-card__description">{description}</p>}
                </div>
                {actions && <div className="section-card__actions">{actions}</div>}
            </header>
            <div id={bodyId} className="section-card__body" hidden={!isExpanded}>
                {children}
            </div>
        </section>
    );
};
