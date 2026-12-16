# NextGen Portal (site overlay)

The [Portal app](index.tsx) adapts the donor dashboard, profile, achievements, and community layouts at revision `defdf7ae`. [Site configuration](../withNextgen.tsx) registers the app.

| Donor surface | Destination | Native contract |
| --- | --- | --- |
| `DashboardPage` hero (`ngr-p-hero`) | NextGen hero above the Learner Dashboard course cards | `GET {lms}/api/learner_home/init` for the current user |
| `CourseCard` progress | Progress bar with separate grade and grade link in the dashboard card slot | Completion and grade from LMS Progress |
| Portal page tabs (`Portal`) | `PortalShell` tabs on `/portal/thanh-tich` and `/portal/cong-dong`; "Hồ sơ" and "Bảng học tập" resolve by route role | app routes + `resolveRouteByRole` |
| Portal nav card | `PortalSidebarCard` appended to the learner dashboard widget-sidebar slot | learner dashboard slot `…learnerDashboard.widgetSidebar.v1` |
| `ProfilePage` aside | `ProfilePortalCard` appended to the profile app's `…profile.additionalProfileFields.v1` slot | profile slot props (`profileFieldValues` = account `extendedProfile`) |
| `AchievementsPage` layout | `NextgenAchievementsPage` at `/portal/thanh-tich` showing course certificates | `GET {lms}/api/certificates/v0/certificates/{username}/` |
| Community card layout | `NextgenCommunityPage` at `/portal/cong-dong` linking each enrollment to its Discussions space | Discussion tab URLs from LMS course metadata |

The Learner Dashboard owns its course cards and actions. The LMS supplies the Discussion URL for each enrollment with a forum. The Portal profile card appears on the owner's profile. The Open edX profile page owns photo, name, country, education, bio, and the `extendedProfile` fields configured by `PROFILE_EXTENSION_FORM`.
