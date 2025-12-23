import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss']
})
export class SideNavComponent {
  isActive = false;
  toggleSidebar() {
    this.isActive = !this.isActive;
  }
  closeSidebar() {
    console.log('close side bar');
    document.querySelector('.sidebar')?.classList.toggle('active');
  }
}
