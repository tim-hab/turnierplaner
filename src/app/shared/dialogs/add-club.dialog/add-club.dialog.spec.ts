import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';

import { AddClubDialog } from './add-club.dialog';

describe('AddClubDialog', () => {
  let fixture: ComponentFixture<AddClubDialog>;
  let dialogRef: { close: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    dialogRef = { close: vi.fn() };
    await TestBed.configureTestingModule({
      imports: [AddClubDialog],
      providers: [{ provide: MatDialogRef, useValue: dialogRef }],
    }).compileComponents();

    fixture = TestBed.createComponent(AddClubDialog);
    fixture.detectChanges();
  });

  it('closes with the trimmed club name when submitted', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '  New Club  ';
    input.dispatchEvent(new Event('input'));
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );

    expect(dialogRef.close).toHaveBeenCalledWith('New Club');
  });

  it('does not close when the name contains only whitespace', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = '   ';
    input.dispatchEvent(new Event('input'));
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );

    expect(dialogRef.close).not.toHaveBeenCalled();
  });
});
