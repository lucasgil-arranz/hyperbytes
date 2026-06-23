## MODIFIED Requirements

### Requirement: View topic backlog

The system SHALL display stored discussion topics in a list view. When no text filter is active, every stored topic SHALL be shown. When a text filter is active, only topics matching the filter SHALL be shown (per the topic-filter capability). Each visible topic SHALL show its title, description, and creation timestamp. Visible topics SHALL be ordered newest first by creation time. When no topics exist at all, the system SHALL display an empty-state message prompting the user to create a topic. When topics exist but none match the active filter, the system SHALL display a distinct empty-state message indicating no topics match the filter. The layout SHALL be responsive and usable on mobile viewports.

#### Scenario: Topics exist

- **WHEN** the user opens the application and one or more topics are stored locally with no active filter
- **THEN** the system displays every topic with its title, description, and formatted creation timestamp

#### Scenario: Topics are ordered by creation time

- **WHEN** the user views the topic backlog with multiple visible topics
- **THEN** topics with a more recent creation timestamp appear above older topics

#### Scenario: No topics exist

- **WHEN** the user opens the application and no topics are stored locally
- **THEN** the system displays an empty-state message prompting the user to create a topic instead of a topic list

#### Scenario: No topics match filter

- **WHEN** the user applies a filter and at least one topic is stored but none match the filter text
- **THEN** the system displays a message indicating no topics match the filter rather than the global empty-state message
