# Umoja Community Design

## A. User Stories

1. As a visitor, I want to discover available communities so that I can find groups that match my interests.
2. As a member, I want to search for communities by name so that I can quickly find a relevant community.
3. As a member, I want to join a community so that I can participate in its discussions and activities.
4. As a member, I want to create posts in a community so that I can share updates, questions, or resources.
5. As an administrator, I want to create communities so that members have organized spaces for shared interests.
6. As an administrator, I want to manage community members so that I can keep the community safe and well organized.
7. As a member, I want to view community events so that I can know when and where activities will take place.

## B. Roles

### Admin (Administrator)

Administrators can create and update communities, manage member memberships, review and remove inappropriate content, and create or manage community events. Administrators are responsible for community guidelines, member safety, and keeping community information accurate.

### Member

Members can discover and search communities, join communities, create posts, interact with approved content, and view community events. Members are responsible for following community rules and contributing respectfully.

## C. Entities

### User

| Field | Type |
| --- | --- |
| id | string |
| name | string |
| email | string |
| password | string |
| role | string |
| createdAt | Date |

### Community

| Field | Type |
| --- | --- |
| id | string |
| name | string |
| description | string |
| type | string |
| createdAt | Date |

### Membership

| Field | Type |
| --- | --- |
| id | string |
| userId | string |
| communityId | string |
| joinedAt | Date |
| status | string |

### Post

| Field | Type |
| --- | --- |
| id | string |
| userId | string |
| communityId | string |
| content | string |
| createdAt | Date |

### Event

| Field | Type |
| --- | --- |
| id | string |
| communityId | string |
| title | string |
| description | string |
| eventDate | Date |
| createdAt | Date |

## D. API

All endpoints use the global API prefix `/api`.

### Communities

| Method | Endpoint | Description | Body or Parameters |
| --- | --- | --- | --- |
| GET | `/api/communities` | List all communities | Optional `search` query parameter to filter by name |
| GET | `/api/communities/:id` | Retrieve one community by ID | `id` path parameter |
| POST | `/api/communities` | Create a community | JSON body: `name`, `description`, and `type` |
