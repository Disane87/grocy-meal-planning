import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ParsedRecipe } from '../interfaces/parsed-recipe.interface';
import { RecipeImportService } from './recipe-import.service';

describe('RecipeImportService', () => {
  const chefkochUrl = 'https://www.chefkoch.de/rezepte/1/Test.html';
  const picnicUrl = 'https://picnic.app/de/rezepte/1/test';

  function parse(html: string, url: string): ParsedRecipe {
    let result!: ParsedRecipe;
    TestBed.inject(RecipeImportService).fetchAndParse(url).subscribe((recipe) => (result = recipe));
    TestBed.inject(HttpTestingController).expectOne((req) => req.url === '/api/fetch-recipe').flush(html);
    return result;
  }

  beforeEach(() => TestBed.configureTestingModule({ imports: [HttpClientTestingModule] }));

  it('resolves an image that is referenced by @id inside @graph', () => {
    const graph = [
      { '@type': 'WebPage' },
      { '@type': 'Recipe', name: 'Lasagne', image: { '@id': '#img' }, recipeIngredient: ['1 Ei'] },
      { '@type': 'ImageObject', '@id': '#img', url: 'https://img.chefkoch-cdn.de/a.jpg' },
    ];
    const html = `<script type="application/ld+json">${JSON.stringify({ '@graph': graph })}</script>`;

    expect(parse(html, chefkochUrl).imageUrl).toBe('https://img.chefkoch-cdn.de/a.jpg');
  });

  it('decodes HTML entities in JSON-LD text', () => {
    const data = { '@type': 'Recipe', name: 'A &amp; B', recipeIngredient: ['1 &frac12; TL Salz'] };
    const recipe = parse(`<script type="application/ld+json">${JSON.stringify(data)}</script>`, chefkochUrl);

    expect(recipe.name).toBe('A & B');
    expect(recipe.ingredients).toEqual(['1 ½ TL Salz']);
  });

  it('reads RSC payloads regardless of how deeply the JSON-LD is escaped', () => {
    const jsonLd = JSON.stringify({
      '@type': 'Recipe',
      name: 'Döner "vegan"',
      recipeIngredient: ['2 Pilze'],
      recipeInstructions: [{ text: 'Zeile 1\nZeile 2' }],
    });
    const nested = JSON.stringify({ props: { __html: jsonLd } });

    for (const payload of [jsonLd, nested]) {
      const html = `<script>self.__next_f.push([1,${JSON.stringify(payload)}])</script>`;
      const recipe = parse(html, picnicUrl);

      expect(recipe.name).toBe('Döner "vegan"');
      expect(recipe.ingredients).toEqual(['2 Pilze']);
      expect(recipe.instructions).toBe('Zeile 1\nZeile 2');
    }
  });

  it('marks Chefkoch PLUS teasers as incomplete', () => {
    const recipe = parse('<h1>Bouillabaisse</h1><div class="recipe-ingredients--fadeout"></div>', chefkochUrl);

    expect(recipe.description).toContain('unvollständig');
  });

  it('reads one ingredient per row from Chefkoch pages without JSON-LD', () => {
    const recipe = parse(
      `<h1>Apfelkuchen</h1><span class="ds-quantity-control__amount">14</span>
       <table class="ds-ingredients-table"><tbody>
         <tr class="ds-ingredients-table__tr">
           <td class="ds-ingredients-table__td ds-ingredients-table__td--first"><div>80<!--[-->&nbsp;g</div></td>
           <td class="ds-ingredients-table__td"><div class="ds-ingredients-table__ingredient"><span class="ds-ingredients-table__ingredient-name">Butter</span><span class="ds-ingredients-table__ingredient-properties">weich</span></div></td>
         </tr>
       </tbody></table>`,
      chefkochUrl
    );

    expect(recipe.ingredients).toEqual(['80 g Butter weich']);
    expect(recipe.servings).toBe(14);
  });
});
