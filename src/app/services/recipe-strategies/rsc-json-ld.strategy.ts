import { ParsedRecipe } from '../../interfaces/parsed-recipe.interface';
import { RecipeParseStrategy } from './recipe-parse-strategy';
import { findRecipeInJsonLd, mapJsonLdToRecipe } from './json-ld-utils';

/**
 * Extracts JSON-LD Recipe schema from Next.js React Server Components (RSC)
 * streaming payloads where data is embedded in self.__next_f.push() calls
 * with escaped JSON strings.
 */
export class RscJsonLdStrategy implements RecipeParseStrategy {
  readonly name = 'RSC JSON-LD';

  canHandle(): boolean {
    return true; // Universal strategy for any Next.js site
  }

  parse(doc: Document, sourceUrl: string): ParsedRecipe | null {
    const scripts = doc.querySelectorAll('script');

    for (let i = 0; i < scripts.length; i++) {
      let content = scripts[i].textContent || '';
      if (!content.includes('Recipe')) continue;

      // Plain JSON, inside a JS string, or inside a JSON string within that string
      for (let level = 0; level < 3; level++) {
        const idx = content.indexOf('"@type":"Recipe"');
        const jsonStr = idx === -1 ? null : this.extractJson(content, idx);

        if (jsonStr) {
          try {
            const recipe = findRecipeInJsonLd(JSON.parse(jsonStr));
            if (recipe) return mapJsonLdToRecipe(recipe, sourceUrl);
          } catch {
            // try the next escaping level
          }
        }
        content = content.replace(/\\(["\\])/g, '$1');
      }
    }

    return null;
  }

  private extractJson(content: string, markerIdx: number): string | null {
    let start = markerIdx;
    while (start > 0 && content[start] !== '{') start--;
    if (content[start] !== '{') return null;

    let depth = 0;
    for (let i = start; i < content.length; i++) {
      if (content[i] === '{') depth++;
      else if (content[i] === '}') depth--;
      if (depth === 0) return content.slice(start, i + 1);
    }
    return null;
  }
}
