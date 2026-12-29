import { Component ,EventEmitter,Input,Output} from '@angular/core';

interface User  {
  id:string,
  name:string;
  avatar:string
}

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})

export class UserComponent {
  @Input({required: true}) user!: User
  @Input({required:true}) select:boolean = false
  @Output() selected = new EventEmitter<string>()

  get userImage(){
    return '/users/' + this.user.avatar
  }
  onSelectUser(){
    this.selected.emit(this.user.id)
  }
}
