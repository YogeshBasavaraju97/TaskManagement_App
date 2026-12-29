import { Component ,EventEmitter,Output} from '@angular/core';
import {FormsModule} from '@angular/forms'

 export interface NewTaskData{ 
  title:string,
  summary:string,
  dueDate:string
} 

@Component({
  imports: [
    FormsModule
  ],
  selector: 'app-new-task',
  styleUrl: './new-task.css',
  templateUrl: './new-task.html',
})
export class NewTaskComponent {
  @Output() cancel = new EventEmitter<void>()
  @Output () submit = new EventEmitter<NewTaskData>()
  enteredTitle = ''
  enteredSummary = ''
  enteredDate = ''

  onCancel(){
    this.cancel.emit()
  }

  onSubmit(){
    if (!this.enteredTitle.trim() || !this.enteredSummary.trim() || !this.enteredDate) {
      return
    }

    this.submit.emit({
      title: this.enteredTitle.trim(),
      summary: this.enteredSummary.trim(),
      dueDate: this.enteredDate
    })

    this.enteredTitle = ''
    this.enteredSummary = ''
    this.enteredDate = ''
  }

}
