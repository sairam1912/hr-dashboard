import { Component } from '@angular/core';

@Component({
  selector: 'app-recent-activity',
  templateUrl: './recent-activity.component.html',
  styleUrls: ['./recent-activity.component.scss']
})
export class RecentActivityComponent {

    activities = [ 
      { 
        time: '09:00 AM',
        description: 'Shanthi joined Marketing'
      },
      {
        time: '10:15 AM',
        description: 'Payroll processed for December'
      },
      {
        time: '11:30 AM',
        description: 'New project assigned to Team'
      },
      {
        time: '01:00 PM',
        description: 'Arun submitted leave request'
      },
      {
        time: '03:00 PM',
        description: 'Mounika resignation is approved'
      }
    ];

}
