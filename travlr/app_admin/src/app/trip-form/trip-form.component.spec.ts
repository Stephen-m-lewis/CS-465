import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TripFormComponent } from './trip-form.component';
import { trips } from '../data/trips';

describe('TripFormComponent', () => {
    it('does not submit an empty form', async () => {
        await TestBed.configureTestingModule({
            imports: [TripFormComponent],
            providers: [provideRouter([])]
        }).compileComponents();
        const fixture = TestBed.createComponent(TripFormComponent);
        const form = fixture.componentInstance;
        spyOn(form.saved, 'emit');
        form.onSubmit();
        expect(form.saved.emit).not.toHaveBeenCalled();
    });

    it('fills the edit form and submits the updated trip', async () => {
        await TestBed.configureTestingModule({
            imports: [TripFormComponent],
            providers: [provideRouter([])]
        }).compileComponents();
        const fixture = TestBed.createComponent(TripFormComponent);
        fixture.componentRef.setInput('trip', trips[0]);
        fixture.detectChanges();
        const form = fixture.componentInstance;
        expect(form.tripForm.value.name).toBe(trips[0].name);
        form.tripForm.patchValue({ length: '6 days' });
        spyOn(form.saved, 'emit');
        form.onSubmit();
        expect(form.saved.emit).toHaveBeenCalledWith({ ...trips[0], length: '6 days' });
    });
});
