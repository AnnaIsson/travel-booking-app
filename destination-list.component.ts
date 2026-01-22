import { Component, OnInit } from '@angular/core';
import { Destination } from '../../models/destination.model';
import { DestinationService } from '../../services/destination.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-destination-list',
  templateUrl: './destination-list.component.html',
  styleUrls: ['./destination-list.component.css']
})
export class DestinationListComponent implements OnInit {
  destinations: Destination[] = [];
  loading = true;
  selectedImage: string = '';

  constructor(private destService: DestinationService, private router: Router) {}

  ngOnInit(): void {
    this.destService.getAll().subscribe({
      next: (d) => { this.destinations = d; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  viewPackage(pkgId: string) {
    this.router.navigate(['/package', pkgId]);
  }

  selectImage(imagePath: string) {
    this.selectedImage = imagePath;
  }
}
