import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SHARED_IONIC_MODULES } from 'src/app/shared/shared.ionic';
import { UserService } from 'src/app/services/user/user.service';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [...SHARED_IONIC_MODULES, CommonModule, FormsModule],
})
export class LoginPage implements OnInit {
  email = '';
  password = '';

  constructor(
    private router: Router,
    private userServ: UserService,
    private alertCtrl: AlertController,
  ) {}

  ngOnInit() {}

  async login() {
    if (!this.email || !this.password) {
      await this.presentAlert(
        'Validation Error',
        'Email and Password are required',
      );

      return;
    }

    const payload = {
      email: this.email,
      password: this.password,
    };

    try {
      const resp: any = await this.userServ.login(payload, false);

      console.log(resp);

      if (resp?.status === true) {
        await this.router.navigateByUrl('/dashboard', {
          replaceUrl: true,
        });
      } else {
        await this.presentAlert(
          'Login Failed',
          resp?.message || 'Invalid credentials',
        );
      }
    } catch (error) {
      console.error(error);

      await this.presentAlert('Error', 'Unable to connect to server');
    }
  }
  async presentAlert(
    header: string,
    message: string,
  ): Promise<HTMLIonAlertElement> {
    try {
      await this.alertCtrl.dismiss();
    } catch (e) {}

    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK'],
    });

    await alert.present();
    return alert;
  }
}
