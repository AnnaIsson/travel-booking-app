import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DestinationService } from '../../services/destination.service';
import { TravelPackage } from '../../models/destination.model';

@Component({
  selector: 'app-package-detail',
  templateUrl: './package-detail.component.html',
  styleUrls: ['./package-detail.component.css']
})
export class PackageDetailComponent implements OnInit {
  pkg?: TravelPackage;
  loading = true;

  constructor(private route: ActivatedRoute, private destService: DestinationService, private router: Router) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.destService.getPackageById(id).subscribe({
      next: p => { this.pkg = p; this.loading = false; },
      error: () => this.loading = false
    });
  }

  book() {
    if (this.pkg) {
      this.router.navigate(['/booking', this.pkg.id]);
    }
  }
}
