import { ParsedRecipe } from '../../interfaces/parsed-recipe.interface';

export function isRecipeType(type: any): boolean {
  return type === 'Recipe' || (Array.isArray(type) && type.includes('Recipe'));
}

export function findRecipeInJsonLd(data: any): any | null {
  if (data['@graph']) {
    const recipe = data['@graph'].find((item: any) => isRecipeType(item['@type']));
    if (recipe) return resolveImageReference(recipe, data['@graph']);
  }
  if (Array.isArray(data)) {
    const recipe = data.find((item: any) => isRecipeType(item['@type']));
    if (recipe) return recipe;
  }
  if (isRecipeType(data['@type'])) return data;
  return null;
}

/** Chefkoch only links the image: `image: { "@id": ... }` points to another graph node. */
function resolveImageReference(recipe: any, graph: any[]): any {
  const id = [recipe.image].flat()[0]?.['@id'];
  const image = id && graph.find((item) => item !== recipe && item['@id'] === id);
  return image ? { ...recipe, image } : recipe;
}

/** Some sites (Cookidoo) put HTML entities like `&frac12;` into their JSON-LD. */
function decodeHtml(text: string): string {
  return new DOMParser().parseFromString(text, 'text/html').body.textContent || '';
}

export function mapJsonLdToRecipe(data: any, sourceUrl: string): ParsedRecipe {
  const name = data.name || 'Unbekanntes Rezept';

  const ingredients: string[] = Array.isArray(data.recipeIngredient)
    ? data.recipeIngredient.map(decodeHtml)
    : [];

  let instructions = '';
  if (typeof data.recipeInstructions === 'string') {
    instructions = data.recipeInstructions;
  } else if (Array.isArray(data.recipeInstructions)) {
    instructions = data.recipeInstructions
      .map((step: any) => {
        if (typeof step === 'string') return step;
        if (step.text) return step.text;
        if (step.itemListElement) {
          return step.itemListElement
            .map((sub: any) => sub.text || sub)
            .join('\n');
        }
        return '';
      })
      .filter(Boolean)
      .join('\n');
  }

  let servings = 4;
  if (data.recipeYield) {
    const yieldStr =
      typeof data.recipeYield === 'string'
        ? data.recipeYield
        : Array.isArray(data.recipeYield)
          ? data.recipeYield[0]
          : String(data.recipeYield);
    const match = yieldStr.match(/(\d+)/);
    if (match) {
      servings = parseInt(match[1], 10);
    }
  }

  let imageUrl: string | undefined;
  if (data.image) {
    if (typeof data.image === 'string') {
      imageUrl = data.image;
    } else if (Array.isArray(data.image)) {
      imageUrl = typeof data.image[0] === 'string' ? data.image[0] : data.image[0]?.url;
    } else if (data.image.url) {
      imageUrl = data.image.url;
    }
  }

  return {
    name: decodeHtml(name),
    description: decodeHtml(data.description || ''),
    ingredients,
    instructions: decodeHtml(instructions),
    servings,
    imageUrl,
    sourceUrl,
  };
}
