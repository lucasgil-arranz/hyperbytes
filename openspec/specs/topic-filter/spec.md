# topic-filter Specification

## Purpose
TBD - created by archiving change filter-topics. Update Purpose after archive.
## Requirements
### Requirement: Filter topics by text

The system SHALL provide a text filter control above the topic list. When the user enters filter text, the system SHALL display only topics whose title or description contains the filter text as a case-insensitive substring. When the filter text is empty or whitespace-only, the system SHALL display all topics. Filtering SHALL NOT modify stored topic data or remove topics from persistence.

#### Scenario: Filter matches title

- **WHEN** the user enters filter text that appears in one or more topic titles (any case)
- **THEN** only those matching topics are shown in the list

#### Scenario: Filter matches description

- **WHEN** the user enters filter text that appears in a topic description but not its title
- **THEN** that topic is included in the filtered list

#### Scenario: Filter excludes non-matching topics

- **WHEN** the user enters filter text that does not appear in any topic title or description
- **THEN** no topic cards are shown and the system displays a message indicating no topics match the filter

#### Scenario: Clear filter shows all topics

- **WHEN** the user clears the filter text after applying a filter
- **THEN** all stored topics are displayed again in newest-first order

#### Scenario: Filter updates as user types

- **WHEN** the user changes the filter text
- **THEN** the visible topic list updates immediately without requiring a submit action

### Requirement: Filter control accessibility

The filter control SHALL have an associated visible label or accessible name. The filter input SHALL be keyboard-focusable and usable without a pointing device.

#### Scenario: Filter has accessible name

- **WHEN** assistive technology inspects the filter control
- **THEN** the control exposes a descriptive accessible name (e.g. via label or `aria-label`)

