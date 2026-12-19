import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { TournamentRepository } from './core/repositories/tournament-repository';
import { SqliteTournamentRepository } from './core/repositories/sqlite-tournament-repository';
import { DialogService } from './core/services/dialog.service';

describe('App', () => {
  const dialogService = { openMessageDialog: vi.fn() };

  beforeEach(async () => {
    delete document.documentElement.dataset['singleFile'];
    dialogService.openMessageDialog.mockClear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: TournamentRepository, useClass: SqliteTournamentRepository },
        { provide: DialogService, useValue: dialogService },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    delete document.documentElement.dataset['singleFile'];
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Badminton JuxTurnier-App');
  });

  it('shows the single-file limitations only when the build marker is present', () => {
    document.documentElement.dataset['singleFile'] = 'true';

    TestBed.createComponent(App);

    expect(dialogService.openMessageDialog).toHaveBeenCalledWith(
      'Die Single-File-Version unterstützt nicht alle Funktionen der EXE-Version.',
      undefined,
      expect.arrayContaining([
        expect.stringContaining('Mehrere Turniere'),
        expect.stringContaining('Tastenkürzeln'),
        expect.stringContaining('Updateprüfung'),
      ]),
    );
  });

  it('does not show the single-file limitations in other versions', () => {
    TestBed.createComponent(App);

    expect(dialogService.openMessageDialog).not.toHaveBeenCalled();
  });
});
