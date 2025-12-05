import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalAddTask } from './modal-add-task';

describe('ModalAddTask', () => {
  let component: ModalAddTask;
  let fixture: ComponentFixture<ModalAddTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalAddTask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalAddTask);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
