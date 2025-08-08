import { Component, EventEmitter, Input, model, Output } from '@angular/core';

@Component({
  selector: 'app-rect',
  standalone: true,
  imports: [],
  templateUrl: './rect.component.html',
  styleUrl: './rect.component.css',
})
export class RectComponent {
  // Todo: Implement custom two-way binding
  // for accepting values
  // @Input({required: true}) size!: {width: string; height: string};
  // // for updateing values
  // @Output() sizeChange = new EventEmitter<{width: string; height: string}>()
  size = model.required<{ width: string; height: string }>(); //angular 17.2 or newer
  // this model here to make sure
  // that some value must be passed
  // for this size property to this Component.


  onReset() {
    // ...
    // this.sizeChange.emit({
    //   width: '200px',
    //   height: '100px',
    // })

    this.size.set({
      width: '200', 
      height: '100'
    })
    // this.size.set()
    // OR update() method
    // this.size.update({width: '200px', height: '100px'})
  }
}
