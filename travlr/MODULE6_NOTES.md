# CS 465 Module Six - Stephen Lewis

This module builds on the Express API from Module Five. The Angular admin
page retrieves the trips from MongoDB through the API. I kept the trip
listing and the trip card separate and used the same form for adding and
editing trips. The API now has POST, PUT, and DELETE routes along with the
existing GET routes.

## Running the project

Start MongoDB locally before starting the application. Angular is in the
app_admin folder, while Express is still in the main travlr folder.

In the main travlr folder:

```sh
npm ci
npm start
```

If the database is empty, run `npm run seed` before starting Express.
Seeding replaces the records in the local travlr trips collection, so do
not seed a database that contains trips you want to keep.

In a second terminal, from the travlr folder:

```sh
cd app_admin
npm ci
npm start
```

- Admin page: http://localhost:4200
- Public travel page: http://localhost:3000/travel
- API: http://localhost:3000/api/trips

## Testing

Open the admin page and add a trip using a unique code. Edit the length
or price and save the change. Refresh the page to make sure the change
is still there. The new trip should also appear on the public travel page.
Use a separate temporary trip to test the Delete Trip button.

Import Travlr_Module6.postman_collection.json into Postman and run the
requests in order. The collection uses a temporary trip named TEST006
and removes it at the end. The expected status for adding is 201, getting
and updating is 200, deleting is 204, and getting the deleted trip is 404.

The Angular tests use mock trip records from the previous module instead
of depending on the live database. To run these tests, open a terminal
in app_admin and run:

```sh
npm test -- --watch=false --browsers=ChromeHeadless
```

The API in this module is for local development. Authentication is the
focus of Module Seven and has not been added here.

## Sample trip used for the screenshots

| Field | Value |
| --- | --- |
| Code | BO004 |
| Name | Bonaire Reef |
| Length | 5 days |
| Start | 2027-08-14 |
| Resort | Bonaire Ocean Resort |
| Price per person | $1,299 |
| Image | reef2.jpg |
| Description | Spend five days exploring the reefs of Bonaire. The trip includes guided snorkeling, time at the beach, and a stay at the oceanfront resort. |

For the update screen, change the length to 7 days and the price to
$1,599, then save the trip. Refresh the listing to verify the changes.

## Module Six test results

- Angular production build: completed (Bootstrap CSS size warning).
- Angular mock tests: 9 passed.
- Postman collection via Newman: 6 requests, 7 assertions passed.
- Live browser and MongoDB: add, edit, refresh, delete, and public travel page passed.
