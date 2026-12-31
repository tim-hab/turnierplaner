import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddClubDialog } from '@shared/dialogs/add-club.dialog/add-club.dialog';
import { ImportJsonDialog } from '@shared/dialogs/import-json.dialog/import-json.dialog';
import { MessageDialog } from '@shared/dialogs/message.dialog/message.dialog';
import { LoadTournamentDialog } from '@shared/dialogs/load-tournament.dialog/load-tournament.dialog';
import { TournamentSummary } from '../repositories/tournament-repository';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  dialog = inject(MatDialog);

  openImportDialog(content: string) {
    this.dialog.open(ImportJsonDialog, { data: content });
  }

  openAddClubDialog() {
    return this.dialog.open<AddClubDialog, void, string | undefined>(AddClubDialog);
  }

  openMessageDialog(message: string, acceptText?: string, details?: string[]) {
    return this.dialog.open(MessageDialog, {
      data: { message, acceptText, ...(details ? { details } : {}) },
    });
  }

  openLoadTournamentDialog(tournaments: TournamentSummary[]) {
    return this.dialog.open(LoadTournamentDialog, { data: tournaments });
  }
}
