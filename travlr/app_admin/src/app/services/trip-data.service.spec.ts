import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TripDataService } from './trip-data.service';
import { trips } from '../data/trips';

describe('TripDataService', () => {
    let service: TripDataService;
    let http: HttpTestingController;
    const url = 'http://localhost:3000/api/trips';
    const trip = trips[0];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()]
        });
        service = TestBed.inject(TripDataService);
        http = TestBed.inject(HttpTestingController);
    });

    afterEach(() => http.verify());

    it('gets the trip list', () => {
        service.getTrips().subscribe(result => expect(result).toEqual(trips));
        const request = http.expectOne(url);
        expect(request.request.method).toBe('GET');
        request.flush(trips);
    });

    it('gets one trip by code', () => {
        service.getTrip(trip.code).subscribe(result => expect(result).toEqual(trip));
        const request = http.expectOne(url + '/' + trip.code);
        expect(request.request.method).toBe('GET');
        request.flush(trip);
    });

    it('adds a trip with POST', () => {
        service.addTrip(trip).subscribe(result => expect(result).toEqual(trip));
        const request = http.expectOne(url);
        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual(trip);
        request.flush(trip);
    });

    it('saves an edited trip with PUT', () => {
        const edited = { ...trip, name: 'Gale Reef Updated' };
        service.updateTrip(trip.code, edited).subscribe(result => expect(result).toEqual(edited));
        const request = http.expectOne(url + '/' + trip.code);
        expect(request.request.method).toBe('PUT');
        expect(request.request.body).toEqual(edited);
        request.flush(edited);
    });

    it('deletes a trip by code', () => {
        service.deleteTrip(trip.code).subscribe();
        const request = http.expectOne(url + '/' + trip.code);
        expect(request.request.method).toBe('DELETE');
        request.flush(null, { status: 204, statusText: 'No Content' });
    });
});
