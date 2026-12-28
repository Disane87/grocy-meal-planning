import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';

import { AppConfigService } from './appconfig.service';
import { GrocyService } from './grocy.service';

describe('GrocyService', () => {
  let service: GrocyService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        TranslocoTestingModule.forRoot({ langs: {}, translocoConfig: { availableLangs: ['de', 'en'], defaultLang: 'de' } }),
      ],
    });
    service = TestBed.inject(GrocyService);
  });

  afterEach(() => localStorage.clear());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('reports a failed recipe creation to the caller', () => {
    TestBed.inject(AppConfigService).setConfig('https://grocy.test', 'key');
    const onError = jasmine.createSpy('error');

    service.createRecipe({ name: 'A', description: '', base_servings: 1 }).subscribe({ error: onError });
    TestBed.inject(HttpTestingController)
      .expectOne('https://grocy.test/api/objects/recipes')
      .flush('', { status: 400, statusText: 'Bad Request' });

    expect(onError).toHaveBeenCalled();
  });
});
