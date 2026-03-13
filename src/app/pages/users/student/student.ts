import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../../services/users.services';

@Component({
  selector:'student-page',
  standalone:true,
  imports:[CommonModule],
  templateUrl:'./student.html'
})

export class Student{

  users:any[]=[]

  constructor(private userService:UsersService){
    this.users = this.userService.getUsers()
  }

}