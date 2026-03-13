import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  users:any[] = [];

  constructor() {}

  getUsers(){
    return this.users;
  }

  addUser(user:any){
    this.users.push(user);
  }

}