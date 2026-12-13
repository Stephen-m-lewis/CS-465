# CS 465 Module Seven - Stephen Lewis

Module Seven adds authentication to the admin SPA from Module Six. I kept the
public trip listing and the existing Angular add, edit, and delete features.
The difference is that the API now requires a signed JWT before it will make
changes to MongoDB.

## Start the project on a Mac

Start your existing local MongoDB service first. Extract the ZIP so that the
folder is named `travlr`. Open Terminal in that folder.

```sh
npm ci
npm run setup:auth
npm start
```

The setup command creates a unique JWT secret in a local `.env` file if it
isn't already configured. The secret is not in this ZIP or Git. Keep that file
on your computer. You only need to run setup once.

If the trip collection is empty, run `npm run seed` before starting Express.
**Do not reseed if you want to keep existing trips:** the seed script replaces
the trip collection (but does not replace user accounts).

In a second Terminal, from the travlr folder:

```sh
cd app_admin
npm ci
npm start
```

- Public trip website: http://localhost:3000/travel
- Angular admin website: http://localhost:4200
- API: http://localhost:3000/api/trips

The Angular 17 project was retained from Module Six. Node 20 or the Node
version already working with your earlier course modules is appropriate.

## Register a local test user

The guide registers users through the API. In Postman, use POST with URL
`http://localhost:3000/api/register`. Select Body > x-www-form-urlencoded and
enter name, email, and password. For example, use the following mock
credentials (do not use them for any real account):

| Key | Value |
| --- | --- |
| name | Module Seven Test |
| email | module7@example.test |
| password | Travlr-Test-7!2026 |

The response should be 201 with a token. A 409 means the email already exists;
log in with the original password or register a different test email.

For login, POST to `http://localhost:3000/api/login` with email and password.
You can also go to the Angular website, select Log In, and use those same
credentials. The form only needs email and password (the guide's Name field
is not needed to authenticate an existing user).

## API endpoints

| Method | Route | Authentication |
| --- | --- | --- |
| GET | /api/trips | Public |
| GET | /api/trips/:tripCode | Public |
| POST | /api/register | Public registration for this local course project |
| POST | /api/login | Public login with credentials |
| POST | /api/trips | Bearer token required |
| PUT | /api/trips/:tripCode | Bearer token required |
| DELETE | /api/trips/:tripCode | Bearer token required |

The user model stores email, name, a random salt and a PBKDF2 SHA-512 password
hash. Passport verifies the password. The API signs tokens using HS256 and the
local secret; they expire after one hour. Angular stores its JWT under
`travlr-token`, attaches it to the protected trip requests with an interceptor,
and removes it on logout. The Angular UI hides write controls when logged out
and redirects direct requests for add/edit pages to login. The server is still
responsible for verifying each protected request.

This matches the guide's classroom authentication model: any registered user
can manage trips. It is not production role-based authorization. A real
deployment would need restricted registration, admin roles, HTTPS, stronger
operational controls, and a review of token storage and dependencies. Never
paste a real token or signing secret into a third-party website.

## Postman tests

Import `Travlr_Module7.postman_collection.json` and run the collection
in order while Express and MongoDB are running. It creates a unique mock user
and trip code. The login test saves the returned token in a collection
variable. It tests missing and invalid credentials, duplicate registration,
public reads, missing or tampered authorization, authenticated add/update/delete
and confirmation that changes persist. It removes the temporary trip at the
end. The test account remains available in the users collection.

The old Module Six collection is included for reference only; its
unauthenticated write requests are intentionally blocked in Module Seven.

## Front-end verification

1. Open the admin SPA while logged out. Trips should be visible but the Add
   Trip, Edit Trip and Delete Trip controls should be hidden.
2. Try opening /add-trip directly. It should redirect to Login.
3. Try a wrong password. An error should appear and no session should be saved.
4. Log in using the account registered above. Add, Edit and Delete should appear.
5. Add a temporary trip with a unique code (use a filename like reef2.jpg).
6. Edit the temporary trip. Refresh the browser and verify the update remains.
7. Check that the public website can still show the trip with no login.
8. Delete the temporary trip and then log out. Confirm the controls disappear.

Run the Angular mock tests from app_admin using Chrome:

```sh
npm test -- --watch=false --browsers=ChromeHeadless
```

## Module Seven test results

- Angular production build passed. The existing Bootstrap stylesheet/bundle
  budget produces a warning.
- Postman collection executed with Newman against a temporary real MongoDB:
  19 requests, 24 assertions, zero failures.
- Additional live requests: nine checks passed for expired and malformed JWTs
  and incorrect authorization schemes across POST, PUT and DELETE.
- Angular unit and component tests: 13 passed in headless Chromium.
- Live browser test with temporary MongoDB and Express: logged-out listing,
  direct add/edit route guards, wrong password, correct login, creation, editing,
  reload persistence, public travel page, deletion, and logout all passed.
- The `module7_evidence` folder contains screenshots from the actual browser
  test with disposable mock data. These are optional supporting screenshots,
  not a replacement for the final software design document.

The tests followed the Module Seven Full Stack Guide, pages 184–223. The
project uses the existing Angular 17 standalone configuration and a functional
HTTP interceptor rather than the guide's older class-based registration.
The signing secret was generated locally and is excluded from the final ZIP.
The user accounts from the temporary test database are also not in the ZIP.
