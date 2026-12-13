import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthenticationService } from './authentication.service';
import { TripDataService, API_BASE_URL } from './trip-data.service';
import { BROWSER_STORAGE } from '../storage';
import { jwtInterceptor } from '../utils/jwt.interceptor';
import { trips } from '../data/trips';

describe('Module 7 authentication', () => {
    let auth: AuthenticationService;
    let api: TripDataService;
    let http: HttpTestingController;
    const user = { name: 'Test User', email: 'test@example.test' };
    const token = (exp: number) => 'header.' + btoa(JSON.stringify({ ...user, exp })) + '.signature';

    beforeEach(() => {
        const items = new Map<string, string>();
        TestBed.configureTestingModule({ providers: [
            provideRouter([]),
            provideHttpClient(withInterceptors([jwtInterceptor])),
            provideHttpClientTesting(),
            { provide: BROWSER_STORAGE, useValue: {
                getItem: (key: string) => items.get(key) ?? null,
                setItem: (key: string, value: string) => items.set(key, value),
                removeItem: (key: string) => items.delete(key)
            } }
        ] });
        auth = TestBed.inject(AuthenticationService);
        api = TestBed.inject(TripDataService);
        http = TestBed.inject(HttpTestingController);
    });

    afterEach(() => http.verify());

    it('stores the response token only after successful login and removes it on logout', () => {
        const validToken = token(Date.now() / 1000 + 3600);
        auth.login(user, 'testPassword').subscribe();
        expect(auth.isLoggedIn()).toBeFalse();
        const request = http.expectOne(API_BASE_URL + '/login');
        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual({ email: user.email, password: 'testPassword' });
        expect(request.request.headers.has('Authorization')).toBeFalse();
        request.flush({ token: validToken });
        expect(auth.isLoggedIn()).toBeTrue();
        expect(auth.getCurrentUser()).toEqual(user);
        auth.logout();
        expect(auth.getToken()).toBe('');
        expect(auth.isLoggedIn()).toBeFalse();
    });

    it('does not treat an expired or malformed token as a login', () => {
        auth.saveToken(token(Date.now() / 1000 - 1));
        expect(auth.isLoggedIn()).toBeFalse();
        auth.saveToken('invalid');
        expect(auth.isLoggedIn()).toBeFalse();
        expect(auth.getCurrentUser()).toBeNull();
    });

    it('sends bearer authorization for each write and not for public reads', () => {
        const validToken = token(Date.now() / 1000 + 3600);
        auth.saveToken(validToken);
        api.getTrips().subscribe();
        const read = http.expectOne(API_BASE_URL + '/trips');
        expect(read.request.headers.has('Authorization')).toBeFalse();
        read.flush(trips);
        api.addTrip(trips[0]).subscribe();
        const add = http.expectOne(API_BASE_URL + '/trips');
        expect(add.request.headers.get('Authorization')).toBe('Bearer ' + validToken);
        add.flush(trips[0]);
        api.updateTrip(trips[0].code, trips[0]).subscribe();
        const edit = http.expectOne(API_BASE_URL + '/trips/' + trips[0].code);
        expect(edit.request.headers.get('Authorization')).toBe('Bearer ' + validToken);
        edit.flush(trips[0]);
        api.deleteTrip(trips[0].code).subscribe();
        const del = http.expectOne(API_BASE_URL + '/trips/' + trips[0].code);
        expect(del.request.headers.get('Authorization')).toBe('Bearer ' + validToken);
        del.flush(null);
    });

    it('does not send expired tokens on write requests', () => {
        auth.saveToken(token(Date.now() / 1000 - 1));
        api.addTrip(trips[0]).subscribe();
        const req = http.expectOne(API_BASE_URL + '/trips');
        expect(req.request.headers.has('Authorization')).toBeFalse();
        req.flush(trips[0]);
    });
});
