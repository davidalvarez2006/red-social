import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedAsideComponent } from './feed-aside.component';

describe('FeedAsideComponent', () => {
  let component: FeedAsideComponent;
  let fixture: ComponentFixture<FeedAsideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedAsideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeedAsideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
