import { Component,Input, EventEmitter,Output } from '@angular/core';
interface Task{
  userId:string,
  id:string,
  title:string,
  summary:string,
  dueDate:string
}
@Component({
  imports: [],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class TaskComponent {
 @Input({required:true}) task!:Task
 @Output() complete = new EventEmitter<string>()

 OncompletionTask(){
  this.complete.emit(this.task.id)
 }

}
