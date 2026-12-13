import { AuthenticationService } from '../services/authentication.service';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { TripListingComponent } from './trip-listing.component';
import { TripDataService } from '../services/trip-data.service';
import { trips } from '../data/trips';

describe('TripListingComponent', () => {
    it('displays a card for every trip in the mock list', async () => {
        await TestBed.configureTestingModule({
            imports: [TripListingComponent],
            providers: [
                provideRouter([]),
                { provide: AuthenticationService, useValue: { isLoggedIn: () => false } },
                { provide: TripDataService, useValue: { getTrips: () => of(trips) } }
            ]
        }).compileComponents();
        const auth = TestBed.inject(AuthenticationService);
        spyOn(auth, 'isLoggedIn').and.returnValue(false);
        const fixture = TestBed.createComponent(TripListingComponent);
        fixture.detectChanges();
        const cards = fixture.nativeElement.querySelectorAll('app-trip-card');
        expect(cards.length).toBe(trips.length);
        expect(cards[0].textContent).toContain(trips[0].name);
        expect(fixture.nativeElement.textContent).not.toContain('Add Trip');
        (auth.isLoggedIn as jasmine.Spy).and.returnValue(true);
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Add Trip');
    });
});
