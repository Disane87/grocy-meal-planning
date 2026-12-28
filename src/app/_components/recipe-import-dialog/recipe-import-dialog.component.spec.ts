import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { Subject } from 'rxjs';

import { GrocyService } from '../../grocy.service';
import { RecipeImportDialogComponent } from './recipe-import-dialog.component';

describe('RecipeImportDialogComponent', () => {
  let fixture: ComponentFixture<RecipeImportDialogComponent>;
  let http: HttpTestingController;
  let created$: Subject<{ created_object_id: string }>;
  const dialogRef = { close: jasmine.createSpy('close') };

  const query = (selector: string) => fixture.nativeElement.querySelector(selector);

  beforeEach(() => {
    dialogRef.close.calls.reset();
    created$ = new Subject();
    TestBed.configureTestingModule({
      declarations: [RecipeImportDialogComponent],
      imports: [
        FormsModule,
        HttpClientTestingModule,
        TranslocoTestingModule.forRoot({ langs: {}, translocoConfig: { availableLangs: ['de', 'en'], defaultLang: 'de' } }),
      ],
      providers: [
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: GrocyService, useValue: { createRecipe: () => created$ } },
      ],
    });
    fixture = TestBed.createComponent(RecipeImportDialogComponent);
    http = TestBed.inject(HttpTestingController);
    fixture.componentInstance.recipeUrl = 'https://www.chefkoch.de/rezepte/1/Test.html';
    fixture.detectChanges();
    query('.btn-primary').click();
    fixture.detectChanges();
  });

  const importRequest = () => http.expectOne((req) => req.url === '/api/fetch-recipe');

  function loadRecipe() {
    importRequest().flush('<script type="application/ld+json">{"@type":"Recipe","name":"Lasagne"}</script>');
    fixture.detectChanges();
  }

  it('replaces the spinner with the preview once the recipe arrives', () => {
    expect(query('.animate-spin')).toBeTruthy();

    loadRecipe();

    expect(query('.animate-spin')).toBeNull();
    expect(query('h3').textContent).toContain('Lasagne');
  });

  it('shows the message of a server error', () => {
    const body = { error: true, statusCode: 502, message: 'x', data: { error: 'Upstream kaputt' } };
    importRequest().flush(JSON.stringify(body), { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();

    expect(query('.animate-spin')).toBeNull();
    expect(query('[role=alert]').textContent.trim()).toBe('Upstream kaputt');
  });

  it('stays open and can be retried when saving fails', () => {
    loadRecipe();
    query('.btn-primary:not(.btn-icon)').click();
    fixture.detectChanges();
    expect(query('.animate-spin')).toBeTruthy();

    created$.error(new Error('nope'));
    fixture.detectChanges();

    expect(dialogRef.close).not.toHaveBeenCalled();
    expect(query('.animate-spin')).toBeNull();
  });
});
