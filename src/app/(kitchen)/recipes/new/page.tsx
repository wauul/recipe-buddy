import { RecipeForm } from '@/components/recipe-form';
export default function NewRecipe({ searchParams }: { searchParams: { from?: string } }) {
  return <RecipeForm fromBrowser={searchParams.from === 'extension'} />;
}
