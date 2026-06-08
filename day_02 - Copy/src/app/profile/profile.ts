import { Component, inject } from '@angular/core';
import { IUser } from '../core/Models/iuser';
import { CommonModule } from '@angular/common';
import { CreditPipePipe } from '../core/pipes/credit-pipe-pipe';
import { AppHoverCard } from "../core/directives/app-hover-card";
import { UserService } from '../core/Services/user-service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, CreditPipePipe, AppHoverCard],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  today :Date= new Date();

private userService = inject(UserService);

user: IUser = this.userService.getUserInfo();





}
