import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DialogService } from '@core/services/dialog.service';
import { PlayerService } from '@core/services/player.service';

import { AddPlayerCard } from './add-player-card';

describe('AddPlayerCard', () => {
  let component: AddPlayerCard;
  let fixture: ComponentFixture<AddPlayerCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPlayerCard],
      providers: [
        {
          provide: DialogService,
          useValue: {
            openAddClubDialog: vi.fn(() => ({ afterClosed: () => of('New Club') })),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddPlayerCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds the club returned by the add-club dialog', () => {
    component.addClub();

    expect(TestBed.inject(PlayerService).clubs()).toContain('New Club');
  });
});
