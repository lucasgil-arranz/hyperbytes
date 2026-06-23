# topic-rating

## Purpose

Allow users to assign, display, and update optional 1–5 star ratings on discussion topics to signal priority or interest.

## Requirements

### Requirement: Display topic star rating

The system SHALL display a star rating control on each visible topic card. The control SHALL show zero to five filled stars corresponding to the topic's current rating. Topics without a rating SHALL display five empty (unfilled) stars.

#### Scenario: Rated topic shows filled stars

- **WHEN** the user views a topic with a rating of 3
- **THEN** the topic card displays three filled stars and two empty stars

#### Scenario: Unrated topic shows empty stars

- **WHEN** the user views a topic with no rating
- **THEN** the topic card displays five empty stars

### Requirement: Set rating on create

The system SHALL provide a star rating input on the create-topic form. The user MAY select a rating from 1 to 5 stars before submitting. If no rating is selected, the new topic SHALL be created as unrated.

#### Scenario: Create topic with rating

- **WHEN** the user selects 4 stars and submits the create form with a valid title
- **THEN** the new topic is added with a rating of 4 and displays four filled stars on its card

#### Scenario: Create topic without rating

- **WHEN** the user submits the create form with a valid title and does not select any stars
- **THEN** the new topic is added as unrated and displays five empty stars on its card

### Requirement: Update rating inline

The system SHALL allow the user to change a topic's star rating directly from its topic card without opening a separate edit form. Selecting a star value SHALL update the rating immediately and persist the change locally.

#### Scenario: Increase rating on card

- **WHEN** the user clicks the fourth star on an unrated topic card
- **THEN** the topic's rating becomes 4 and four filled stars are shown

#### Scenario: Decrease rating on card

- **WHEN** the user clicks the second star on a topic card currently rated 4
- **THEN** the topic's rating becomes 2 and two filled stars are shown

#### Scenario: Clear rating on card

- **WHEN** the user clicks the same star value that is already selected (e.g. clicks the third star on a topic rated 3)
- **THEN** the topic becomes unrated and five empty stars are shown

#### Scenario: Rating persists after refresh

- **WHEN** the user changes a topic's rating and then refreshes the page
- **THEN** the topic displays the updated rating

### Requirement: Star rating accessibility

The star rating control SHALL expose an accessible name and current value to assistive technology. Each star SHALL be keyboard-focusable and activatable. The control SHALL communicate the selected rating (or unrated state) to screen readers.

#### Scenario: Rating control has accessible name

- **WHEN** assistive technology inspects a topic card's star rating control
- **THEN** the control exposes a descriptive accessible name (e.g. "Rating" or "Topic rating")

#### Scenario: Keyboard rating update

- **WHEN** the user focuses a star via keyboard and activates it
- **THEN** the topic rating updates the same as when activated by pointer
