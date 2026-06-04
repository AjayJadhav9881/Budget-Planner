import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.css',

})

export class SideNavComponent {

  isSlideOut = true;

  constructor(private router:Router) {}

  toggleSlideOut()
  {
     this.isSlideOut = !this.isSlideOut;
  }

  onDash()
  {
      this.router.navigate(['/budget-planner/dashboard']);
  }
  onProfile()
  {
    this.router.navigate(['/budget-planner/profile']);
  }
  onHistory()
  {
    this.router.navigate(['/budget-planner/history']);
  }
  onLogoout()
  {
    this.router.navigate(['/budget-planner/login']);
  }

}
