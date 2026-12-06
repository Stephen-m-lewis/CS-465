// Stephen Lewis
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
    selector: 'app-trip-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './trip-form.component.html'
})
export class TripFormComponent implements OnChanges {
    @Input() trip?: Trip;
    @Input() saving = false;
    @Input() buttonText = 'Save';
    @Output() saved = new EventEmitter<Trip>();

    // Both add and edit use the same trip fields.
    tripForm = this.formBuilder.nonNullable.group({
        code: ['', Validators.required],
        name: ['', Validators.required],
        length: ['', Validators.required],
        start: ['', Validators.required],
        resort: ['', Validators.required],
        perPerson: ['', Validators.required],
        image: ['', Validators.required],
        description: ['', Validators.required]
    });

    constructor(private formBuilder: FormBuilder) {}

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["trip"] && this.trip) {
            this.tripForm.patchValue({
                ...this.trip,
                start: this.trip.start.slice(0, 10)
            });
        }
    }

    onSubmit(): void {
        this.tripForm.markAllAsTouched();
        if (this.tripForm.valid && !this.saving) {
            this.saved.emit(this.tripForm.getRawValue());
        }
    }
}
