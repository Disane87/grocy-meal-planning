import { ParsedRecipe } from '../../interfaces/parsed-recipe.interface';
import { RecipeParseStrategy } from './recipe-parse-strategy';

export class ChefkochHtmlStrategy implements RecipeParseStrategy {
  readonly name = 'Chefkoch HTML';

  canHandle(_doc: Document, sourceUrl: string): boolean {
    return sourceUrl.includes('chefkoch.de');
  }

  parse(doc: Document, sourceUrl: string): ParsedRecipe | null {
    const name =
      doc.querySelector('h1')?.textContent?.trim() || 'Unbekanntes Rezept';

    const ingredients: string[] = [];
    doc.querySelectorAll('.ds-ingredients-table__tr').forEach((row) => {
      const parts = row.querySelectorAll(
        '.ds-ingredients-table__td--first, .ds-ingredients-table__ingredient > span'
      );
      const text = Array.from(parts, (part) => part.textContent)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (text) ingredients.push(text);
    });

    // PLUS recipes only show a teaser without a subscription
    const isTeaser = !!doc.querySelector('.recipe-ingredients--fadeout');
    const servings = doc.querySelector('.ds-quantity-control__amount')?.textContent;

    const instructions =
      doc.querySelector('.instructions, [class*="instruction"], .preparation')
        ?.textContent?.trim() || '';

    return {
      name,
      description: isTeaser
        ? 'Chefkoch-PLUS-Rezept: Nur die Vorschau ist frei zugänglich, Zutaten und Zubereitung sind unvollständig.'
        : '',
      ingredients,
      instructions,
      servings: parseInt(servings || '', 10) || 4,
      imageUrl:
        doc
          .querySelector('meta[property="og:image"]')
          ?.getAttribute('content') || undefined,
      sourceUrl,
    };
  }
}
