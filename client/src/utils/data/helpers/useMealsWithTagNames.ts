import {useLiveQuery} from 'dexie-react-hooks';
import {db} from '../db';

/**
 * Returns meals enriched with their resolved tag name arrays,
 * plus the full tag list and categoryMap — everything the search needs in one query.
 */
export function useMealsWithTagNames(userId: string) {
    return useLiveQuery(async () => {
        const [meals, allTags, allMealTagRelations, categories] = await Promise.all([
            db.meals.where('userId').equals(userId).filter((m) => !m.isDeleted).toArray(),
            db.tags.where('userId').equals(userId).filter((t) => !t.isDeleted).toArray(),
            db.mealTagRelations.where('userId').equals(userId).filter((r) => !r.isDeleted).toArray(),
            db.categories.where('userId').equals(userId).filter((c) => !c.isDeleted).toArray(),
        ]);

        const tagMap = new Map(allTags.map((t) => [t.id, t.name]));
        const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

        // Group tag names per meal
        const tagNamesByMealId = new Map<string, string[]>();
        for (const rel of allMealTagRelations) {
            const tagName = tagMap.get(rel.tagId);
            if (tagName) {
                const existing = tagNamesByMealId.get(rel.mealId) ?? [];
                existing.push(tagName);
                tagNamesByMealId.set(rel.mealId, existing);
            }
        }

        const mealsWithTagNames = meals.map((meal) => ({
            ...meal,
            tagNames: tagNamesByMealId.get(meal.id) ?? [],
        }));

        return {
            mealsWithTagNames,
            allTags,
            categoryMap,
        };
    }, [userId]);
}
