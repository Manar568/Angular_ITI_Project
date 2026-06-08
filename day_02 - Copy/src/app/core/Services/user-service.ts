import { Injectable } from '@angular/core';
import { IUser } from '../Models/iuser';

@Injectable({
  providedIn: 'root',
})
export class UserService {

    user :IUser ={
       id: 1,
      name: 'Manar AbdelHak',
      email: 'manar@email.com',
      image: 'photo_2025-05-17_00-54-40.jpg',
      creditCard: '1234567890123456'
    }

    getUserInfo(): IUser {

      return this.user;
    }

  
}
