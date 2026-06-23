# topic-backlog

## Purpose

Manage a client-side backlog of developer meeting discussion topics. Users can view, create, and delete topics (title, description, creation timestamp), filter the backlog by text, sort the backlog by creation date, with data persisted in browser local storage, validation on read, and user-facing alerts for storage failures.

## Requirements

### Requirement: View topic backlog

The system SHALL display stored discussion topics in a list view. When no text filter is active, every stored topic SHALL be shown. When a text filter is active, only topics matching the filter SHALL be shown (per the topic-filter capability). Each visible topic SHALL show its title, description, and creation timestamp. Visible topics SHALL default to newest-first order by creation time. When no topics exist at all, the system SHALL display an empty-state message prompting the user to create a topic. When topics exist but none match the active filter, the system SHALL display a distinct empty-state message indicating no topics match the filter. The layout SHALL be responsive and usable on mobile viewports.

#### Scenario: Topics exist

- **WHEN** the user opens the application and one or more topics are stored locally with no active filter
- **THEN** the system displays every topic with its title, description, and formatted creation timestamp

#### Scenario: Topics default to newest first

- **WHEN** the user views the topic backlog with multiple visible topics
- **THEN** topics with a more recent creation timestamp appear above older topics

#### Scenario: No topics exist

- **WHEN** the user opens the application and no topics are stored locally
- **THEN** the system displays an empty-state message prompting the user to create a topic instead of a topic list

#### Scenario: No topics match filter

- **WHEN** the user applies a filter and at least one topic is stored but none match the filter text
- **THEN** the system displays a message indicating no topics match the filter rather than the global empty-state message

### Requirement: Sort topic backlog by date

The system SHALL allow the user to sort the topic backlog by creation date. A sort control SHALL be available when one or more topics are displayed. The sort control SHALL offer at least two options: newest first and oldest first. Changing the sort order SHALL reorder the displayed backlog immediately without requiring a page reload. The selected sort order SHALL apply for the current session only and SHALL NOT be persisted to local storage.

#### Scenario: Sort control is visible when topics exist

- **WHEN** the user views the topic backlog with one or more topics
- **THEN** the system displays a sort control labeled for sorting by date

#### Scenario: Sort control is hidden when backlog is empty

- **WHEN** the user views the topic backlog and no topics exist
- **THEN** the system does not display a sort control

#### Scenario: Sort oldest first

- **WHEN** the user selects oldest-first sort order
- **THEN** topics with an earlier creation timestamp appear above more recent topics

#### Scenario: Sort newest first

- **WHEN** the user selects newest-first sort order
- **THEN** topics with a more recent creation timestamp appear above older topics

### Requirement: Create topic

The system SHALL allow the user to create a new discussion topic via a form with a title and an optional description. The title MUST be non-empty after trimming whitespace and MUST NOT exceed 200 characters. The description MUST NOT exceed 2000 characters after trimming. Upon successful creation, the new topic SHALL appear in the backlog without requiring a page reload and the form SHALL reset.

#### Scenario: Create topic with title and description

- **WHEN** the user enters a non-empty title and a description and submits the create form
- **THEN** a new topic with that title and description is added to the backlog and persisted locally

#### Scenario: Create topic with title only

- **WHEN** the user enters a non-empty title, leaves the description empty, and submits the create form
- **THEN** a new topic with that title and an empty description is added to the backlog and persisted locally

#### Scenario: Reject empty title

- **WHEN** the user submits the create form with a blank or whitespace-only title
- **THEN** the system does not create a topic and displays a field-level validation message indicating that a title is required

#### Scenario: Reject title over max length

- **WHEN** the user enters a title longer than 200 characters and submits the create form
- **THEN** the system does not create a topic and displays a field-level validation message

### Requirement: Delete topic

The system SHALL allow the user to delete any topic from the backlog. Deletion MUST require explicit user confirmation. Upon deletion, the topic SHALL be removed from the list and from local persistence immediately.

#### Scenario: Delete a topic

- **WHEN** the user confirms deletion of a topic
- **THEN** that topic is removed from the displayed backlog and is no longer present after a page refresh

#### Scenario: Cancel deletion

- **WHEN** the user declines deletion of a topic
- **THEN** the topic remains in the backlog and in local persistence

### Requirement: Local persistence

The system SHALL persist all topics in browser local storage so that topic data remains available after refreshing the page or closing and reopening the application. Each topic SHALL be stored with a unique identifier, title, description, and creation timestamp. Stored data SHALL be validated on read.

#### Scenario: Data survives refresh

- **WHEN** the user creates one or more topics and then refreshes the page
- **THEN** all previously created topics are displayed with their original title, description, and creation timestamp

#### Scenario: Data survives reopen

- **WHEN** the user creates topics, closes the browser tab, and later reopens the application
- **THEN** all previously created topics are still available

#### Scenario: Corrupt stored data

- **WHEN** the application loads and stored topic data is missing or invalid
- **THEN** the system displays an empty backlog without crashing and shows a dismissible warning that saved topics could not be loaded

### Requirement: Storage error handling

The system SHALL handle storage failures gracefully and inform the user when an operation cannot be persisted.

#### Scenario: Storage quota exceeded

- **WHEN** the user attempts to create or delete a topic and the browser storage quota is exceeded
- **THEN** the system does not apply the change to local persistence and displays a dismissible error message explaining that storage is full

#### Scenario: Dismiss storage alert

- **WHEN** the user dismisses a storage warning or error banner
- **THEN** that banner is hidden until a new storage event occurs
