import { AuthenticationService } from '../services/authentication.service';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TripCardComponent } from './trip-card.component';
import { trips } from '../data/trips';

describe('TripCardComponent', () => {
    it('shows the name, price, and resort from the mock trip', async () => {
        await TestBed.configureTestingModule({
            imports: [TripCardComponent],
            providers: [provideRouter([]), { provide: AuthenticationService, useValue: { isLoggedIn: () => false } }]
        }).compileComponents();
        const auth = TestBed.inject(AuthenticationService);
        spyOn(auth, 'isLoggedIn').and.returnValue(false);
        const fixture = TestBed.createComponent(TripCardComponent);
        fixture.componentRef.setInput('trip', trips[0]);
        fixture.detectChanges();
        const card = fixture.nativeElement.textContent;
        expect(card).toContain(trips[0].name);
        expect(card).toContain(trips[0].perPerson);
        expect(card).toContain(trips[0].resort);
        expect(fixture.nativeElement.textContent).not.toContain('Edit Trip');
        (auth.isLoggedIn as jasmine.Spy).and.returnValue(true);
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Edit Trip');
    });
});
