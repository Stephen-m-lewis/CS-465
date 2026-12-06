// Stephen Lewis
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({ providedIn: 'root' })
export class TripDataService {
    private apiUrl = 'http://localhost:3000/api/trips';

    constructor(private http: HttpClient) {}

    // Retrieve the trips from the Express API.
    getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.apiUrl);
    }

    getTrip(code: string): Observable<Trip> {
        return this.http.get<Trip>(this.apiUrl + '/' + encodeURIComponent(code));
    }

    addTrip(trip: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.apiUrl, trip);
    }

    // Keep the original code in the URL in case the code was edited.
    updateTrip(code: string, trip: Trip): Observable<Trip> {
        return this.http.put<Trip>(this.apiUrl + '/' + encodeURIComponent(code), trip);
    }

    deleteTrip(code: string): Observable<void> {
        return this.http.delete<void>(this.apiUrl + '/' + encodeURIComponent(code));
    }
}
