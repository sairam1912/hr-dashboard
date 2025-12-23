import { Component } from '@angular/core';

@Component({
  selector: 'app-summary-stats',
  templateUrl: './summary-stats.component.html',
  styleUrls: ['./summary-stats.component.scss']
})
export class SummaryStatsComponent {

  employees = [
      {
        name: 'Sairam',
        department: 'Adminstration',
        role: 'Lead',
        status: 'Active'
      },
      {
        name: 'Mounika',
        department: 'Finance',
        role: 'Manager',
        status: 'On Leave'
      },
      {
        name: 'Yokshith',
        department: 'Sales',
        role: 'Manager',
        status: 'Active'
      }
  ];

}
