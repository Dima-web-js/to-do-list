import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageTaskList } from './page-task-list';

describe('PageTaskList', () => {
  let component: PageTaskList;
  let fixture: ComponentFixture<PageTaskList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageTaskList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageTaskList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
