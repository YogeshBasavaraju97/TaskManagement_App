import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user';
import { DUMMY_USERS } from './dummy-user';

import {TasksComponent} from './tasks/tasks'

@Component({
  imports: [RouterOutlet, HeaderComponent, UserComponent, TasksComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('first-angular-app');
  users = DUMMY_USERS;

  selectedUserId = ''
  
  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserId)!
  }

  onSelectedUser(id:string){
    this.selectedUserId = id
  }

}
