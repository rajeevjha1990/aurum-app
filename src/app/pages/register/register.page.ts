import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AlertController } from '@ionic/angular/standalone';

import { UserService } from 'src/app/services/user/user.service';
import { SHARED_IONIC_MODULES } from 'src/app/shared/shared.ionic';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [...SHARED_IONIC_MODULES, CommonModule, FormsModule],
})
export class RegisterPage {
  name = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';

  constructor(
    private userServ: UserService,
    private router: Router,
    private alertCtrl: AlertController,
  ) {}

  async presentAlert(header: string, message: string) {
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

  async register() {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      await this.presentAlert(
        'Validation Error',
        'Please fill all required fields',
      );
      return;
    }

    if (this.password !== this.confirmPassword) {
      await this.presentAlert(
        'Validation Error',
        'Password and Confirm Password do not match',
      );

      return;
    }

    const payload = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      password: this.password,
      password_confirmation: this.confirmPassword,
    };

    try {
      const resp: any = await this.userServ.register(payload);

      console.log(resp);

      if (resp?.status === 200) {
        await this.presentAlert('Success', 'Registration successful');

        await this.router.navigateByUrl('/login', {
          replaceUrl: true,
        });
      } else {
        await this.presentAlert(
          'Registration Failed',
          resp?.message || 'Unable to register',
        );
      }
    } catch (error) {
      console.error(error);

      await this.presentAlert('Error', 'Unable to connect server');
    }
  }
}
