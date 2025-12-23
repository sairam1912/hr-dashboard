import { Component } from '@angular/core';

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.scss']
})
export class TopNavComponent {
  searchQuery = '';
  dropdownOpen = false;

  toggleSidebar() {
    // Emit event or directly toggle sidebar class
    document.querySelector('.sidebar')?.classList.toggle('active');
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  onNotificationsClick() {
    alert('Notifications clicked!');
  }

  logout() {
    alert('Logging out...');
  }
}
