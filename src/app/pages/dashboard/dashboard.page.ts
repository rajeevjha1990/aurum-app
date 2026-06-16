import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SHARED_IONIC_MODULES } from 'src/app/shared/shared.ionic';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [...SHARED_IONIC_MODULES, CommonModule, FormsModule],
})
export class DashboardPage implements OnInit {
  dashboardData: any = {
    name: '',
    wallet_balance: 0,
    active_trades: 0,
    total_profit: 0,
  };

  loading = false;

  constructor(private userServ: UserService) {}

  async ngOnInit() {
    await this.loadDashboard();
  }

  async loadDashboard() {
    try {
      this.loading = true;

      const resp: any = await this.userServ.getDashboard();

      console.log('====================');
      console.log('DASHBOARD RESPONSE');
      console.log(resp);
      console.log('====================');

      if (resp?.status === true) {
        this.dashboardData = resp.data;
      }
    } catch (error) {
      console.error('Dashboard Error', error);
    } finally {
      this.loading = false;
    }
  }
}
