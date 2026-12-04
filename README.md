# Dayo Host portal (restored capstone UI, renamed from "Location Host")

Static, single-page prototype for the people who list places on DAYO.
Live address: host.dayo-travel-and-tours.useful-indeed.com

## Names
- **Dayo Host**: anyone who lists a place on Dayo (was "Location Host" in the capstone).
- **Bida Host**: badge for top hosts ("bida" is the star of the show). Every quarter:
  4.9 rating or higher, 90% response rate or more, at least 10 completed stays, no host cancellations.

## Demo sign in
Location code PS_001, username host, serial key DAYO-PS001, password dayo2022.
Anyone can open `#/apply` to try the "Become a Dayo Host" application.

## Mapped from the original PHP pages (LocationHost/)
| Original | Here |
|---|---|
| locationhost-login.php | Sign in (location code, username, serial key, password) |
| locationhost-dashboard.php | Today: Today / Tomorrow / This week / This month |
| view-data2.php, guest-arrived.php | Reservation detail with "Guest arrived" |
| no-show-2.php | No Show Panel |
| print-id-2.php | Printable Location Identification Card |
| my-profile-2.php (rooms and cottages) | Listings editor with rooms and spaces offered |

New for private staycations: requests, calendar blocking, rates, photos, messages, earnings, reviews.
