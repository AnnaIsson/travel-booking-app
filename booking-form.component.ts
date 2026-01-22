import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { BookingService } from '../../services/booking.service';
import { DestinationService } from '../../services/destination.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent implements OnInit {
  @ViewChild('confirmationDialog') confirmationDialog!: TemplateRef<any>;
  @ViewChild('processingDialog') processingDialog!: TemplateRef<any>;
  
  form!: FormGroup;
  packageId?: string;
  submitting = false;
  bookingId?: string;
  processingDialogRef: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private bookingService: BookingService,
    private destService: DestinationService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.packageId = this.route.snapshot.paramMap.get('packageId') || undefined;

    this.form = this.fb.group({
      guestName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      travelers: [1, [Validators.required, Validators.min(1)]],
      startDate: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid || !this.packageId) return;
    this.submitting = true;
    
    // Show processing dialog
    this.processingDialogRef = this.dialog.open(this.processingDialog, {
      width: '400px',
      disableClose: true
    });
    
    const payload = { packageId: this.packageId, ...this.form.value };
    this.bookingService.createBooking(payload).subscribe({
      next: (b) => {
        this.submitting = false;
        this.processingDialogRef.close();
        this.bookingId = b.id;
        this.dialog.open(this.confirmationDialog, {
          width: '500px',
          disableClose: true
        });
        this.form.reset({ travelers: 1});
      },
      error: () => {
        this.submitting = false;
        this.processingDialogRef.close();
      }
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
