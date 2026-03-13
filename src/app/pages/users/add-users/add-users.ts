import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'add-users',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-users.html'
})

export class AddUsers {

  name: string = '';
  email: string = '';
  password: string = '';
  role: string = '';

  addUser(){
    console.log(this.name, this.email, this.password, this.role);
  }

}