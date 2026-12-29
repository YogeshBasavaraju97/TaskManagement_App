import { Component, Input } from '@angular/core';
import { TaskComponent } from '../task/task';
import { filter } from 'rxjs/internal/operators/filter';
import {NewTaskComponent} from './new-task/new-task'
import { NewTaskData } from './new-task/new-task';

@Component({
  imports: [TaskComponent, NewTaskComponent],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class TasksComponent {
 @Input({ required: true }) userId!: string;
 @Input({ required: true }) name!: string;
 isAddingTask = false;
  

  get selectedUserTasks() {
    return this.tasks.filter((task) => task.userId === this.userId);
  }
   onCancelAddTask(){
    this.isAddingTask = false
   }
  onTaskCompletion(id: string) {
    this.tasks = this.tasks.filter((task) => task.id!== id);
  }

  onStartAddTask(){
    this.isAddingTask = true
  }


  onAddTask(NewTaskData:NewTaskData){
    if (!NewTaskData?.title?.trim() || !NewTaskData?.summary?.trim() || !NewTaskData?.dueDate) {
      return
    }

    console.log(NewTaskData)
    this.tasks.unshift({
      id: Math.random().toString(),
      userId:this.userId,
      title:NewTaskData.title.trim(),
      summary:NewTaskData.summary.trim(),
      dueDate:NewTaskData.dueDate
    })
    this.isAddingTask = false
  }

}
